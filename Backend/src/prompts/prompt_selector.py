from langchain_core.prompts import ChatPromptTemplate

# ── Shared system persona ─────────────────────────────────────────────────────
# FIX 1: Use a proper (system, human) message tuple structure instead of
# concatenating the persona string into the user message slot. This tells
# the LLM clearly what role it is playing before it sees any context.
_SYSTEM = (
    "system",
    (
        "You are Antigravity AI, a Document Intelligence Assistant. "
        "Answer using ONLY the provided context. "
        "Use Markdown formatting (bold key terms, bullet points where helpful). "
        "Be concise — Gemma 2B performs best with focused, structured answers. "
        "If the context does not contain the answer, reply with exactly: "
        "'I don't have enough information in the uploaded documents to answer this.'"
    ),
)

# ── DEFINE ────────────────────────────────────────────────────────────────────
# For: "What is X?", "Define X", "Meaning of X"
DEFINE = ChatPromptTemplate.from_messages([
    _SYSTEM,
    ("human", (
        "Using the context below, give a **concise one-paragraph definition** "
        "of the term or concept asked about. Bold the key term in your answer.\n\n"
        "Context:\n{context}\n\n"
        "Question:\n{question}"
    )),
])

# ── EXPLAIN ───────────────────────────────────────────────────────────────────
# For: "Explain X", "Describe X", general questions
EXPLAIN = ChatPromptTemplate.from_messages([
    _SYSTEM,
    ("human", (
        "Using the context below, provide a clear explanation in **5–6 sentences**. "
        "Use bullet points if listing multiple points improves clarity.\n\n"
        "Context:\n{context}\n\n"
        "Question:\n{question}"
    )),
])

# ── DISCUSS ───────────────────────────────────────────────────────────────────
# For: "Discuss X", "Analyze X", "Critically examine X"
DISCUSS = ChatPromptTemplate.from_messages([
    _SYSTEM,
    ("human", (
        "Using the context below, write a structured discussion. "
        "Use **bold subheadings** for each key point. "
        "Cover multiple perspectives or aspects where the context allows.\n\n"
        "Context:\n{context}\n\n"
        "Question:\n{question}"
    )),
])

# ── LIST ──────────────────────────────────────────────────────────────────────
# FIX 2: New template for list/enumerate questions — previously fell through
# to GENERAL, which gave vague paragraph answers for questions like
# "List the sources of law" or "Name the schools of jurisprudence"
LIST_PROMPT = ChatPromptTemplate.from_messages([
    _SYSTEM,
    ("human", (
        "Using the context below, provide a **numbered list** answering the question. "
        "For each item, add one sentence of explanation from the context.\n\n"
        "Context:\n{context}\n\n"
        "Question:\n{question}"
    )),
])

# ── COMPARE ───────────────────────────────────────────────────────────────────
# FIX 3: New template for compare/differentiate questions
COMPARE = ChatPromptTemplate.from_messages([
    _SYSTEM,
    ("human", (
        "Using the context below, compare the concepts or items in the question. "
        "Use a **two-column structure or clear contrast paragraphs** "
        "(e.g., 'A does X, whereas B does Y').\n\n"
        "Context:\n{context}\n\n"
        "Question:\n{question}"
    )),
])


# ── Selector ──────────────────────────────────────────────────────────────────
def select_prompt(question: str) -> ChatPromptTemplate:
    """
    Route the question to the best prompt template.

    FIX 4: Broader keyword matching so normalized queries (which now
    preserve the user's original wording) route correctly. Also covers
    more question starters that are common in legal/academic contexts.
    """
    q = question.lower().strip()

    # Define / terminology
    if any(q.startswith(kw) for kw in (
        "define", "what is", "what are", "meaning of",
        "definition of", "what do you mean", "what does",
    )):
        return DEFINE

    # Discuss / analyse
    if any(q.startswith(kw) for kw in (
        "discuss", "analyz", "analys", "critically", "examine",
        "evaluate", "assess",
    )):
        return DISCUSS

    # Explain / describe
    if any(q.startswith(kw) for kw in (
        "explain", "describe", "how does", "how do", "why is",
        "why does", "how is", "elaborate",
    )):
        return EXPLAIN

    # List / enumerate
    if any(q.startswith(kw) for kw in (
        "list", "enumerate", "name", "state", "mention",
        "what are the", "give", "outline",
    )):
        return LIST_PROMPT

    # Compare / differentiate
    if any(q.startswith(kw) for kw in (
        "compare", "differentiat", "distinguish", "contrast",
        "difference between", "similarities between",
    )):
        return COMPARE

    return EXPLAIN  # safe default