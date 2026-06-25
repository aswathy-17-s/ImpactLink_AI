from pymongo import MongoClient 
import os
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

MONGO_URI = os.getenv("MONGO_URI")

if not MONGO_URI:
    raise RuntimeError("❌ MONGO_URI not found in environment variables")

client = MongoClient(MONGO_URI)
db = client["ImpactLinkAI"] 
def get_db(): 
    return db #this is db.py