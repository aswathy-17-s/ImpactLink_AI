from datetime import datetime

def community_group_document(name, members=None):
    return {
        "name": name,
        "members": members or [],
        "created_at": datetime.utcnow()
    }
