from flask import Blueprint, request, jsonify
from src.database.db import get_db
from datetime import datetime

feed_bp = Blueprint("feed_bp", __name__)
db = get_db()

@feed_bp.route("/api/feed", methods=["GET"])
def get_feed():
    posts = list(db.posts.find({}, {"_id": 0}).sort("created_at", -1))
    return jsonify(posts), 200


@feed_bp.route("/api/feed", methods=["POST"])
def create_post():
    data = request.json
    post = {
        "author_id": data["author_id"],
        "author_name": data["author_name"],
        "author_avatar": data.get("author_avatar", "U"),
        "type": data["type"],  # exchange / event / project
        "content": data["content"],
        "offering": data.get("offering"),
        "seeking": data.get("seeking"),
        "tags": data.get("tags", []),
        "likes": 0,
        "comments": 0,
        "created_at": datetime.utcnow()
    }

    db.posts.insert_one(post)
    return jsonify({"message": "Post created"}), 201
