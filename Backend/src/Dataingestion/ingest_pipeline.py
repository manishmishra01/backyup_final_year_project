import os
from Dataingestion.chunks_doc import chunks_docs
from Dataingestion.data_load import load_pdf
from vectorestore.chroma_client import add_to_chroma_db

#add_to_chroma_db(chunks)


def ingest_single(pdf_path: str):
    print("Processing:", pdf_path)

    # 1. Load PDF
    doc = load_pdf(pdf_path)
    print("Loaded document")

    # 2. Chunk
    chunks = chunks_docs(doc)
    print("Chunks created:", len(chunks))

    if len(chunks) == 0:
        print("No chunks created (PDF may be empty)")
        return

    # 3. Store in vector DB
    add_to_chroma_db(chunks)
    print("Stored in vector DB")