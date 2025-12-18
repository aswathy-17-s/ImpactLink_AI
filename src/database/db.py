from pymongo import MongoClient

uri = "mongodb+srv://impactlink_admin:IMPACTLINKAIADMIN17@impactlinkcluster.92wt6av.mongodb.net/?retryWrites=true&w=majority&tls=true&tlsAllowInvalidCertificates=true"
client = MongoClient(uri, serverSelectionTimeoutMS=30000)
db = client["ImpactLinkAI"]

def get_db():
    return db
