from vectorestore.chroma_client import get_chroma_db

def retrieve(query: str, k: int = 5):
    db = get_chroma_db()   # ALWAYS LOAD FRESH DB

    results = db.similarity_search(query, k=k)

    print("Retrieved:", len(results))

    return results