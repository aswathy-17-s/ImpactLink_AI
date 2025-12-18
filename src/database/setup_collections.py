from pymongo import MongoClient

uri = "mongodb+srv://impactlink_admin:IMPACTLINKAIADMIN17@impactlinkcluster.92wt6av.mongodb.net/?appName=ImpactLinkCluster"
client = MongoClient(uri)
db = client["ImpactLinkAI"]

collections = [
    "users",
    "projects",
    "events",
    "donations",
    "leaderboard",
    "ai_recommendations",
    "community"
]

for name in collections:
    if name not in db.list_collection_names():
        db.create_collection(name)
        print(f"✅ Created: {name}")
    else:
        print(f"⚡ Already exists: {name}")

print("\n🎯 Database setup complete for ImpactLink AI!")
