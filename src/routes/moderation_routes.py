from flask import Blueprint, request, jsonify
from src.services.moderation_service import ModerationService
from datetime import datetime

moderation_bp = Blueprint("moderation", __name__)
moderation_service = ModerationService()

@moderation_bp.route("/check-content", methods=["POST"])
def check_content():
    """
    Check if content contains vulgar/offensive words.
    Body: { content }
    """
    data = request.get_json()
    content = data.get("content", "")
    
    is_vulgar, violations = moderation_service.check_content(content)
    
    return jsonify({
        "is_vulgar": is_vulgar,
        "violations": violations,
        "message": "Content is clean" if not is_vulgar else "Content contains inappropriate language"
    }), 200

@moderation_bp.route("/report", methods=["POST"])
def report_user():
    """
    Report a user for inappropriate behavior.
    Body: { reporter_id, reported_user_id, content, reason }
    """
    data = request.get_json()
    
    reporter_id = data.get("reporter_id")
    reported_user_id = data.get("reported_user_id")
    content = data.get("content", "")
    reason = data.get("reason", "inappropriate_behavior")
    
    if not reporter_id or not reported_user_id:
        return jsonify({"error": "Missing required fields"}), 400
    
    # Check content for violations
    is_vulgar, violations = moderation_service.check_content(content)
    
    # Create report
    report_id = moderation_service.report_user(
        reporter_id, 
        reported_user_id, 
        content, 
        reason=reason if not is_vulgar else "vulgar_content"
    )
    
    return jsonify({
        "message": "Report submitted",
        "report_id": report_id,
        "violations_found": is_vulgar,
        "violations": violations
    }), 201

@moderation_bp.route("/block-user", methods=["POST"])
def block_user():
    """
    Block a user.
    Body: { blocker_id, blocked_id, reason }
    """
    data = request.get_json()
    blocker_id = data.get("blocker_id")
    blocked_id = data.get("blocked_id")
    reason = data.get("reason", "")
    
    success = moderation_service.block_user(blocker_id, blocked_id, reason)
    
    return jsonify({
        "message": "User blocked" if success else "User already blocked",
        "success": success
    }), 200

@moderation_bp.route("/unblock-user", methods=["POST"])
def unblock_user():
    """
    Unblock a user.
    Body: { blocker_id, blocked_id }
    """
    data = request.get_json()
    blocker_id = data.get("blocker_id")
    blocked_id = data.get("blocked_id")
    
    success = moderation_service.unblock_user(blocker_id, blocked_id)
    
    return jsonify({
        "message": "User unblocked" if success else "User not in blocked list",
        "success": success
    }), 200

@moderation_bp.route("/is-blocked/<user_id>/<target_user_id>", methods=["GET"])
def is_blocked(user_id, target_user_id):
    """Check if a user has blocked another user."""
    blocked = moderation_service.is_blocked(user_id, target_user_id)
    
    return jsonify({
        "user_id": user_id,
        "target_user_id": target_user_id,
        "is_blocked": blocked
    }), 200

@moderation_bp.route("/logs", methods=["GET"])
def get_moderation_logs():
    """Get moderation logs (admin only)."""
    limit = int(request.args.get("limit", 20))
    
    logs = moderation_service.get_moderation_logs(limit)
    
    return jsonify({
        "logs": logs,
        "count": len(logs)
    }), 200

@moderation_bp.route("/logs/<report_id>", methods=["PUT"])
def update_report_status(report_id):
    """Update report status (admin only)."""
    data = request.get_json()
    status = data.get("status")
    admin_notes = data.get("admin_notes", "")
    
    if status not in ["pending", "reviewed", "action_taken", "dismissed"]:
        return jsonify({"error": "Invalid status"}), 400
    
    success = moderation_service.update_report_status(report_id, status, admin_notes)
    
    return jsonify({
        "message": "Report updated" if success else "Report not found",
        "success": success
    }), 200

@moderation_bp.route("/user/<user_id>/reports", methods=["GET"])
def get_user_reports(user_id):
    """Get all reports against a specific user."""
    from src.database.db import get_db
    db = get_db()
    
    reports = list(db.moderation_logs.find({
        "reported_user_id": user_id
    }).sort("created_at", -1).limit(50))
    
    for report in reports:
        report["_id"] = str(report["_id"])
    
    return jsonify({
        "user_id": user_id,
        "report_count": len(reports),
        "reports": reports
    }), 200

@moderation_bp.route("/user/<user_id>/blocked-users", methods=["GET"])
def get_blocked_users(user_id):
    """Get list of users blocked by a user."""
    from src.database.db import get_db
    db = get_db()
    
    blocked = list(db.blocked_users.find({
        "blocker_id": user_id
    }).sort("created_at", -1))
    
    for record in blocked:
        record["_id"] = str(record["_id"])
    
    return jsonify({
        "user_id": user_id,
        "blocked_count": len(blocked),
        "blocked_users": blocked
    }), 200
