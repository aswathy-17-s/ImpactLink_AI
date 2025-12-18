from flask_mail import Mail
from flask_socketio import SocketIO
from flask_pymongo import PyMongo

socketio = SocketIO()
mongo = PyMongo()
mail = Mail()   # <-- ADD THIS
