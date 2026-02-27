def format_citations(docs):
    seen = set()
    citations = []

    for d in docs:
        page = d.metadata.get("page", 0) + 1
        source = d.metadata.get("source", "PDF")
        key = (source, page)
        if key not in seen:
            seen.add(key)
            citations.append({"source": source, "page": page})

    return citations
