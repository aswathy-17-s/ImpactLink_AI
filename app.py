import eventlet
eventlet.monkey_patch()
import os
from dotenv import load_dotenv
load_dotenv() 

from flask import Flask, jsonify, request, render_template
from flask_cors import CORS
from src.extension import socketio, mongo, mail
from src.models.post_model import post_document
from werkzeug.utils import secure_filename

GOOGLE_API_KEY = os.getenv("GOOGLE_API_KEY")
if not GOOGLE_API_KEY:
    print("⚠️ WARNING: GOOGLE_API_KEY is not set. Mentor LLM may fail if called.")
else:
    print("✅ GOOGLE_API_KEY loaded successfully")

app = Flask(__name__)
app.secret_key = os.getenv("SECRET_KEY", "impactlink_super_secret_key")
# Allow dev frontend origins and enable credentials (cookies / Authorization header)
ALLOWED_ORIGINS = {
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:5174"
}
CORS(app, resources={r"/*": {"origins": list(ALLOWED_ORIGINS)}}, supports_credentials=True)

app.config["MONGO_URI"] = os.getenv("MONGO_URI")

if not app.config["MONGO_URI"]:
    raise RuntimeError("❌ MONGO_URI is not set in environment variables")
UPLOAD_FOLDER = "static/uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024  
app.config['MAIL_SERVER'] = os.getenv('MAIL_SERVER')
app.config['MAIL_PORT'] = int(os.getenv('MAIL_PORT', 587))
app.config['MAIL_USE_TLS'] = os.getenv('MAIL_USE_TLS', 'True').lower() in ('true', '1', 't')
app.config['MAIL_USE_SSL'] = os.getenv('MAIL_USE_SSL', 'False').lower() in ('true', '1', 't')
app.config['MAIL_USERNAME'] = os.getenv('MAIL_USERNAME')
app.config['MAIL_PASSWORD'] = os.getenv('MAIL_PASSWORD')
app.config['MAIL_DEFAULT_SENDER'] = os.getenv('MAIL_DEFAULT_SENDER', os.getenv('MAIL_USERNAME'))


mail.init_app(app)


mongo.init_app(app)
socketio.init_app(app, cors_allowed_origins=list(ALLOWED_ORIGINS))
from src.routes.main_routes import main_bp
from src.routes.api_routes import api_bp
from src.routes.ai_routes import ai_bp  
from src.routes.auth_routes import auth_bp
from src.routes.project_routes import project_bp
from src.routes.chat_routes import chat_bp
from src.routes.social_routes import social_bp
from src.routes.exchange_routes import exchange_bp
from src.routes.leaderboard_routes import leaderboard_bp
from src.routes.community_routes import community_bp
from src.routes.moderation_routes import moderation_bp
from src.routes.mentor_routes import mentor_bp

app.register_blueprint(exchange_bp)
app.register_blueprint(leaderboard_bp, url_prefix="/api/leaderboard")
app.register_blueprint(community_bp, url_prefix="/api/community")
app.register_blueprint(moderation_bp, url_prefix="/api/moderation")
app.register_blueprint(mentor_bp, url_prefix="/api/mentor")

app.register_blueprint(social_bp, url_prefix="/api/social")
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

@app.route("/")
def index():
    # During development the frontend is served by Vite (http://localhost:5173).
    # Return a simple JSON status here to avoid Jinja template errors when
    # `templates/index.html` is not present.
    return jsonify({"status": "ok", "message": "ImpactLink API running. Visit the frontend at http://localhost:5173"})

@app.route('/student_dashboard.html')
def student_dashboard_html():
    return render_template('student_dashboard.html')


@app.route('/admin_dashboard.html')
def admin_dashboard_html():
    return render_template('admin_dashboard.html')
@app.route("/feed")
def feed():
    from src.database.db import get_db
    db = get_db()
    posts = list(db.posts.find({}, {"_id": 0}))
    return render_template("feed.html", posts=posts)


@app.route("/profile")
def profile():
    return render_template("profile.html")
@app.route("/debug/clean_users")
def clean_users():
    from src.database.db import get_db
    db = get_db()
    # Deletes users that have no username field
    result = db.users.delete_many({"username": {"$exists": False}})
    return f"Deleted {result.deleted_count} broken users."

if __name__ == "__main__":
    print("✅ Starting ImpactLink AI + Chat backend...")
    socketio.run(app, debug=True, host="0.0.0.0", port=5000, use_reloader=False)