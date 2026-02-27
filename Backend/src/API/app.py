from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
import uvicorn
import json

from Rag_core.rag_chain import run_rag, run_rag_stream
from Rag_core.rag_citations import format_citations
from Rag_core.rag_confidence import confidence_score
from Reterivals.normalize_query import normalize_query

app = FastAPI()

# ---------- CORS ----------
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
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


# ---------- NORMAL ----------
@app.post("/ask")
def ask(payload: QueryRequest):
    normalized_q = normalize_query(payload.question)
    answer, docs = run_rag(normalized_q)

    return {
        "question": payload.question,
        "answer": answer,
        "citations": format_citations(docs),
        "confidence": confidence_score(docs)
    }


# ---------- STREAMING ----------
@app.post("/ask/stream")
def ask_stream(payload: QueryRequest):

    question = payload.question
    normalized_q = normalize_query(question)

    def event_generator():
        for token in run_rag_stream(normalized_q):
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