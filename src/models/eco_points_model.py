from datetime import datetime

def eco_points_document(user_id, points, reason):
    return {
        "user_id": user_id,
        "points": points,
        "reason": reason,  # e.g., project contribution, donation, event
        "date": datetime.utcnow()
    }
