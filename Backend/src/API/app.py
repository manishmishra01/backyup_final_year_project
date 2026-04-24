from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import uvicorn
import json
from typing import Optional, List
from API.upload import router as upload_router, UPLOAD_DIR
import os
from Reterivals.normalize_query import normalize_query
from Rag_core.rag_chain import run_rag, run_rag_stream, memory_service
from Rag_core.rag_citations import format_citations
from Rag_core.rag_confidence import confidence_score
from database import SessionLocal
from memory.memory_model import Conversation

app = FastAPI()

# ---------- CORS ----------
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:5175",
    "http://127.0.0.1:5175",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class QueryRequest(BaseModel):
    question: str
    session_id: Optional[str] = "default_session"


# ---------- NORMAL ----------

app.include_router(upload_router, prefix="/api")  # Include the upload router under
@app.post("/ask")
def ask(payload: QueryRequest):
    session_id = payload.session_id or "default_session"
    normalized_q = normalize_query(payload.question)
    answer, docs = run_rag(normalized_q, session_id=session_id)

    return {
        "question": payload.question,
        "answer": answer,
        "citations": format_citations(docs),
        "confidence": confidence_score(docs)
    }

@app.get("/history/{session_id}")
def get_history(session_id: str):
    history = memory_service.get_history(session_id)
    formatted_messages = []
    for h in history:
        formatted_messages.append({"role": "user", "content": h.user_message, "timestamp": str(h.created_at)})
        formatted_messages.append({"role": "assistant", "content": h.assistant_message, "timestamp": str(h.created_at)})
    return {"messages": formatted_messages}

@app.delete("/history/{session_id}")
def delete_history(session_id: str):
    db = SessionLocal()
    try:
        db.query(Conversation).filter(Conversation.session_id == session_id).delete()
        db.commit()
        return {"message": f"History for session '{session_id}' cleared."}
    finally:
        db.close()

@app.get("/documents")
def list_documents():
    files = []
    if os.path.exists(UPLOAD_DIR):
        for filename in os.listdir(UPLOAD_DIR):
            file_path = os.path.join(UPLOAD_DIR, filename)
            if os.path.isfile(file_path):
                stats = os.stat(file_path)
                files.append({
                    "id": filename,
                    "name": filename,
                    "size": stats.st_size,
                    "uploadDate": str(stats.st_mtime)
                })
    return files

@app.delete("/documents/{doc_id}")
def delete_document(doc_id: str):
    file_path = os.path.join(UPLOAD_DIR, doc_id)
    if os.path.exists(file_path):
        os.remove(file_path)
        return {"message": f"Document '{doc_id}' deleted."}
    return {"message": "File not found."}


# ---------- STREAMING ----------
@app.post("/ask/stream")
def ask_stream(payload: QueryRequest):

    question = payload.question
    normalized_q = normalize_query(question)

    def event_generator():
        session_id = payload.session_id or "default_session"
        for token in run_rag_stream(normalized_q, session_id=session_id):
            yield f"data: {json.dumps({'type': 'token', 'content': token})}\n\n"

        yield f"data: {json.dumps({'type': 'done'})}\n\n"

    return StreamingResponse(
        event_generator(),
        media_type="text/event-stream",
        headers={
            "Cache-Control": "no-cache",
            "Connection": "keep-alive",
        },
    )

if __name__ == "__main__":
    uvicorn.run(
        "API.app:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )