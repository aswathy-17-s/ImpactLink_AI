from datetime import datetime

def event_document(name, description, date, organizer_id):
    return {
        "name": name,
        "description": description,
        "date": date,
        "organizer_id": organizer_id,
        "participants": [],
        "eco_points_reward": 10,
        "created_at": datetime.utcnow()
    }
