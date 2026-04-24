from langchain_ollama import OllamaLLM

def get_llm():
    return OllamaLLM(model="gemma:2b", temperature=0)


