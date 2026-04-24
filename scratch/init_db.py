import sys
import os

# Add Backend/src to sys.path
sys.path.append(os.path.join(os.getcwd(), 'Backend', 'src'))

from database import engine, base
from memory.memory_model import Conversation

print("Creating tables...")
base.metadata.create_all(bind=engine)
print("Tables created successfully.")
