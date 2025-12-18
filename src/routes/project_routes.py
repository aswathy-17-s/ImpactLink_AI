from flask import Blueprint, jsonify
from src.utils.role_required import role_required

project_bp = Blueprint("project_bp", __name__)

@project_bp.route("/create", methods=["POST"])
@role_required(["Student", "Mentor"])
def create_project():
    return jsonify({"message": "Project created successfully!"})


@project_bp.route("/approve", methods=["POST"])
@role_required(["Mentor", "Organization"])
def approve_project():
    return jsonify({"message": "Project approved successfully!"})
