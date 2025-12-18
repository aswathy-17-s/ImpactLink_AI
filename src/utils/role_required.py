from functools import wraps
from flask import request, jsonify
import jwt

SECRET_KEY = "impactlink_secret_key"

def role_required(allowed_roles):
    def decorator(f):
        @wraps(f)
        def wrapper(*args, **kwargs):
            token = None

            # Get token from Authorization header
            if 'Authorization' in request.headers:
                token = request.headers['Authorization'].split(" ")[1]

            if not token:
                return jsonify({'error': 'Token is missing!'}), 401

            try:
                decoded = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
                user_role = decoded.get('role', 'Student')

                if user_role not in allowed_roles:
                    return jsonify({'error': f'Access denied for role: {user_role}'}), 403

            except jwt.ExpiredSignatureError:
                return jsonify({'error': 'Token expired'}), 401
            except jwt.InvalidTokenError:
                return jsonify({'error': 'Invalid token'}), 401

            return f(*args, **kwargs)
        return wrapper
    return decorator
