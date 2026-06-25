# src/routes/api_routes.py - Enhanced with CRUD operations
from flask import Blueprint, request, jsonify
from src.database.db import get_db
from src.models.user_model import user_document
from src.models.project_model import project_document
from src.models.donation_model import donation_document
from bson import ObjectId
from datetime import datetime
import os

api_bp = Blueprint("api_bp", __name__)
db = get_db()

def normalize_post_document(post):
    if not post:
        return post

    post["_id"] = str(post["_id"])

    if post.get("author_id") is not None:
        post["author_id"] = str(post["author_id"])
    else:
        post["author_id"] = post.get("author_id", None)

    for field in ("created_at", "updated_at"):
        if isinstance(post.get(field), datetime):
            post[field] = post[field].isoformat()

    return post

# ============ USERS / PROFILE ============
@api_bp.route("/api/users", methods=["POST"])
def create_user():
    data = request.get_json()
    user = user_document(
        data["username"], 
        data["email"], 
        data.get("role", "student"), 
        data.get("interests", [])
    )
    db.users.insert_one(user)
    return jsonify({"message": "User created successfully!", "user": user}), 201


@api_bp.route("/api/users", methods=["GET"])
def get_users():
    users = list(db.users.find({}, {"_id": 0}))
    return jsonify(users), 200


@api_bp.route("/api/users/<user_id>", methods=["GET"])
def get_user(user_id):
    try:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404
        user["_id"] = str(user["_id"])
        return jsonify(user), 200
    except:
        return jsonify({"error": "Invalid user ID"}), 400


