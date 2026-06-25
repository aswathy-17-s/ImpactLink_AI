#setup_collections.py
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

collections = [
    "users",
    "posts",          
    "projects",
    "events",
    "exchanges",
    "chat_messages",
    "likes",
    "comments",
    "leaderboard",
    "ai_recommendations",
    "community",
    "discussions",
    "moderation_logs",
    "blocked_users",
    "mentor_personalization",
    "user_profiles"
]

for name in collections:
    if name not in db.list_collection_names():
        db.create_collection(name)
        print(f"✅ Created: {name}")
    else:
        print(f"⚡ Already exists: {name}")

# Create indexes for performance
index_configs = [
    ("users", [("username", 1), ("email", 1)]),
    ("leaderboard", [("eco_points", -1), ("updated_at", -1)]),
    ("chat_messages", [("sender_id", 1), ("recipient_id", 1), ("created_at", -1)]),
    ("discussions", [("community_id", 1), ("created_at", -1)]),
    ("moderation_logs", [("reported_user_id", 1), ("created_at", -1)]),
    ("blocked_users", [("blocker_id", 1)]),
]

for collection_name, indexes in index_configs:
    collection = db[collection_name]
    for index_fields in indexes:
        collection.create_index(index_fields)
        print(f"✅ Index created for {collection_name}: {index_fields}")

print("\n🎯 Database setup complete for ImpactLink AI!")
