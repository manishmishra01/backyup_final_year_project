from langchain_text_splitters import RecursiveCharacterTextSplitter

def chunks_docs(docs):
    spliter=RecursiveCharacterTextSplitter(
        chunk_size=500,
        chunk_overlap=100
    )
    return spliter.split_documents(docs)
