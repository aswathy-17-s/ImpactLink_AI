from flask import Blueprint, request, jsonify
from src.database.db import get_db
from src.models.user_model import user_document
from src.models.project_model import project_document
from src.models.donation_model import donation_document
from bson import ObjectId

api_bp = Blueprint("api_bp", __name__)
db = get_db()

# ---------------- USERS ---------------- #
@api_bp.route("/api/users", methods=["POST"])
def create_user():
    data = request.get_json()
    user = user_document(data["username"], data["email"], data.get("role", "student"), data.get("interests", []))
    db.users.insert_one(user)
    return jsonify({"message": "User created successfully!", "user": user}), 201


@api_bp.route("/api/users", methods=["GET"])
def get_users():
    users = list(db.users.find({}, {"_id": 0}))
    return jsonify(users), 200


# ---------------- PROJECTS ---------------- #
@api_bp.route("/api/projects", methods=["POST"])
def create_project():
    data = request.get_json()
    project = project_document(data["title"], data["description"], data["creator_id"], data.get("tags", []))
    db.projects.insert_one(project)
    return jsonify({"message": "Project created successfully!", "project": project}), 201


@api_bp.route("/api/projects", methods=["GET"])
def get_projects():
    projects = list(db.projects.find({}, {"_id": 0}))
    return jsonify(projects), 200


# ---------------- DONATIONS ---------------- #
@api_bp.route("/api/donations", methods=["POST"])
def add_donation():
    data = request.get_json()
    donation = donation_document(data["user_id"], data["project_id"], data["amount"])
    db.donations.insert_one(donation)
    return jsonify({"message": "Donation recorded!", "donation": donation}), 201


@api_bp.route("/api/donations", methods=["GET"])
def get_donations():
    donations = list(db.donations.find({}, {"_id": 0}))
    return jsonify(donations), 200
