from fastapi import APIRouter, UploadFile, File
from typing import List
import os
from Dataingestion.ingest_pipeline import ingest_single

router = APIRouter()

UPLOAD_DIR = "uploaded_files"
os.makedirs(UPLOAD_DIR, exist_ok=True)

@router.post("/upload")
async def upload_documents(files: List[UploadFile] = File(...)):
    results = []

    for file in files:
        file_path = os.path.join(UPLOAD_DIR, file.filename)

        # Save file
        with open(file_path, "wb") as f:
            content = await file.read()
            f.write(content)

        print("Saved:", file_path)

        # START RAG PROCESS HERE
        ingest_single(file_path)

        results.append({"filename": file.filename})

    return {"message": "Files uploaded + processed successfully", "files": results}