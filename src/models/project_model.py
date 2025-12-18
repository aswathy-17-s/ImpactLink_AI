from datetime import datetime

def project_document(title, description, creator_id, tags=None):
    return {
        "title": title,
        "description": description,
        "creator_id": creator_id,
        "tags": tags or [],
        "status": "open",  # open / ongoing / completed
        "participants": [],
        "success_probability": None,  # ML model prediction
        "created_at": datetime.utcnow()
    }
