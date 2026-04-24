from sqlalchemy import Column, Integer, Text, TIMESTAMP
from database import base
from sqlalchemy.sql import func

class Conversation(base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Text)
    user_message = Column(Text)
    assistant_message = Column(Text)
    created_at = Column(TIMESTAMP, server_default=func.now())