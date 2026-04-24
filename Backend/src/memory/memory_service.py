from database import SessionLocal
from memory.memory_model import Conversation

class MemoryService:

    def save(self, session_id, user_msg, bot_msg):
        db = SessionLocal()

        record = Conversation(
            session_id=session_id,
            user_message=user_msg,
            assistant_message=bot_msg
        )

        db.add(record)
        db.commit()
        db.close()

    def get_history(self, session_id, limit=5):
        db = SessionLocal()

        history = db.query(Conversation)\
            .filter(Conversation.session_id == session_id)\
            .order_by(Conversation.created_at.desc())\
            .limit(limit)\
            .all()

        db.close()

        return history[::-1]