from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker
import os
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATABASE_URL = f"sqlite:///{os.path.join(BASE_DIR, 'rag_memory_db.db')}"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
base=declarative_base()
print("Database connected", DATABASE_URL)