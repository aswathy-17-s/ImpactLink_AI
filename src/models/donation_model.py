from datetime import datetime

def donation_document(user_id, project_id, amount):
    return {
        "user_id": user_id,
        "project_id": project_id,
        "amount": amount,
        "date": datetime.utcnow(),
        "eco_points_earned": int(amount / 10)
    }
