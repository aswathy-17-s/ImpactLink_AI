from flask import Blueprint, request, jsonify
from src.database.db import get_db
from datetime import datetime
from bson import ObjectId

community_bp = Blueprint("community", __name__)
db = get_db()

# ==================== COMMUNITIES ====================

@community_bp.route("/communities", methods=["GET"])
def get_communities():
    """Get all communities with optional filtering."""
    category = request.args.get("category")
    search = request.args.get("search")
    limit = int(request.args.get("limit", 20))
    offset = int(request.args.get("offset", 0))
    
    query = {}
    if category:
        query["category"] = category
    if search:
        query["$text"] = {"$search": search}
    
    communities = list(
        db.community.find(query)
        .sort("members_count", -1)
        .skip(offset)
        .limit(limit)
    )
    
    for comm in communities:
        comm["_id"] = str(comm["_id"])
    
    total = db.community.count_documents(query)
    
    return jsonify({
        "communities": communities,
        "total": total,
        "offset": offset,
        "limit": limit
    }), 200

@community_bp.route("/communities", methods=["POST"])
def create_community():
    """Create a new community."""
    data = request.get_json()
    
    community = {
        "name": data.get("name"),
        "description": data.get("description"),
        "category": data.get("category"),
        "founder_id": data.get("founder_id"),
        "members": [data.get("founder_id")],
        "members_count": 1,
        "icon": data.get("icon", "🌍"),
        "banner_url": data.get("banner_url"),
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    result = db.community.insert_one(community)
    community["_id"] = str(result.inserted_id)
    
    return jsonify(community), 201

@community_bp.route("/communities/<community_id>/join", methods=["POST"])
def join_community(community_id):
    """Join a community."""
    data = request.get_json()
    user_id = data.get("user_id")
    
    result = db.community.find_one_and_update(
        {"_id": ObjectId(community_id)},
        {
            "$addToSet": {"members": user_id},
            "$inc": {"members_count": 1},
            "$set": {"updated_at": datetime.utcnow()}
        },
        return_document=True
    )
    
    if not result:
        return jsonify({"error": "Community not found"}), 404
    
    result["_id"] = str(result["_id"])
    return jsonify({"message": "Joined community", "community": result}), 200

@community_bp.route("/communities/<community_id>/leave", methods=["POST"])
def leave_community(community_id):
    """Leave a community."""
    data = request.get_json()
    user_id = data.get("user_id")
    
    result = db.community.find_one_and_update(
        {"_id": ObjectId(community_id)},
        {
            "$pull": {"members": user_id},
            "$inc": {"members_count": -1},
            "$set": {"updated_at": datetime.utcnow()}
        },
        return_document=True
    )
    
    if not result:
        return jsonify({"error": "Community not found"}), 404
    
    result["_id"] = str(result["_id"])
    return jsonify({"message": "Left community", "community": result}), 200

# ==================== DISCUSSIONS ====================

@community_bp.route("/discussions", methods=["GET"])
def get_discussions():
    """Get discussions for a community."""
    community_id = request.args.get("community_id")
    limit = int(request.args.get("limit", 20))
    offset = int(request.args.get("offset", 0))
    sort_by = request.args.get("sort", "recent")  # recent, popular
    
    query = {}
    if community_id:
        query["community_id"] = community_id
    
    sort_order = ("created_at", -1) if sort_by == "recent" else ("replies_count", -1)
    
    discussions = list(
        db.discussions.find(query)
        .sort(*sort_order)
        .skip(offset)
        .limit(limit)
    )
    
    for disc in discussions:
        disc["_id"] = str(disc["_id"])
    
    total = db.discussions.count_documents(query)
    
    return jsonify({
        "discussions": discussions,
        "total": total,
        "offset": offset,
        "limit": limit
    }), 200

@community_bp.route("/discussions", methods=["POST"])
def create_discussion():
    """Create a new discussion."""
    data = request.get_json()
    
    discussion = {
        "community_id": data.get("community_id"),
        "author_id": data.get("author_id"),
        "title": data.get("title"),
        "content": data.get("content"),
        "category": data.get("category", "general"),
        "tags": data.get("tags", []),
        "likes_count": 0,
        "replies_count": 0,
        "views": 0,
        "created_at": datetime.utcnow(),
        "updated_at": datetime.utcnow()
    }
    
    result = db.discussions.insert_one(discussion)
    discussion["_id"] = str(result.inserted_id)
    
    # Update community post count
    db.community.update_one(
        {"_id": ObjectId(data.get("community_id"))},
        {"$inc": {"discussions_count": 1}}
    )
    
    return jsonify(discussion), 201

@community_bp.route("/discussions/<discussion_id>", methods=["GET"])
def get_discussion(discussion_id):
    """Get a single discussion with replies."""
    from bson import ObjectId
    
    # Increment views
    db.discussions.update_one(
        {"_id": ObjectId(discussion_id)},
        {"$inc": {"views": 1}}
    )
    
    discussion = db.discussions.find_one({"_id": ObjectId(discussion_id)})
    if not discussion:
        return jsonify({"error": "Discussion not found"}), 404
    
    # Get replies
    replies = list(db.discussion_replies.find({
        "discussion_id": discussion_id
    }).sort("created_at", 1).limit(100))
    
    discussion["_id"] = str(discussion["_id"])
    for reply in replies:
        reply["_id"] = str(reply["_id"])
    
    discussion["replies"] = replies
    
    return jsonify(discussion), 200

@community_bp.route("/discussions/<discussion_id>/reply", methods=["POST"])
def reply_to_discussion(discussion_id):
    """Add a reply to a discussion."""
    data = request.get_json()
    
    reply = {
        "discussion_id": discussion_id,
        "author_id": data.get("author_id"),
        "content": data.get("content"),
        "likes_count": 0,
        "created_at": datetime.utcnow()
    }
    
    result = db.discussion_replies.insert_one(reply)
    reply["_id"] = str(result.inserted_id)
    
    # Increment reply count
    db.discussions.update_one(
        {"_id": ObjectId(discussion_id)},
        {"$inc": {"replies_count": 1}}
    )
    
    return jsonify(reply), 201

@community_bp.route("/discussions/<discussion_id>/like", methods=["POST"])
def like_discussion(discussion_id):
    """Like a discussion."""
    data = request.get_json()
    user_id = data.get("user_id")
    
    # Add like
    db.discussion_likes.update_one(
        {"discussion_id": discussion_id, "user_id": user_id},
        {"$set": {"created_at": datetime.utcnow()}},
        upsert=True
    )
    
    # Update count
    db.discussions.update_one(
        {"_id": ObjectId(discussion_id)},
        {"$inc": {"likes_count": 1}}
    )
    
    return jsonify({"message": "Discussion liked"}), 200

@community_bp.route("/communities/<community_id>/members", methods=["GET"])
def get_community_members(community_id):
    """Get members of a community."""
    limit = int(request.args.get("limit", 50))
    
    community = db.community.find_one({"_id": ObjectId(community_id)})
    if not community:
        return jsonify({"error": "Community not found"}), 404
    
    members = community.get("members", [])[:limit]
    
    # Fetch member details
    member_details = []
    for member_id in members:
        user = db.users.find_one({"_id": member_id}, {
            "_id": 1, "username": 1, "avatar": 1, "bio": 1
        })
        if user:
            user["_id"] = str(user["_id"])
            member_details.append(user)
    
    return jsonify({
        "community_id": community_id,
        "members_count": community.get("members_count", 0),
        "members": member_details
    }), 200
