from datetime import datetime

def mentor_document(name, expertise, email):
    return {
        "name": name,
        "expertise": expertise,
        "email": email,
        "mentees": [],
        "created_at": datetime.utcnow()
    }
