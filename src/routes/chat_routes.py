from flask import Blueprint, request, jsonify
from flask_socketio import emit, join_room, leave_room
from src.extension import socketio, mongo
from datetime import datetime

chat_bp = Blueprint("chat", __name__)

# -------------------- SOCKET EVENTS --------------------

@socketio.on("connect")
def handle_connect():
    print("🟢 A user connected")

@socketio.on("disconnect")
def handle_disconnect():
    print("🔴 A user disconnected")

@socketio.on("join_room")
def handle_join(data):
    room = data.get("room")
    join_room(room)
    print(f"🏠 User joined room: {room}")
    emit("status", {"msg": f"Joined room {room}"}, room=room)

@socketio.on("leave_room")
def handle_leave(data):
    room = data.get("room")
    leave_room(room)
    print(f"🚪 User left room: {room}")
    emit("status", {"msg": f"Left room {room}"}, room=room)

@socketio.on("send_message")
def handle_message(data):
    sender = data.get("sender")
    receiver = data.get("receiver")
    message = data.get("message")

    if not sender or not receiver or not message:
        emit("error", {"error": "Missing sender, receiver, or message"})
        return

    # Create chat object
    chat_data = {
        "sender": sender,
        "receiver": receiver,
        "message": message,
        "timestamp": datetime.utcnow()
    }

    # Save to MongoDB
    mongo.db.chat_messages.insert_one(chat_data)
    print(f"💬 Message saved: {chat_data}")

    # Emit message to both users (real-time)
    emit("receive_message", chat_data, broadcast=True)

# -------------------- REST API --------------------

@chat_bp.route("/messages", methods=["GET"])
def get_messages():
    sender = request.args.get("sender")
    receiver = request.args.get("receiver")

    if not sender or not receiver:
        return jsonify({"error": "Sender and receiver required"}), 400

    # Retrieve chat history
    messages = list(mongo.db.chat_messages.find(
        {"$or": [
            {"sender": sender, "receiver": receiver},
            {"sender": receiver, "receiver": sender}
        ]}
    ).sort("timestamp", 1))

    # Convert ObjectIds and timestamps
    for msg in messages:
        msg["_id"] = str(msg["_id"])
        msg["timestamp"] = msg["timestamp"].isoformat()

    return jsonify(messages)
