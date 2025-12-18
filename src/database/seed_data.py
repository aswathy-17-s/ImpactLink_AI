from pymongo import MongoClient
from datetime import datetime


uri = "mongodb+srv://impactlink_admin:IMPACTLINKAIADMIN17@impactlinkcluster.92wt6av.mongodb.net/?appName=ImpactLinkCluster"
client = MongoClient(uri)
db = client["ImpactLinkAI"]

# Sample data
sample_user = {
    "name": "Ashu",
    "role": "Student",
    "email": "ashu@example.com",
    "interests": ["Sustainability", "AI", "Community Projects"],
    "eco_points": 120,
    "badges": ["EcoStarter", "GreenThinker"],
    "joined_on": datetime.utcnow()
}

sample_project = {
    "title": "Eco Waste Management",
    "description": "AI-driven waste sorting and recycling project",
    "created_by": "Ashu",
    "status": "Active",
    "success_prediction": 0.85,
    "participants": ["Ashu"],
    "created_at": datetime.utcnow()
}

sample_donation = {
    "donor_name": "GreenFuture Org",
    "project_title": "Eco Waste Management",
    "amount": 5000,
    "eco_points": 50,
    "donated_on": datetime.utcnow()
}


db.users.insert_one(sample_user)
db.projects.insert_one(sample_project)
db.donations.insert_one(sample_donation)

print("🎯 Sample data inserted successfully into ImpactLink AI database!")
