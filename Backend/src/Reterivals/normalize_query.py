def normalize_query(q: str):
    q = q.strip()
    if not q.endswith("?"):
        q = f"What is {q}?"
    return q
