def confidence_score(docs):
    if not docs:
        return 0.0
    return round(min(1.0, len(docs) / 5), 2)
