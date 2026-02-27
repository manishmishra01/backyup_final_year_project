from langchain_community.document_loaders import PyPDFLoader

def load_pdf(path :str):
    """pdf load function """
    loder=PyPDFLoader(path)
    return loder.load()