from LLMS.ollama_clinet import get_llm
from Reterivals.retirever import retrieve
from prompts.prompt_selector import select_prompt
from memory.memory_service import MemoryService

# Initialize LLM once
llm = get_llm()
memory_service = MemoryService()

# ---------- NORMAL RAG ----------
def run_rag(question: str,session_id: str):
    # Retrieve conversation history
    history = memory_service.get_history(session_id)
    history_text = "\n".join([
        f"User: {h.user_message}\nAssistant: {h.assistant_message}"
        for h in history
    ])

    docs = retrieve(question)

    if not docs:
        return "No relevant documents found.", []

    context = "\n\n".join([d.page_content for d in docs])
    #combines the history and docs for better context 
    full_context = f"{history_text}\n\n{context}" if history_text else context
    prompt = select_prompt(question)

    chain = prompt | llm

    answer = chain.invoke({
        "context": full_context,
        "question": question
    })
    # Save the new conversation turn
    memory_service.save(session_id, question, answer)
    return answer, docs


# ---------- STREAMING RAG ----------
def run_rag_stream(question: str, session_id: str):

    # 1️⃣ Get memory
    history = memory_service.get_history(session_id)

    history_text = "\n".join([
        f"User: {h.user_message}\nAssistant: {h.assistant_message}"
        for h in history
    ])

    # 2️⃣ Retrieve docs
    docs = retrieve(question)

    if not docs:
        yield "No relevant documents found."
        return

    context = "\n\n".join([d.page_content for d in docs])

    # 3️⃣ Combine memory + docs
    full_context = f"""
Previous Conversation:
{history_text}

Documents:
{context}
"""

    prompt = select_prompt(question)
    chain = prompt | llm

    full_answer = ""

    # 4️⃣ Streaming
    for chunk in chain.stream({
        "context": full_context,
        "question": question
    }):
        if isinstance(chunk, str):
            full_answer += chunk
            yield chunk
        elif hasattr(chunk, "content") and chunk.content:
            full_answer += chunk.content
            yield chunk.content

    # 5 SAVE MEMORY AFTER STREAM (IMPORTANT)
    memory_service.save(session_id, question, full_answer)