from vectorestore.chroma_client import load_chroma_db

db=load_chroma_db()
def retrieve(query: str,k: int=5):
    """consine similarity for better reterivals"""
    return db.similarity_search(query,k=k)