@api_bp.route("/api/users/<user_id>", methods=["PUT"])
def update_user(user_id):
    try:
        data = request.get_json()
        # Update allowed fields
        allowed_fields = ["username", "bio", "interests", "location", "avatar_url"]
        update_data = {k: v for k, v in data.items() if k in allowed_fields}
        update_data["updated_at"] = datetime.utcnow()
        
        result = db.users.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "User not found"}), 404
        
        return jsonify({"message": "User updated successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/users/<user_id>/profile", methods=["GET"])
def get_user_profile(user_id):
    """Get user profile with their posts and stats"""
    try:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404
        
        # Get user's posts
        posts = list(db.posts.find({"author_id": ObjectId(user_id)}))
        
        # Get user's comments count
        comments_count = db.comments.count_documents({"author_id": ObjectId(user_id)})
        
        # Format response
        user["_id"] = str(user["_id"])
        user["posts_count"] = len(posts)
        user["comments_count"] = comments_count
        user["eco_points"] = user.get("eco_points", 0)
        
        return jsonify(user), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ============ POSTS / PROJECTS ============
@api_bp.route("/api/posts", methods=["POST"])
def create_post():
    try:
        data = request.get_json()
        
        post = {
            "_id": ObjectId(),
            "author_id": ObjectId(data.get("author_id")),
            "author_name": data.get("author_name", "User"),
            "type": data.get("type", "project"),
            "title": data.get("title", ""),
            "content": data.get("content", ""),
            "category": data.get("category", ""),
            "image": data.get("image", ""),
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "likes": 0,
            "comments": [],
            "members": data.get("members", []),
            "location": data.get("location", ""),
            "tags": data.get("tags", [])
        }
        
        db.posts.insert_one(post)
        post["_id"] = str(post["_id"])
        post["author_id"] = str(post["author_id"])
        post["created_at"] = post["created_at"].isoformat()
        post["updated_at"] = post["updated_at"].isoformat()
        
        return jsonify({"message": "Post created successfully!", "post": post}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/posts", methods=["GET"])
def get_posts():
    try:
        # Ensure db is initialized (MongoDB objects don't support bool(), use 'is None')
        if db is None:
            return jsonify({"error": "Database not initialized"}), 500
        
        posts = list(db.posts.find().sort("created_at", -1))
        
        for post in posts:
            normalize_post_document(post)
        
        return jsonify(posts), 200
    except Exception as e:
        import traceback
        print(f"❌ Error in get_posts: {e}")
        print(traceback.format_exc())
        return jsonify({"error": str(e), "status": "failed"}), 400


@api_bp.route("/api/posts/<post_id>", methods=["GET"])
def get_post(post_id):
    try:
        post = db.posts.find_one({"_id": ObjectId(post_id)})
        if not post:
            return jsonify({"error": "Post not found"}), 404
        
        normalize_post_document(post)
        
        return jsonify(post), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/posts/<post_id>", methods=["PUT"])
def update_post(post_id):
    try:
        data = request.get_json()
        
        allowed_fields = ["title", "content", "category", "image", "tags", "location"]
        update_data = {k: v for k, v in data.items() if k in allowed_fields}
        update_data["updated_at"] = datetime.utcnow()
        
        result = db.posts.update_one(
            {"_id": ObjectId(post_id)},
            {"$set": update_data}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Post not found"}), 404
        
        return jsonify({"message": "Post updated successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/posts/<post_id>", methods=["DELETE"])
def delete_post(post_id):
    try:
        # Delete post
        result = db.posts.delete_one({"_id": ObjectId(post_id)})
        
        if result.deleted_count == 0:
            return jsonify({"error": "Post not found"}), 404
        
        # Delete associated comments
        db.comments.delete_many({"post_id": ObjectId(post_id)})
        
        return jsonify({"message": "Post deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/posts/<post_id>/like", methods=["POST"])
def like_post(post_id):
    try:
        result = db.posts.update_one(
            {"_id": ObjectId(post_id)},
            {"$inc": {"likes": 1}}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Post not found"}), 404
        
        return jsonify({"message": "Post liked successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/posts/<post_id>/unlike", methods=["POST"])
def unlike_post(post_id):
    try:
        result = db.posts.update_one(
            {"_id": ObjectId(post_id)},
            {"$inc": {"likes": -1}}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Post not found"}), 404
        
        return jsonify({"message": "Post unliked successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/users/<user_id>/posts", methods=["GET"])
def get_user_posts(user_id):
    """Get all posts by a specific user"""
    try:
        posts = list(db.posts.find({"author_id": ObjectId(user_id)}).sort("created_at", -1))
        
        for post in posts:
            normalize_post_document(post)
        
        return jsonify(posts), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ============ COMMENTS ============
@api_bp.route("/api/posts/<post_id>/comments", methods=["POST"])
def create_comment(post_id):
    try:
        data = request.get_json()
        
        comment = {
            "_id": ObjectId(),
            "post_id": ObjectId(post_id),
            "author_id": ObjectId(data.get("author_id")),
            "author_name": data.get("author_name", "User"),
            "content": data.get("content", ""),
            "created_at": datetime.utcnow(),
            "updated_at": datetime.utcnow(),
            "likes": 0
        }
        
        db.comments.insert_one(comment)
        
        # Update post's comments array
        db.posts.update_one(
            {"_id": ObjectId(post_id)},
            {"$push": {"comments": str(comment["_id"])}}
        )
        
        comment["_id"] = str(comment["_id"])
        comment["post_id"] = str(comment["post_id"])
        comment["author_id"] = str(comment["author_id"])
        comment["created_at"] = comment["created_at"].isoformat()
        
        return jsonify({"message": "Comment created successfully!", "comment": comment}), 201
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/posts/<post_id>/comments", methods=["GET"])
def get_comments(post_id):
    try:
        comments = list(db.comments.find({"post_id": ObjectId(post_id)}).sort("created_at", -1))
        
        for comment in comments:
            comment["_id"] = str(comment["_id"])
            comment["post_id"] = str(comment["post_id"])
            comment["author_id"] = str(comment["author_id"])
            if isinstance(comment.get("created_at"), datetime):
                comment["created_at"] = comment["created_at"].isoformat()
            if isinstance(comment.get("updated_at"), datetime):
                comment["updated_at"] = comment["updated_at"].isoformat()
        
        return jsonify(comments), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/comments/<comment_id>", methods=["PUT"])
def update_comment(comment_id):
    try:
        data = request.get_json()
        
        result = db.comments.update_one(
            {"_id": ObjectId(comment_id)},
            {"$set": {
                "content": data.get("content"),
                "updated_at": datetime.utcnow()
            }}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Comment not found"}), 404
        
        return jsonify({"message": "Comment updated successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/comments/<comment_id>", methods=["DELETE"])
def delete_comment(comment_id):
    try:
        # Get comment to find post_id
        comment = db.comments.find_one({"_id": ObjectId(comment_id)})
        if not comment:
            return jsonify({"error": "Comment not found"}), 404
        
        # Delete comment
        db.comments.delete_one({"_id": ObjectId(comment_id)})
        
        # Remove from post's comments array
        db.posts.update_one(
            {"_id": comment["post_id"]},
            {"$pull": {"comments": comment_id}}
        )
        
        return jsonify({"message": "Comment deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


@api_bp.route("/api/comments/<comment_id>/like", methods=["POST"])
def like_comment(comment_id):
    try:
        result = db.comments.update_one(
            {"_id": ObjectId(comment_id)},
            {"$inc": {"likes": 1}}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Comment not found"}), 404
        
        return jsonify({"message": "Comment liked"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ============ PROJECTS ============
@api_bp.route("/api/projects", methods=["POST"])
def create_project():
    data = request.get_json()
    project = project_document(
        data["title"], 
        data["description"], 
        data["creator_id"], 
        data.get("tags", [])
    )
    db.projects.insert_one(project)
    return jsonify({"message": "Project created successfully!", "project": project}), 201


@api_bp.route("/api/projects", methods=["GET"])
def get_projects():
    projects = list(db.projects.find({}, {"_id": 0}))
    return jsonify(projects), 200


@api_bp.route("/api/projects/<project_id>", methods=["DELETE"])
def delete_project(project_id):
    try:
        result = db.projects.delete_one({"_id": ObjectId(project_id)})
        if result.deleted_count == 0:
            return jsonify({"error": "Project not found"}), 404
        return jsonify({"message": "Project deleted successfully"}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400


# ============ DONATIONS ============
@api_bp.route("/api/donations", methods=["POST"])
def add_donation():
    data = request.get_json()
    donation = donation_document(
        data["user_id"], 
        data["project_id"], 
        data["amount"]
    )
    db.donations.insert_one(donation)
    return jsonify({"message": "Donation recorded!", "donation": donation}), 201


@api_bp.route("/api/donations", methods=["GET"])
def get_donations():
    donations = list(db.donations.find({}, {"_id": 0}))
    return jsonify(donations), 200


# ============ SEARCH ============
@api_bp.route("/api/search", methods=["GET"])
def search_posts():
    try:
        q = request.args.get("q", "")
        posts = list(db.posts.find({
            "$or": [
                {"title": {"$regex": q, "$options": "i"}},
                {"content": {"$regex": q, "$options": "i"}},
                {"tags": {"$in": [q]}}
            ]
        }).sort("created_at", -1))
        
        for post in posts:
            normalize_post_document(post)
        
        return jsonify(posts), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 400