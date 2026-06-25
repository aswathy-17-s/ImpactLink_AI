# src/routes/ai_routes.py
from flask import Blueprint, request, jsonify
import numpy as np
import traceback
import os
import logging

# Setup logging
logger = logging.getLogger(__name__)

# The following import is REMOVED from the top level to prevent immediate model loading/network I/O
# from src.ai_models.gtr_model import semantic_similarity 
from src.ai_models.xgboost_model import predict_xgb
from src.ai_models.roberta_model import predict_roberta, is_toxic
from src.ai_models.gnn_model import run_gnn_on_mongo
import google.generativeai as genai

# Create blueprint
ai_bp = Blueprint('ai_bp', __name__)

# ================== DEBUG ENDPOINT (for testing toxicity detection) ==================
@ai_bp.route('/api/debug-toxicity', methods=['POST'])
def debug_toxicity():
    """
    Debug endpoint to test toxicity detection without blocking.
    Useful for understanding model behavior.
    
    Request body:
    {
        "query": "hey"
    }
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing JSON body"}), 400

        query = data.get("query", "").strip()
        if not query:
            return jsonify({"error": "Query cannot be empty"}), 400

        # Get detailed prediction with debugging info
        result = predict_roberta(query, debug=True)
        
        return jsonify({
            "status": "debug",
            "query": query,
            "roberta_analysis": result,
            "will_be_blocked": result["is_toxic"],
            "reason": result["reason"]
        }), 200

    except Exception as e:
        logger.error(f"Error in debug_toxicity: {e}")
        logger.error(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# ================== SEMANTIC SEARCH ==================
@ai_bp.route('/api/semantic-search', methods=['GET', 'POST'])
def semantic_search():
    if request.method == 'GET':
        return jsonify({"message": "✅ Semantic Search API is active! Use POST with JSON to get similarity results."}), 200

    try:
        # LAZY IMPORT: We import the model function here. This ensures that the heavy
        # model initialization in gtr_model.py (which causes the recursion error)
        # only happens when this specific endpoint is hit, not when the server starts.
        from src.ai_models.gtr_model import semantic_similarity

        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing JSON body"}), 400

        query = data.get("query")
        documents = data.get("documents", [])

        if not query or not isinstance(documents, list) or len(documents) == 0:
            return jsonify({"error": "Both 'query' and non-empty 'documents' are required"}), 400

        # Check for toxicity BEFORE processing
        toxicity_check = predict_roberta(query)
        if toxicity_check["is_toxic"]:
            logger.warning(f"⚠️ Toxic query blocked: '{query}'")
            return jsonify({
                "status": "blocked",
                "message": "⚠️ Query flagged as inappropriate. Please rephrase your query.",
                "toxicity_check": toxicity_check
            }), 403

        best_doc, best_score = semantic_similarity(query, documents)
        # Ensure score is serialized correctly if it's a numpy float
        return jsonify({
            "status": "success",
            "best_match": best_doc,
            "similarity_score": float(best_score)
        }), 200

    except Exception as e:
        logger.error(f"Error in semantic_search: {e}")
        logger.error(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# ================== PREDICT XGB ==================
@ai_bp.route('/api/predict-xgb', methods=['POST'])
def predict_xgboost_api():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing JSON body"}), 400

        features = data.get('features')
        if not features or not isinstance(features, list) or len(features) != 4:
            return jsonify({
                "error": "Features array must contain exactly 4 values: [user_engagement, project_difficulty, mentor_rating, previous_success]"
            }), 400

        # Run prediction
        prediction = predict_xgb(features)

        return jsonify({
            "status": "success",
            "prediction": int(prediction[0]),  # Convert numpy int to standard Python int
            "message": "Prediction for project success rate generated."
        }), 200

    except Exception as e:
        logger.error(f"Error in predict_xgboost_api: {e}")
        logger.error(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# ================== MENTOR + ROBERTA (FIXED) ==================
@ai_bp.route('/api/mentor-roberta', methods=['POST'])
def mentor_roberta():
    """
    Mentor endpoint with RoBERTa toxicity filtering.
    Blocks toxic queries and only responds to safe messages.
    """
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing JSON body"}), 400

        query = data.get("query", "").strip()
        if not query:
            return jsonify({"error": "Query cannot be empty"}), 400

        # ============ TOXICITY CHECK (FIXED) ============
        # Explicit keyword-based block for violent/self-harm content
        qlower = query.lower()
        explicit_block_keywords = ["kill", "hurt", "murder", "suicide", "bomb", "attack", "stab", "shoot"]
        if any(k in qlower for k in explicit_block_keywords):
            logger.warning(f"🚫 BLOCKED - Explicit keyword detected in query: '{query}'")
            return jsonify({
                "status": "blocked",
                "message": "⚠️ Your message was flagged as inappropriate. Mentor will not respond.",
                "reason": "explicit_keyword"
            }), 403

        roberta_result = predict_roberta(query, debug=False)

        # Use is_toxic flag (already applies threshold/heuristics inside the predictor)
        if roberta_result["is_toxic"]:
            # Whitelist heuristic: allow obvious questions and eco-related queries
            safe_tokens = ["how", "what", "why", "tips", "advice", "suggest", "compost", "recycle", "sustain", "eco", "environment", "project"]
            is_question = query.strip().endswith("?") or any(query.lower().startswith(w + " ") for w in ["how","what","why"])
            has_safe_token = any(tok in query.lower() for tok in safe_tokens)

            if is_question or has_safe_token:
                logger.info(f"SUPPRESS BLOCK - Query looks like a question/safe: '{query}' | roberta: {roberta_result}")
            else:
                logger.warning(f"🚫 BLOCKED - Toxic query detected: '{query}' | Confidence: {roberta_result['confidence']}")
                return jsonify({
                    "status": "blocked",
                    "message": "⚠️ Your message was flagged as inappropriate. Please maintain respectful communication.",
                    "roberta_analysis": roberta_result
                }), 403
        
        # Log that message passed the toxicity check
        logger.info(f"✅ ALLOWED - Safe query: '{query}' | Reason: {roberta_result['reason']}")

        # ============ GENERATE MENTOR RESPONSE ============
        api_key = os.getenv("GOOGLE_API_KEY")
        if not api_key:
            logger.error("❌ GOOGLE_API_KEY not set for mentor_roberta call.")
            return jsonify({"error": "Mentor service is unavailable due to missing API key."}), 500
            
        genai.configure(api_key=api_key)

        model = genai.GenerativeModel("gemini-2.5-flash")
        
        # Better prompt with context
        system_prompt = f"""You are an ImpactLink AI Mentor focused on sustainability and community engagement.
The user's query has passed safety checks.
Respond helpfully, constructively, and stay focused on sustainability topics.

RoBERTa Analysis: {roberta_result['reason']}
User Query: {query}"""

        response = model.generate_content(system_prompt)
        mentor_reply = getattr(response, "text", str(response)).strip()

        return jsonify({
            "status": "success",
            "message": "✅ Query processed successfully",
            "roberta_analysis": roberta_result,
            "mentor_reply": mentor_reply
        }), 200

    except Exception as e:
        logger.error(f"❌ Error in mentor_roberta: {e}")
        logger.error(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# ================== GNN ==================
@ai_bp.route('/api/run-gnn', methods=['GET'])
def run_gnn():
    try:
        result = run_gnn_on_mongo()
        return jsonify({
            "status": "success",
            "recommendations": result,
            "message": "GNN analysis completed. Top 5 recommended projects found."
        }), 200

    except Exception as e:
        logger.error(f"Error in run_gnn: {e}")
        logger.error(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# ================== HEALTH CHECK ==================
@ai_bp.route('/api/health', methods=['GET'])
def health_check():
    """Simple health check endpoint"""
    return jsonify({
        "status": "healthy",
        "message": "✅ All AI endpoints are operational"
    }), 200