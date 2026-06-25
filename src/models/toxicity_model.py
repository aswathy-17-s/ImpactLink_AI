#models/toxicity_model.py
from datetime import datetime

def toxicity_log_document(user_id, message, toxicity_score):
    return {
        "user_id": user_id,
        "message": message,
        "toxicity_score": toxicity_score,
        "flagged": toxicity_score > 0.7,
        "timestamp": datetime.utcnow()
    }
