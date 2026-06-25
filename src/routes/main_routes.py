from flask import Blueprint, render_template, jsonify
from src.database.db import get_db

main_bp = Blueprint('main_bp', __name__)

@main_bp.route("/test-db", methods=["GET"])
def test_db():
    db = get_db()
    collections = db.list_collection_names()
    return jsonify({
        "message": "Connected successfully!",
        "collections": collections
    })

@main_bp.route("/health", methods=["GET"])
def index():
    return jsonify({"status": "ok", "message": "ImpactLink backend is running"}), 200


