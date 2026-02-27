from langchain_core.prompts import ChatPromptTemplate

DEFINE = ChatPromptTemplate.from_template("""
Give a ONE-LINE definition using only the context.

Context:
{context}

Question:
{question}
""")

EXPLAIN = ChatPromptTemplate.from_template("""
Explain clearly in 5–6 lines using only the context. and if related not to context say i don't know

Context:
{context}

Question:
{question}
""")

DISCUSS = ChatPromptTemplate.from_template("""
Discuss the topic with key points using only the context.

Context:
{context}

Question:
{question}
""")

def select_prompt(question: str):
    q = question.lower()
    if q.startswith("define"):
        return DEFINE
    if q.startswith("discuss"):
        return DISCUSS
    return EXPLAIN
