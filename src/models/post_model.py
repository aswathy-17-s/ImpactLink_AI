from datetime import datetime

def post_document(user_id, post_type, content, meta=None):
    return {
        "user_id": user_id,
        "type": post_type,   # "exchange" | "event" | "project"
        "content": content,
        "meta": meta or {},  # offering/seeking OR event/project info
        "likes": 0,
        "comments": 0,
        "created_at": datetime.utcnow()
    }
