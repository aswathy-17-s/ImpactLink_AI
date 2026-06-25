from flask import Blueprint, request, jsonify, current_app, session
from flask_socketio import emit, join_room, leave_room
from src.extension import socketio, mongo
from datetime import datetime
from src.services.encryption_service import EncryptionService
from src.services.moderation_service import ModerationService

chat_bp = Blueprint("chat", __name__)
encryption_service = EncryptionService()
moderation_service = ModerationService()

# -------------------- SOCKET EVENTS --------------------

online_users = {}

def resolve_db():
    """Return a working DB connection either from flask_pymongo or the fallback get_db.
    This helps when PyMongo isn't fully initialized in some contexts (e.g., tests or CLI).
    """
    try:
        db = mongo.db
        if db:
            return db
    except Exception:
        pass
    try:
        from src.database.db import get_db as _get_db
        return _get_db()
    except Exception:
        return None

@socketio.on("connect")
def handle_connect():
    print("🟢 A user connected")

@socketio.on("disconnect")
def handle_disconnect():
    # remove user if present
    sid = request.sid
    found = None
    for u, s in list(online_users.items()):
        if s == sid:
            found = u
            del online_users[u]
    print("🔴 A user disconnected", found)
    socketio.emit('presence_update', online_users)

@socketio.on("identify")
def handle_identify(data):
    username = data.get('username')
    if username:
        online_users[username] = request.sid
        socketio.emit('presence_update', online_users)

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
    encrypted = data.get("encrypted", False)

    if not sender or not receiver or not message:
        emit("error", {"error": "Missing sender, receiver, or message"})
        return

    # Check for moderation violations
    is_vulgar, violations = moderation_service.check_content(message)
    
    if is_vulgar:
        # Report user automatically for vulgar content
        moderation_service.report_user(receiver, sender, message, "vulgar_in_message")
        emit("error", {
            "error": "Your message contains inappropriate language and has been reported.",
            "violations": violations
        })
        return

    # Encrypt message if requested
    if not encrypted:
        message, key_id = encryption_service.encrypt_message(message, sender, receiver)
        encrypted = True

    # Create chat object
    chat_data = {
        "sender": sender,
        "receiver": receiver,
        "message": message,
        "encrypted": encrypted,
        "timestamp": datetime.utcnow(),
        "read": False,
        "delivery_status": "sent"  # sent, delivered, seen
    }

    # Save to MongoDB
    db = resolve_db()
    res = db.chat_messages.insert_one(chat_data)
    chat_data['_id'] = str(res.inserted_id)
    # convert timestamp to iso string for socket transport
    if hasattr(chat_data['timestamp'], 'isoformat'):
        chat_data['timestamp'] = chat_data['timestamp'].isoformat()

    print(f"💬 Message saved: {chat_data}")

    # Emit message directly to receiver if online, and to sender for confirmation
    receiver_sid = online_users.get(receiver)
    sender_sid = online_users.get(sender)

    if receiver_sid:
        socketio.emit('receive_message', chat_data, room=receiver_sid)
        # Update delivery status
        db.chat_messages.update_one({"_id": res.inserted_id}, {"$set": {"delivery_status": "delivered"}})
    if sender_sid:
        socketio.emit('receive_message', chat_data, room=sender_sid)

# -------------------- REST API --------------------
@chat_bp.route("/messages", methods=["GET"])
def get_messages():
    sender = request.args.get("sender")
    receiver = request.args.get("receiver")

    # If the receiver is "Unknown User", don't even try the database
    if not sender or not receiver or receiver == "Unknown User":
        return jsonify([]), 200 

    from flask import current_app
    db = resolve_db()
    if db is None:
        return jsonify({"error": "Database not connected"}), 500

    try:
        # Search for messages between these two users
        messages_cursor = db.chat_messages.find({
            "$or": [
                {"sender": sender, "receiver": receiver},
                {"sender": receiver, "receiver": sender}
            ]
        }).sort("timestamp", 1)

        messages = list(messages_cursor)

        # Convert MongoDB ObjectId and Datetime to strings for JSON
        for m in messages:
            m["_id"] = str(m["_id"])
            if "timestamp" in m and m["timestamp"]:
                # Check if it's a datetime object before formatting
                if hasattr(m["timestamp"], "strftime"):
                    m["timestamp"] = m["timestamp"].strftime("%I:%M %p")
                else:
                    m["timestamp"] = str(m["timestamp"])

        return jsonify(messages), 200

    except Exception as e:
        print(f"❌ CHAT ERROR: {str(e)}")
        return jsonify({"error": "Internal Server Error"}), 500


@chat_bp.route('/contacts', methods=['GET'])
def get_contacts():
    # returns users with last message preview and unread counts
    current = request.args.get('user') or session.get('user_name')
    if not current:
        return jsonify([]), 200

    db = resolve_db()
    if db is None:
        return jsonify({"error": "Database not connected"}), 500

    users = list(db.users.find({}, {"_id": 0, "password": 0}))
    contacts = []
    for u in users:
        uname = u.get('username') or (u.get('email') and u['email'].split('@')[0])
        if not uname or uname == current:
            continue
        # last message
        last = db.chat_messages.find({"$or": [{"sender": current, "receiver": uname}, {"sender": uname, "receiver": current}] }).sort("timestamp", -1).limit(1)
        last_msg = list(last)
        preview = last_msg[0]['message'] if last_msg else ''
        preview_ts = last_msg[0]['timestamp'].isoformat() if last_msg and hasattr(last_msg[0]['timestamp'], 'isoformat') else (str(last_msg[0]['timestamp']) if last_msg else None)
        # unread count
        unread = db.chat_messages.count_documents({"sender": uname, "receiver": current, "read": False})
        contacts.append({"username": uname, "email": u.get('email'), "last_message": preview, "last_at": preview_ts, "unread": unread})

    # sort by last_at desc
    contacts.sort(key=lambda x: x['last_at'] or '', reverse=True)
    return jsonify(contacts), 200


