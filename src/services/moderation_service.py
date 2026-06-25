import re
from datetime import datetime
from src.database.db import get_db

# Profanity filter - can be extended with better-profanity library
VULGAR_PATTERNS = [
    r'\b(damn|hell|crap|stupid|idiot|moron|jerk|ass|bastard|bitch|fuck|shit|piss|cock|dick|pussy|whore|slut|douche)\b',
    r'(?i)\b(kill|murder|rape|suicide|bomb|terrorist|hate|racist|nazi)\b',
]

VULGAR_KEYWORDS = {
    'damn', 'hell', 'crap', 'stupid', 'idiot', 'moron', 'jerk', 'ass',
    'bastard', 'bitch', 'fuck', 'shit', 'piss', 'cock', 'dick', 'pussy',
    'whore', 'slut', 'douche', 'nigger', 'faggot', 'retard'
}

class ModerationService:
    def __init__(self):
        self.db = get_db()
    
    def check_content(self, content):
        """
        Check if content contains vulgar/offensive words.
        Returns: (is_vulgar: bool, violations: list)
        """
        violations = []
        
        # Convert to lowercase for checking
        content_lower = content.lower()
        
        # Check against keyword set
        words = re.findall(r'\b\w+\b', content_lower)
        for word in words:
            if word in VULGAR_KEYWORDS:
                violations.append(word)
        
        # Check regex patterns
        for pattern in VULGAR_PATTERNS:
            matches = re.findall(pattern, content_lower)
            violations.extend(matches)
        
        is_vulgar = len(violations) > 0
        return is_vulgar, list(set(violations))  # Remove duplicates
    
    def report_user(self, reporter_id, reported_user_id, content, reason="vulgar_content"):
        """
        Create a moderation report.
        Returns: report_id
        """
        report = {
            "reporter_id": reporter_id,
            "reported_user_id": reported_user_id,
            "content": content,
            "reason": reason,
            "status": "pending",  # pending, reviewed, action_taken
            "created_at": datetime.utcnow()
        }
        result = self.db.moderation_logs.insert_one(report)
        
        # Check if user should be auto-blocked
        report_count = self.db.moderation_logs.count_documents({
            "reported_user_id": reported_user_id,
            "status": "action_taken"
        })
        
        if report_count >= 3:  # Auto-block after 3 violations
            self.block_user(reported_user_id, "auto_block", "Multiple moderation violations")
        
        return str(result.inserted_id)
    
    def block_user(self, blocker_id, blocked_id, reason=""):
        """Block a user from interactions."""
        # Check if already blocked
        existing = self.db.blocked_users.find_one({
            "blocker_id": blocker_id,
            "blocked_id": blocked_id
        })
        
        if not existing:
            self.db.blocked_users.insert_one({
                "blocker_id": blocker_id,
                "blocked_id": blocked_id,
                "reason": reason,
                "created_at": datetime.utcnow()
            })
            return True
        return False
    
    def unblock_user(self, blocker_id, blocked_id):
        """Unblock a user."""
        result = self.db.blocked_users.delete_one({
            "blocker_id": blocker_id,
            "blocked_id": blocked_id
        })
        return result.deleted_count > 0
    
    def is_blocked(self, user_id, target_user_id):
        """Check if user_id has blocked target_user_id."""
        return self.db.blocked_users.find_one({
            "blocker_id": user_id,
            "blocked_id": target_user_id
        }) is not None
    
    def get_moderation_logs(self, limit=20):
        """Get recent moderation reports."""
        logs = list(self.db.moderation_logs.find()
                   .sort("created_at", -1)
                   .limit(limit))
        for log in logs:
            log["_id"] = str(log["_id"])
        return logs
    
    def update_report_status(self, report_id, status, admin_notes=""):
        """Update moderation report status."""
        from bson import ObjectId
        result = self.db.moderation_logs.update_one(
            {"_id": ObjectId(report_id)},
            {
                "$set": {
                    "status": status,
                    "admin_notes": admin_notes,
                    "updated_at": datetime.utcnow()
                }
            }
        )
        return result.modified_count > 0
