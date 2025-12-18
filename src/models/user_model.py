from datetime import datetime

def user_document(username, email, role="student", interests=None):
    return {
        "username": username,
        "email": email,
        "role": role,  # student / mentor / alumni / donor / organization
        "interests": interests or [],
        "eco_points": 0,
        "badges": [],
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
