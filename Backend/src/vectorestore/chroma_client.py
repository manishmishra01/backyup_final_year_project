from langchain_community.vectorstores import Chroma
from langchain_community.embeddings import HuggingFaceEmbeddings
import os
EMBEDDING_MODEL = "sentence-transformers/all-MiniLM-L6-v2"
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PERSIST_DIR = os.path.join(BASE_DIR, "chroma_db")


embedding = HuggingFaceEmbeddings(model_name=EMBEDDING_MODEL)

def create_chroma_db(chunks):
    db = Chroma.from_documents(
        documents=chunks,
        embedding=embedding,
        persist_directory=PERSIST_DIR
    )
    db.persist()

def load_chroma_db():
    return Chroma(
        persist_directory=PERSIST_DIR,
        embedding_function=embedding
    )
