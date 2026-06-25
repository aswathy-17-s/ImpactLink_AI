from flask import Blueprint, request, jsonify
from src.database.db import get_db
from datetime import datetime, timedelta
from bson import ObjectId

leaderboard_bp = Blueprint("leaderboard", __name__)
db = get_db()

@leaderboard_bp.route("/rankings", methods=["GET"])
def get_rankings():
    """
    Get top users ranked by eco points.
    Query params:
    - limit: number of results (default 20)
    - offset: pagination offset (default 0)
    - filter: 'all', 'month', 'week' (default 'all')
    """
    limit = int(request.args.get("limit", 20))
    offset = int(request.args.get("offset", 0))
    filter_period = request.args.get("filter", "all")
    
    # Build date filter
    query = {}
    if filter_period == "month":
        one_month_ago = datetime.utcnow() - timedelta(days=30)
        query["updated_at"] = {"$gte": one_month_ago}
    elif filter_period == "week":
        one_week_ago = datetime.utcnow() - timedelta(days=7)
        query["updated_at"] = {"$gte": one_week_ago}
    
    # Fetch leaderboard entries
    entries = list(
        db.leaderboard.find(query)
        .sort("eco_points", -1)
        .skip(offset)
        .limit(limit)
    )
    
    # Assign ranks
    for i, entry in enumerate(entries, start=offset + 1):
        entry["_id"] = str(entry["_id"])
        entry["rank"] = i
    
    total = db.leaderboard.count_documents(query)
    
    return jsonify({
        "rankings": entries,
        "total": total,
        "offset": offset,
        "limit": limit
    }), 200

@leaderboard_bp.route("/user/<user_id>/rank", methods=["GET"])
def get_user_rank(user_id):
    """Get a specific user's rank and stats."""
    entry = db.leaderboard.find_one({"user_id": user_id})
    
    if not entry:
        return jsonify({"error": "User not found in leaderboard"}), 404
    
    # Calculate rank
    rank = db.leaderboard.count_documents({
        "eco_points": {"$gt": entry["eco_points"]}
    }) + 1
    
    entry["_id"] = str(entry["_id"])
    entry["rank"] = rank
    
    return jsonify(entry), 200

@leaderboard_bp.route("/update-points", methods=["POST"])
def update_eco_points():
    """
    Update a user's eco points.
    Body: { user_id, points_change, activity_type }
    """
    data = request.get_json()
    user_id = data.get("user_id")
    points_change = data.get("points_change", 0)
    activity_type = data.get("activity_type", "unknown")
    
    if not user_id:
        return jsonify({"error": "user_id required"}), 400
    
    # Update or create leaderboard entry
    result = db.leaderboard.find_one_and_update(
        {"user_id": user_id},
        {
            "$inc": {"eco_points": points_change},
            "$push": {
                "activity_log": {
                    "type": activity_type,
                    "points": points_change,
                    "timestamp": datetime.utcnow()
                }
            },
            "$set": {"updated_at": datetime.utcnow()}
        },
        upsert=True,
        return_document=True
    )
    
    result["_id"] = str(result["_id"])
    
    return jsonify({
        "message": "Points updated",
        "eco_points": result.get("eco_points", 0),
        "activity": activity_type
    }), 200

@leaderboard_bp.route("/achievements/<user_id>", methods=["GET"])
def get_achievements(user_id):
    """Get user's achievements and badges."""
    entry = db.leaderboard.find_one({"user_id": user_id})
    
    if not entry:
        return jsonify({"error": "User not found"}), 404
    
    eco_points = entry.get("eco_points", 0)
    projects_completed = entry.get("projects_count", 0)
    
    # Define achievement thresholds
    achievements = []
    
    if eco_points >= 1000:
        achievements.append({
            "id": "eco_starter",
            "name": "Eco Starter",
            "description": "Earned 1000 eco points",
            "icon": "🌱",
            "unlocked_at": entry.get("created_at")
        })
    
    if eco_points >= 5000:
        achievements.append({
            "id": "eco_champion",
            "name": "Eco Champion",
            "description": "Earned 5000 eco points",
            "icon": "🏆",
            "unlocked_at": entry.get("created_at")
        })
    
    if eco_points >= 10000:
        achievements.append({
            "id": "eco_legend",
            "name": "Eco Legend",
            "description": "Earned 10000 eco points",
            "icon": "👑",
            "unlocked_at": entry.get("created_at")
        })
    
    if projects_completed >= 5:
        achievements.append({
            "id": "project_pioneer",
            "name": "Project Pioneer",
            "description": "Completed 5 projects",
            "icon": "🚀",
            "unlocked_at": entry.get("created_at")
        })
    
    if projects_completed >= 10:
        achievements.append({
            "id": "project_master",
            "name": "Project Master",
            "description": "Completed 10 projects",
            "icon": "⭐",
            "unlocked_at": entry.get("created_at")
        })
    
    return jsonify({
        "user_id": user_id,
        "eco_points": eco_points,
        "projects_completed": projects_completed,
        "achievements": achievements,
        "count": len(achievements)
    }), 200

@leaderboard_bp.route("/stats", methods=["GET"])
def get_leaderboard_stats():
    """Get overall leaderboard statistics."""
    total_users = db.leaderboard.count_documents({})
    total_eco_points = db.leaderboard.aggregate([
        {"$group": {"_id": None, "total": {"$sum": "$eco_points"}}}
    ])
    
    total_points = 0
    for doc in total_eco_points:
        total_points = doc.get("total", 0)
    
    # Get top contributor
    top_user = db.leaderboard.find_one(sort=[("eco_points", -1)])
    
    return jsonify({
        "total_users": total_users,
        "total_eco_points": total_points,
        "average_eco_points": total_points // total_users if total_users > 0 else 0,
        "top_contributor": top_user["user_id"] if top_user else None,
        "top_contributor_points": top_user.get("eco_points", 0) if top_user else 0
    }), 200
