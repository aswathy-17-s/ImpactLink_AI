#auth_routes.py
from flask import Blueprint, request, jsonify, current_app
from werkzeug.security import generate_password_hash, check_password_hash
from flask_mail import Message
import jwt, datetime, random, functools
from src.database.db import get_db
from src.extension import mail
from flask_cors import cross_origin
import random
import functools

auth_bp = Blueprint('auth_bp', __name__)

SECRET_KEY = "impactlink_secret_key"

def generate_otp():
    return str(random.randint(100000, 999999))

# --- UTILITY: JWT ROLE CHECK DECORATOR ---
def role_required(allowed_roles):
    def decorator(f):
        @functools.wraps(f)
        def decorated_function(*args, **kwargs):
            token = None
            if 'Authorization' in request.headers:
                token = request.headers['Authorization'].split(" ")[1]

            if not token:
                return jsonify({'message': 'Token is missing!'}), 401

            try:
                # IMPORTANT: Update SECRET_KEY to your actual JWT key if different
                data = jwt.decode(token, SECRET_KEY, algorithms=["HS256"]) 
                current_user_role = data.get('role')
            except jwt.ExpiredSignatureError:
                return jsonify({'message': 'Token has expired.'}), 401
            except Exception:
                return jsonify({'message': 'Token is invalid.'}), 401
            
            if current_user_role not in allowed_roles:
                return jsonify({'message': f'Access Forbidden: Role {current_user_role} not allowed'}), 403

            return f(*args, **kwargs)
        return decorated_function
    return decorator

# ---------------- REGISTER ----------------
@auth_bp.route('/register', methods=['POST'])
@cross_origin(supports_credentials=True)
def register():
    db = get_db()
    data = request.json

    if db.users.find_one({'email': data['email'], 'verified': True}):
        return jsonify({'error': 'User already exists'}), 400

    otp = generate_otp()
    expiry = datetime.datetime.utcnow() + datetime.timedelta(minutes=15)

    db.users.update_one(
        {'email': data['email']},
        {'$set': {
            'name': data['name'],
            'email': data['email'],
            'password': generate_password_hash(data['password']),
            'role':data['role'].capitalize(),
            'verified': False,
            'otp_code': otp,
            'otp_expiry': expiry
        }},
        upsert=True
    )

    msg = Message(
        "ImpactLink OTP Verification",
        sender=current_app.config['MAIL_DEFAULT_SENDER'],
        recipients=[data['email']]
    )
    msg.body = f"Your OTP is {otp}"
    mail.send(msg)

    return jsonify({'message': 'OTP sent'}), 201


# ---------------- VERIFY OTP ----------------
@auth_bp.route('/verify_otp', methods=['POST'])
@cross_origin(supports_credentials=True)
def verify_otp():
    db = get_db()
    data = request.json
    user = db.users.find_one({'email': data['email']})

    if not user:
        return jsonify({'error': 'User not found'}), 404

    if user['otp_code'] != data['otp_code']:
        return jsonify({'error': 'Invalid OTP'}), 400

    if user['otp_expiry'] < datetime.datetime.utcnow():
        return jsonify({'error': 'OTP expired'}), 400

    db.users.update_one(
        {'email': data['email']},
        {'$set': {'verified': True}, '$unset': {'otp_code': "", 'otp_expiry': ""}}
    )

    return jsonify({'message': 'Verified successfully'})


# ---------------- LOGIN ----------------
@auth_bp.route('/login', methods=['POST'])
@cross_origin(supports_credentials=True)
def login():
    db = get_db()
    data = request.json
    user = db.users.find_one({'email': data['email']})

    if not user or not check_password_hash(user['password'], data['password']):
        return jsonify({'error': 'Invalid credentials'}), 401

    if not user['verified']:
        return jsonify({'error': 'Verify email first'}), 403

    token = jwt.encode({
        'email': user['email'],
        'role': user['role'],
        'user_id': str(user['_id']),
        'name': user.get('name'),
        'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=2)
    }, SECRET_KEY, algorithm='HS256')

    return jsonify({
        'token': token,
        'role': user['role'],
        'user_id': str(user['_id']),
        'name': user.get('name')
    })
# ---------------- PROTECTED ROUTES ----------------

@auth_bp.route('/admin-only', methods=['GET'])
@role_required(['Admin'])
def admin_only():
    return jsonify({'message': 'Welcome Admin'})


@auth_bp.route('/student-only', methods=['GET'])
@role_required(['Student'])
def student_only():
    return jsonify({'message': 'Welcome Student'})
# --- FORGOT PASSWORD ---
@auth_bp.route('/forgot-password', methods=['POST'])
def forgot_password():
    db = get_db()
    data = request.json
    email = data.get('email')
    user = db.users.find_one({'email': email})

    if user:
        otp = generate_otp()
        expiry = datetime.datetime.utcnow() + datetime.timedelta(minutes=10)
        db.users.update_one({'email': email}, {'$set': {'otp_code': otp, 'otp_expiry': expiry}})
        
        # Send email with OTP
        msg = Message("Password Reset Code", sender="noreply@impactlink.ai", recipients=[email])
        msg.body = f"Your password reset code is: {otp}"
        mail.send(msg)

    return jsonify({'message': 'If the email exists, a code has been sent.'}), 200

# --- RESET PASSWORD ---
@auth_bp.route('/reset-password', methods=['POST'])
@cross_origin(origin='localhost', headers=['Content-Type', 'Authorization']) 
def reset_password():
    db = get_db()
    data = request.json
    user = db.users.find_one({'email': data['email'], 'otp_code': data['otp']})

    if not user or user['otp_expiry'] < datetime.datetime.utcnow():
        return jsonify({'error': 'Invalid or expired code'}), 400

    new_hashed_password = generate_password_hash(data['new_password'])
    db.users.update_one(
        {'email': data['email']},
        {'$set': {'password': new_hashed_password}, '$unset': {'otp_code': "", 'otp_expiry': ""}}
    )
    return jsonify({'message': 'Password updated successfully'}), 200
# auth_routes.py

# This handles Registration OTP
@auth_bp.route('/verify_otp', methods=['POST'])
@cross_origin()
def verify_registration_otp():
    # ... your existing logic for registration ...
    return jsonify({'message': 'Verified successfully'})

# This handles Password Reset OTP (This is likely what was missing/mismatched)
@auth_bp.route('/verify-otp-reset', methods=['POST'])
@cross_origin()
def verify_reset_otp():
    db = get_db()
    data = request.json
    # Logic to check OTP without marking user as "verified: True" yet
    user = db.users.find_one({'email': data['email'], 'otp_code': data['otp_code']})
    
    if not user or user.get('otp_expiry') < datetime.datetime.utcnow():
        return jsonify({'error': 'Invalid or expired code'}), 400
        
    return jsonify({'message': 'OTP verified, proceed to reset'}), 200
@auth_bp.route('/logout', methods=['POST'])
@cross_origin()
def logout():
    return jsonify({'message': 'Logged out'}), 200