@chat_bp.route('/messages/mark_read', methods=['POST'])
def mark_read():
    data = request.get_json()
    user = data.get('user')
    partner = data.get('partner')
    if not user or not partner:
        return jsonify({"error": "missing"}), 400
    db = resolve_db()
    if db is None:
        return jsonify({"error": "Database not connected"}), 500
    res = db.chat_messages.update_many({"sender": partner, "receiver": user, "read": False}, {"$set": {"read": True}})
    return jsonify({"updated": res.modified_count}), 200


@socketio.on('typing')
def handle_typing(data):
    sender = data.get('sender')
    receiver = data.get('receiver')
    if receiver in online_users:
        socketio.emit('typing', {'sender': sender}, room=online_users[receiver])

# ==================== NEW ENCRYPTED MESSAGING ENDPOINTS ====================

@chat_bp.route("/messages/decrypt", methods=["POST"])
def decrypt_message():
    """Decrypt a message for the client."""
    data = request.get_json()
    encrypted_text = data.get("message")
    user_id = data.get("user_id")
    other_user_id = data.get("other_user_id")
    
    decrypted = encryption_service.decrypt_message(encrypted_text, user_id, other_user_id)
    
    if not decrypted:
        return jsonify({"error": "Failed to decrypt message"}), 400
    
    return jsonify({"decrypted": decrypted}), 200

@chat_bp.route("/conversations", methods=["GET"])
def get_conversations():
    """Get list of conversations for a user (like WhatsApp/Instagram)."""
    user_id = request.args.get("user_id")
    limit = int(request.args.get("limit", 50))
    
    if not user_id:
        return jsonify({"error": "user_id required"}), 400
    
    db = resolve_db()
    
    # Get unique conversation partners
    messages = list(db.chat_messages.aggregate([
        {
            "$match": {
                "$or": [
                    {"sender": user_id},
                    {"receiver": user_id}
                ]
            }
        },
        {
            "$sort": {"timestamp": -1}
        },
        {
            "$group": {
                "_id": {
                    "$cond": [
                        {"$eq": ["$sender", user_id]},
                        "$receiver",
                        "$sender"
                    ]
                },
                "last_message": {"$first": "$message"},
                "last_timestamp": {"$first": "$timestamp"},
                "message_id": {"$first": "$_id"},
                "is_encrypted": {"$first": "$encrypted"}
            }
        },
        {
            "$sort": {"last_timestamp": -1}
        },
        {
            "$limit": limit
        }
    ]))
    
    conversations = []
    for msg in messages:
        partner_id = msg["_id"]
        user = db.users.find_one({"_id": partner_id}, {"username": 1, "avatar": 1})
        
        # Get unread count
        unread_count = db.chat_messages.count_documents({
            "sender": partner_id,
            "receiver": user_id,
            "read": False
        })
        
        conv = {
            "partner_id": partner_id,
            "partner_name": user.get("username") if user else "Unknown",
            "partner_avatar": user.get("avatar") if user else None,
            "last_message": msg["last_message"],
            "last_timestamp": msg["last_timestamp"].isoformat() if hasattr(msg["last_timestamp"], 'isoformat') else str(msg["last_timestamp"]),
            "unread_count": unread_count,
            "encrypted": msg.get("is_encrypted", False)
        }
        conversations.append(conv)
    
    return jsonify(conversations), 200

@chat_bp.route("/messages/encrypted", methods=["GET"])
def get_encrypted_messages():
    """Get encrypted messages between two users."""
    sender = request.args.get("sender")
    receiver = request.args.get("receiver")
    limit = int(request.args.get("limit", 50))
    
    if not sender or not receiver:
        return jsonify({"error": "sender and receiver required"}), 400
    
    db = resolve_db()
    
    messages = list(db.chat_messages.find({
        "$or": [
            {"sender": sender, "receiver": receiver},
            {"sender": receiver, "receiver": sender}
        ]
    }).sort("timestamp", -1).limit(limit))
    
    for m in messages:
        m["_id"] = str(m["_id"])
        if hasattr(m["timestamp"], 'isoformat'):
            m["timestamp"] = m["timestamp"].isoformat()
    
    return jsonify(messages[::-1]), 200  # Reverse to show chronologically

@chat_bp.route("/messages/<message_id>/mark-seen", methods=["PUT"])
def mark_message_seen(message_id):
    """Mark a message as seen."""
    from bson import ObjectId
    db = resolve_db()
    
    db.chat_messages.update_one(
        {"_id": ObjectId(message_id)},
        {"$set": {"delivery_status": "seen", "read": True}}
    )
    
    return jsonify({"message": "Marked as seen"}), 200

@socketio.on('message_seen')
def handle_message_seen(data):
    """Handle message seen notification."""
    sender = data.get('sender')
    message_id = data.get('message_id')
    
    sender_sid = online_users.get(sender)
    if sender_sid:
        socketio.emit('message_seen', {"message_id": message_id}, room=sender_sid)

@socketio.on('is_typing')
def handle_is_typing(data):
    """Handle typing indicator."""
    sender = data.get('sender')
    receiver = data.get('receiver')
    is_typing = data.get('is_typing', True)
    
    receiver_sid = online_users.get(receiver)
    if receiver_sid:
        socketio.emit('user_typing', {
            "sender": sender,
            "is_typing": is_typing
        }, room=receiver_sid)
