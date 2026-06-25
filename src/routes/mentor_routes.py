from flask import Blueprint, request, jsonify
from src.services.mentor_service import EcoMentorService

mentor_bp = Blueprint("mentor", __name__)
mentor_service = EcoMentorService()

@mentor_bp.route("/profile/<user_id>", methods=["GET"])
def get_mentor_profile(user_id):
    """Get user's eco mentor profile."""
    profile = mentor_service.get_user_profile(user_id)
    profile["_id"] = str(profile.get("_id", ""))
    
    return jsonify(profile), 200

@mentor_bp.route("/profile/<user_id>/interests", methods=["PUT"])
def update_interests(user_id):
    """Update user's eco interests."""
    data = request.get_json()
    interests = data.get("interests", [])
    
    mentor_service.update_user_interests(user_id, interests)
    
    return jsonify({
        "message": "Interests updated",
        "interests": interests
    }), 200

@mentor_bp.route("/recommendations/<user_id>", methods=["GET"])
def get_recommendations(user_id):
    """Get personalized project recommendations."""
    limit = int(request.args.get("limit", 5))
    
    recommendations = mentor_service.get_project_recommendations(user_id, limit)
    
    return jsonify({
        "user_id": user_id,
        "recommendations": recommendations,
        "count": len(recommendations)
    }), 200

@mentor_bp.route("/faq/<user_id>", methods=["GET"])
def get_faq(user_id):
    """Get personalized FAQ."""
    search_query = request.args.get("q")
    
    faq = mentor_service.get_personalized_faq(user_id, search_query)
    
    return jsonify({
        "user_id": user_id,
        "faq": faq,
        "count": len(faq)
    }), 200

@mentor_bp.route("/tips/<user_id>", methods=["GET"])
def get_tips_of_day(user_id):
    """Get personalized daily eco-tips."""
    tips = mentor_service.get_tips_of_the_day(user_id)
    
    return jsonify({
        "user_id": user_id,
        "tips": tips,
        "count": len(tips)
    }), 200

@mentor_bp.route("/ask", methods=["POST"])
def ask_mentor():
    """Ask the eco mentor a question."""
    data = request.get_json()
    user_id = data.get("user_id")
    question = data.get("question")
    
    if not question:
        return jsonify({"error": "question required"}), 400
    
    # Check for vulgar content in question
    from src.services.moderation_service import ModerationService
    moderation = ModerationService()
    is_vulgar, violations = moderation.check_content(question)
    
    if is_vulgar:
        return jsonify({
            "error": "Your question contains inappropriate language",
            "violations": violations
        }), 400
    
    try:
        from src.services.mentor_service import EcoMentorService as MentorService
        service = MentorService()
        if service.model:
            response = service.model.generate_content(f"""
            As an eco sustainability mentor, provide a helpful answer to this question from a user.
            Answer should be concise (2-3 paragraphs), actionable, and encouraging.
            
            Question: {question}
            """)
            
            answer = response.text
        else:
            answer = "I'm currently processing your question. Please try again shortly."
        
        return jsonify({
            "user_id": user_id,
            "question": question,
            "answer": answer
        }), 200
    
    except Exception as e:
        return jsonify({
            "error": "Failed to get mentor response",
            "details": str(e)
        }), 500
