# app.py
import eventlet
eventlet.monkey_patch() 

import os
from dotenv import load_dotenv
load_dotenv()  # 🔹 MUST be before any imports that use env vars
 

from flask import Flask, jsonify
from flask_cors import CORS
from src.extension import socketio, mongo, mail

# -------------------- CHECK GOOGLE API --------------------
GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
if not GOOGLE_API_KEY:
    print("⚠️ WARNING: GOOGLE_API_KEY is not set. Mentor LLM may fail if called.")
else:
    print("✅ GOOGLE_API_KEY loaded successfully")

# -------------------- FLASK SETUP --------------------
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}}, supports_credentials=True)
app.config["MONGO_URI"] = (
    "mongodb+srv://impactlink_admin:IMPACTLINKAIADMIN17@impactlinkcluster.92wt6av.mongodb.net/"
    "?retryWrites=true&w=majority&tls=true&tlsAllowInvalidCertificates=true"
)

# -------------------- FLASK-MAIL CONFIG --------------------
# Load SMTP settings from .env
app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER')
app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))
app.config['MAIL_USE_TLS'] = os.getenv('MAIL_USE_TLS', 'True').lower() in ('true', '1', 't')
app.config['MAIL_USE_SSL'] = os.getenv('MAIL_USE_SSL', 'False').lower() in ('true', '1', 't')
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_DEFAULT_SENDER', os.getenv('MAIL_USERNAME'))


mail.init_app(app)


mongo.init_app(app)
socketio.init_app(app, cors_allowed_origins="*")# Initialize mail object here

# -------------------- BLUEPRINTS --------------------
from src.routes.main_routes import main_bp
from src.routes.api_routes import api_bp
from src.routes.ai_routes import ai_bp  # make sure ai_routes only accesses env inside functions
from src.routes.auth_routes import auth_bp
from src.routes.project_routes import project_bp
from src.routes.chat_routes import chat_bp

app.register_blueprint(main_bp)
app.register_blueprint(api_bp)
app.register_blueprint(ai_bp)
app.register_blueprint(auth_bp, url_prefix="/api/auth")
app.register_blueprint(project_bp, url_prefix="/project")
app.register_blueprint(chat_bp, url_prefix="/chat")

@app.route("/debug/users")
def debug_users():
    from src.database.db import get_db
    db = get_db()

    users = list(db.users.find({}, {"_id": 0}))
    return {"users": users}

# --- Corrected Routes in app.py ---
from flask import render_template

@app.route("/")
def landing_page(): # Use landing page as the root route
    return render_template("landing.html")

@app.route("/login")
def login_page():
    return render_template("login.html")

@app.route("/register")
def register_page():
    return render_template("register.html")

@app.route("/dashboard")
def dashboard_page():
    return render_template("dashboard.html")
# ---------------------------------

if __name__ == "__main__":
    print("✅ Starting ImpactLink AI + Chat backend...")
    socketio.run(app, debug=True, host="0.0.0.0", port=5000, use_reloader=False)
