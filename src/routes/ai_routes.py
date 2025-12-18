# src/routes/ai_routes.py
from flask import Blueprint, request, jsonify
import numpy as np
import traceback
import os
# The following import is REMOVED from the top level to prevent immediate model loading/network I/O
# from src.ai_models.gtr_model import semantic_similarity 
from src.ai_models.xgboost_model import predict_xgb
from src.ai_models.roberta_model import predict_roberta
from src.ai_models.gnn_model import run_gnn_on_mongo
import google.generativeai as genai

# Create blueprint
ai_bp = Blueprint('ai_bp', __name__)

# -------------------- SEMANTIC SEARCH --------------------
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

        best_doc, best_score = semantic_similarity(query, documents)
        # Ensure score is serialized correctly if it's a numpy float
        return jsonify({"best_match": best_doc, "similarity_score": float(best_score)}), 200

    except Exception as e:
        print("❌ Error in semantic_search:", e)
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# -------------------- PREDICT XGB --------------------
@ai_bp.route('/api/predict-xgb', methods=['POST'])
def predict_xgboost_api():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "Missing JSON body"}), 400

        features = data.get('features')
        if not features or not isinstance(features, list) or len(features) != 4:
            return jsonify({"error": "Features array must contain exactly 4 values (user_engagement, project_difficulty, mentor_rating, previous_success)"}), 400

        # Run prediction
        prediction = predict_xgb(features)

        return jsonify({
            "status": "success",
            "prediction": int(prediction[0]), # Convert numpy int to standard Python int
            "message": "Prediction for project success rate generated."
        }), 200

    except Exception as e:
        print("❌ Error in predict_xgboost_api:", e)
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# -------------------- MENTOR + ROBERTA --------------------
@ai_bp.route('/api/mentor-roberta', methods=['POST'])
def mentor_roberta():
    try:
        data = request.get_json()
        query = data.get("query")

        if not query:
            return jsonify({"error": "Query is required"}), 400

        roberta_result = predict_roberta(query)
        if roberta_result.get("class") == 0:
            return jsonify({
                "status": "blocked",
                "message": "⚠️ Query flagged as toxic. Mentor will not respond.",
                "roberta_result": roberta_result
            }), 403

        api_key = os.getenv("GOOGLE_API_KEY")
        if not api_key:
            # We don't want to crash the whole server if the key is missing here
            print("⚠️ GOOGLE_API_KEY not set for mentor_roberta call.")
            return jsonify({"error": "Mentor service is unavailable due to missing API key."}), 500
            
        genai.configure(api_key=api_key)

        model = genai.GenerativeModel("gemini-2.5-flash")
        gemini_input = f"RoBERTa analysis: {roberta_result}\\nUser query: {query}"
        response = model.generate_content(gemini_input)
        mentor_reply = getattr(response, "text", str(response)).strip()

        return jsonify({
            "status": "success",
            "roberta_result": roberta_result,
            "mentor_reply": mentor_reply
        }), 200

    except Exception as e:
        print("❌ Error in mentor_roberta:", e)
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500


# -------------------- GNN --------------------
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
        print("❌ Error in run_gnn:", e)
        print(traceback.format_exc())
        return jsonify({"error": str(e)}), 500