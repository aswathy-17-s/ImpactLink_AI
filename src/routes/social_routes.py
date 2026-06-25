from flask import Blueprint, request, jsonify
from src.database.db import get_db
from bson import ObjectId
import datetime

social_bp = Blueprint("social_bp", __name__)
db = get_db()

# ---------------- POSTS (The "Feed") ----------------
@social_bp.route("/posts", methods=["POST"])
def create_post():
    data = request.get_json()
    post = {
        "user_id": data["user_id"],
        "image_url": data["image_url"],  # Link to your image storage
        "caption": data.get("caption", ""),
        "likes_count": 0,
        "created_at": datetime.datetime.utcnow()
    }
    result = db.posts.insert_one(post)
    return jsonify({"message": "Post shared!", "post_id": str(result.inserted_id)}), 201

@social_bp.route("/feed", methods=["GET"])
def get_feed():
    # In a real app, you'd filter by followed users
    posts = list(db.posts.find().sort("created_at", -1).limit(20))
    for post in posts:
        post["_id"] = str(post["_id"])
    return jsonify(posts), 200

# ---------------- LIKES ----------------
@social_bp.route("/posts/<post_id>/like", methods=["POST"])
def like_post(post_id):
    user_id = request.json.get("user_id")
    # Add to likes collection and increment post counter
    db.posts.update_one({"_id": ObjectId(post_id)}, {"$inc": {"likes_count": 1}})
    return jsonify({"message": "Liked!"}), 200

# ---------------- FOLLOW SYSTEM ----------------
@social_bp.route("/follow", methods=["POST"])
def follow_user():
    data = request.json
    db.relationships.update_one(
        {"follower_id": data["follower_id"]},
        {"$addToSet": {"following": data["target_id"]}},
        upsert=True
    )
    return jsonify({"message": "User followed"}), 200