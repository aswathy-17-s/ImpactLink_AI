from flask import Blueprint, request, jsonify, url_for, current_app
from werkzeug.security import generate_password_hash, check_password_hash
from flask_mail import Message
from itsdangerous import URLSafeTimedSerializer
import jwt
import datetime
from src.database.db import get_db
from src.extension import mail
from flask_cors import cross_origin
import random
import functools

auth_bp = Blueprint('auth_bp', __name__)

SECRET_KEY = "impactlink_secret_key"
MAIL_SECRET = "impactlink_mail_secret"
serializer = URLSafeTimedSerializer(MAIL_SECRET)

# --- UTILITY: Generate 6-digit OTP ---
def generate_otp():
    """Generates a random 6-digit number."""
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

# ------------------ REGISTER ------------------
@auth_bp.route('/api/register', methods=['POST'])
@cross_origin()
def register_user():
    db = get_db()
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    password = data.get('password')
    role = data.get('role', 'Student') 
    
    if role not in ['Student', 'EcoMentor', 'Admin']:
        return jsonify({'error': 'Invalid role specified'}), 400

    # Check for existing *verified* user
    if db.users.find_one({'email': email, 'verified': True}):
        return jsonify({'error': 'User already exists'}), 400

    hashed_pw = generate_password_hash(password)
    
    otp_code = generate_otp()
    otp_expiry = datetime.datetime.utcnow() + datetime.timedelta(minutes=15)

    # Insert or update the user record
    db.users.update_one(
        {'email': email},
        {'$set': {
            'name': name,
            'email': email,
            'password': hashed_pw,
            'role': role,
            'verified': False,
            'otp_code': otp_code,             
            'otp_expiry': otp_expiry          
        }},
        upsert=True
    )

    # --- Send Verification Code (OTP) Email ---
    msg_verify = Message(
        subject="ImpactLink AI - Your Verification Code",
        sender=current_app.config['MAIL_DEFAULT_SENDER'],
        recipients=[email]
    )
    msg_verify.body = (
        f"Hi {name},\n\n"
        f"Thank you for registering! Your role is: **{role}**. "
        f"Please use the following 6-digit code on the verification page to activate your account:\n\n"
        f"Verification Code: {otp_code}\n\n"
        f"This code expires in 15 minutes.\n\n"
        f"Best,\nEcoMentor Team 🌿"
    )
    # ⚠️ Check: If this line fails, your mail configuration is wrong.
    mail.send(msg_verify)
    
    return jsonify({
        'message': '✅ Registered! Check your email for the 6-digit verification code.',
        'email': email 
    }), 201


# ------------------ VERIFY ACCOUNT WITH OTP ------------------
@auth_bp.route('/api/verify_otp', methods=['POST'])
@cross_origin()
def verify_otp():
    db = get_db()
    data = request.get_json()
    email = data.get('email')
    otp_code = data.get('otp_code')

    user = db.users.find_one({'email': email})

    if not user:
        return jsonify({'error': 'User not found'}), 404
    
    if user.get('verified'):
        return jsonify({'message': 'Account already verified'}), 200

    if 'otp_expiry' not in user or user['otp_expiry'] < datetime.datetime.utcnow():
        db.users.update_one({'email': email}, {'$unset': {'otp_code': "", 'otp_expiry': ""}})
        return jsonify({'error': 'Verification code has expired. Please re-register or use resend option.'}), 400

    if user.get('otp_code') == otp_code:
        db.users.update_one(
            {'email': email}, 
            {'$set': {'verified': True}, '$unset': {'otp_code': "", 'otp_expiry': ""}}
        )
        return jsonify({'message': '✅ Email verified successfully! You can now log in.'}), 200
    else:
        return jsonify({'error': 'Invalid verification code'}), 400


# ------------------ LOGIN ------------------
@auth_bp.route('/api/login', methods=['POST'])
@cross_origin()
def login_user():
    db = get_db()
    data = request.get_json()
    email = data.get('email')
    password = data.get('password')

    user = db.users.find_one({'email': email})
    if not user or not check_password_hash(user['password'], password):
        return jsonify({'error': 'Invalid credentials'}), 401

    if not user.get('verified'):
        return jsonify({'error': 'Please verify your email before logging in'}), 403

    token = jwt.encode(
        {
            'email': email,
            'role': user.get('role', 'Student'),
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=2)
        },
        SECRET_KEY,
        algorithm='HS256'
    )

    return jsonify({
        'message': f'✅ Login successful. Welcome back, {user["name"]}!',
        'token': token,
        'role': user.get('role', 'Student') 
    })


# ------------------ RESEND VERIFICATION ------------------
@auth_bp.route('/api/resend_verification', methods=['POST'])
@cross_origin()
def resend_verification():
    db = get_db()
    data = request.get_json()
    email = data.get('email')

    if not email:
        return jsonify({'error': 'Email is required'}), 400

    user = db.users.find_one({'email': email})
    
    if not user:
        return jsonify({'error': 'User not found. Check the email or register.'}), 404
    
    if user.get('verified'):
        return jsonify({'message': 'User is already verified. Please log in.'}), 200

    # Generate new OTP and update user record
    otp_code = generate_otp()
    otp_expiry = datetime.datetime.utcnow() + datetime.timedelta(minutes=15)

    db.users.update_one(
        {'email': email},
        {'$set': {'otp_code': otp_code, 'otp_expiry': otp_expiry}}
    )

    # Send new verification email
    msg_verify = Message(
        subject="ImpactLink AI - New Verification Code",
        sender=current_app.config['MAIL_DEFAULT_SENDER'],
        recipients=[email]
    )
    msg_verify.body = (
        f"Hi {user.get('name', 'User')},\n\n"
        f"You requested a new verification code. Please use this 6-digit code:\n\n"
        f"Verification Code: {otp_code}\n\n"
        f"This code expires in 15 minutes.\n\n"
        f"Best,\n"
        f"EcoMentor Team 🌿"
    )
    mail.send(msg_verify)
    
    return jsonify({'message': '✅ A new verification code has been sent. Check your inbox.'}), 200


# ------------------ PROTECTED ROUTES (DASHBOARD EXAMPLES) ------------------
@auth_bp.route('/api/dashboard_access', methods=['GET'])
@role_required(allowed_roles=['Student', 'EcoMentor', 'Admin'])
def check_dashboard_access():
    return jsonify({'message': 'Access granted', 'data': 'Dashboard content placeholder'}), 200
    
@auth_bp.route('/api/admin_data', methods=['GET'])
@role_required(allowed_roles=['Admin'])
def get_admin_data():
    return jsonify({'message': 'Admin access granted', 'admin_stats': 'Total Users: 500, Pending Verifications: 10'}), 200