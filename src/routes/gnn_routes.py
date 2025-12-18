from flask import Blueprint, jsonify
from src.ai_models.gnn_model import run_gnn_on_mongo

gnn_bp = Blueprint('gnn_bp', __name__)

@gnn_bp.route('/api/gnn-run', methods=['GET'])
def run_gnn():
    result = run_gnn_on_mongo()

    if "error" in result:
        return jsonify(result), 400

    return jsonify({
        "message": "✅ GNN successfully analyzed MongoDB data!",
        "connections_found": result["connections"],
        "node_predictions": result["results"]
    })
