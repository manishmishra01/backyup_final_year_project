from LLMS.ollama_clinet import get_llm
from Reterivals.retirever import retrieve
from prompts.prompt_selector import select_prompt

# Initialize LLM once
llm = get_llm()


# ---------- NORMAL RAG ----------
def run_rag(question: str):
    docs = retrieve(question)

    if not docs:
        return "No relevant documents found.", []

    context = "\n\n".join([d.page_content for d in docs])
    prompt = select_prompt(question)

    chain = prompt | llm

    answer = chain.invoke({
        "context": context,
        "question": question
    })

    return answer, docs


# ---------- STREAMING RAG ----------
def run_rag_stream(question: str):
    docs = retrieve(question)

    if not docs:
        yield "No relevant documents found."
        return

    context = "\n\n".join([d.page_content for d in docs])
    prompt = select_prompt(question)

    chain = prompt | llm

    for chunk in chain.stream({
        "context": context,
        "question": question
    }):
        if isinstance(chunk, str):
            yield chunk
        elif hasattr(chunk, "content") and chunk.content:
            yield chunk.content