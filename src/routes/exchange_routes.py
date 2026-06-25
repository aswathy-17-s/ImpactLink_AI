# src/routes/exchange_routes.py
from flask import Blueprint, request, jsonify
from src.database.db import get_db
from bson import ObjectId

exchange_bp = Blueprint("exchange_bp", __name__)

@exchange_bp.route("/api/exchanges", methods=["GET"])
def get_exchanges():
    db = get_db()
    # Get filters from frontend
    category = request.args.get('category', 'All')
    transaction_type = request.args.get('type', 'All')
    
    query = {}
    if category != 'All':
        query['category'] = category
    if transaction_type != 'All':
        query['type'] = transaction_type

    # Fetch from MongoDB
    items = list(db.exchanges.find(query).sort("created_at", -1))
    
    for item in items:
        item["_id"] = str(item["_id"])
        # Ensure default values so the UI doesn't break
        item.setdefault("price", 0)
        item.setdefault("seller", "Unknown")
        item.setdefault("image", "default_exchange.jpg")

    return jsonify(items), 200