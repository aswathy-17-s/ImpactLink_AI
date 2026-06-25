from flask_mail import Mail
from flask_socketio import SocketIO
from flask_pymongo import PyMongo

# Use an async mode that supports websocket transport for Flask-SocketIO.
# Eventlet is imported in app.py and monkey-patched there, so eventlet mode is the best match.
socketio = SocketIO(async_mode="eventlet")
mongo = PyMongo()
mail = Mail()
