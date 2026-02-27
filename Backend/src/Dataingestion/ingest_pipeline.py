from Dataingestion.chunks_doc import chunks_docs
from Dataingestion.data_load import load_pdf
from vectorestore.chroma_client import create_chroma_db
def inget_all(pdf_path:str):
    doc=load_pdf(pdf_path)
    chunks=chunks_docs(doc)
    create_chroma_db(chunks)

def main():
    data_path="D://RAG_PROJECTSOLVE//Backend//src//Data//jurisprudence-Unit-I.pdf"
    inget_all(data_path)
    

if __name__ == "__main__":
    main()