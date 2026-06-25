# ImpactLink - Community Impact & Eco-Points Platform

A full-stack web application that connects students, mentors, and environmental enthusiasts to collaborate on community projects, earn eco-points, and access AI-powered mentorship. Built with Flask, React/TypeScript, MongoDB, and advanced AI/ML models.

## 🌍 Overview

ImpactLink is a comprehensive platform designed to:
- **Foster Community Engagement**: Connect users around shared environmental and social impact goals
- **AI-Powered Learning**: Provide personalized mentorship through Google Generative AI integration
- **Gamification**: Reward users with eco-points for participation and contributions
- **Real-time Collaboration**: Enable live messaging and updates through WebSocket integration
- **Impact Tracking**: Monitor and visualize community projects and contributions

## 🛠️ Tech Stack

### Backend
- **Framework**: Flask with Flask-CORS and Flask-SocketIO
- **Database**: MongoDB
- **Real-time Communication**: Socket.io with Eventlet
- **AI/ML Models**:
  - Google Generative AI (LLM for mentorship)
  - RoBERTa (NLP for text analysis)
  - XGBoost (Predictive modeling)
  - Graph Neural Networks (GNN for relationship mapping)
- **Authentication**: JWT-based (Cryptography)
- **Email**: Flask-Mail for notifications
- **Content Moderation**: Better-Profanity for text filtering

### Frontend
- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **HTTP Client**: Axios
- **Routing**: React Router DOM v7
- **Real-time Client**: Socket.io-client
- **UI Components**: Lucide React icons

### Development
- **Package Management**: npm
- **Linting**: ESLint
- **Server**: Gunicorn (production)

## 📁 Project Structure

```
SEED/
├── app.py                      # Main Flask application
├── requirements.txt            # Python dependencies
├── package.json               # Node.js dependencies
├── vite.config.ts             # Vite configuration
├── .gitignore                 # Git ignore rules
│
├── src/                       # Main source directory
│   ├── __init__.py
│   ├── extension.py           # Flask extensions setup
│   ├── App.tsx               # React main component
│   ├── main.tsx              # React entry point
│   │
│   ├── ai_models/            # ML/AI model implementations
│   │   ├── mentor_llm.py     # Google Generative AI mentor
│   │   ├── roberta_model.py  # RoBERTa text analysis
│   │   ├── xgboost_model.py  # XGBoost predictions
│   │   ├── gnn_model.py      # Graph Neural Networks
│   │   ├── eco_knowledge.json
│   │   └── fine_tuned_model/
│   │
│   ├── models/               # Database models
│   │   ├── user_model.py     # User schema
│   │   ├── project_model.py  # Project schema
│   │   ├── community_model.py
│   │   ├── post_model.py
│   │   ├── events_model.py
│   │   ├── mentor_model.py
│   │   ├── eco_points_model.py
│   │   └── toxicity_model.py
│   │
│   ├── routes/               # API endpoints
│   │   ├── api_routes.py     # Main API routes
│   │   ├── auth_routes.py    # Authentication
│   │   ├── ai_routes.py      # AI/LLM endpoints
│   │   ├── mentor_routes.py  # Mentorship features
│   │   ├── project_routes.py # Project management
│   │   ├── community_routes.py
│   │   ├── feed_routes.py
│   │   ├── leaderboard_routes.py
│   │   ├── chat_routes.py
│   │   ├── exchange_routes.py
│   │   └── moderation_routes.py
│   │
│   ├── services/             # Business logic
│   │   └── (helper services)
│   │
│   ├── database/             # Database utilities
│   │   ├── db.py            # Connection setup
│   │   ├── seed_data.py      # Initial data
│   │   └── setup_collections.py
│   │
│   ├── components/           # React components
│   │   ├── admin/
│   │   ├── auth/
│   │   ├── student/
│   │   ├── ui/
│   │   ├── pages/
│   │   ├── Navigation.tsx
│   │   ├── Footer.tsx
│   │   └── ...
│   │
│   ├── contexts/             # React contexts
│   │   └── ThemeContext.tsx
│   │
│   ├── data/                 # Sample/static data
│   │   └── sampleData.ts
│   │
│   ├── styles/               # CSS modules
│   ├── utils/                # Utility functions
│   └── guidelines/
│       └── Guidelines.md
│
├── static/                   # Static assets
│   ├── images/
│   └── uploads/              # User uploads
│
├── ImpactLink/               # Alternative frontend instances
├── impactlink-ai-frontend/   # AI-focused frontend
└── myApp/                    # Mobile app (Expo)
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 16+
- MongoDB 4.0+
- Git

### Installation

1. **Clone the Repository**
```bash
git clone <repository-url>
cd SEED
```

2. **Set Up Python Environment**
```bash
python -m venv venv
# On Windows:
venv\Scripts\activate
# On macOS/Linux:
source venv/bin/activate
```

3. **Install Python Dependencies**
```bash
pip install -r requirements.txt
```

4. **Install Node Dependencies**
```bash
npm install
```

5. **Configure Environment Variables**
Create a `.env` file in the root directory:
```env
# Flask
FLASK_ENV=development
SECRET_KEY=your_secret_key_here

# MongoDB
MONGO_URI=mongodb://localhost:27017/impactlink

# Google API (for AI Mentor)
GOOGLE_API_KEY=your_google_api_key

# Email Configuration
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
MAIL_DEFAULT_SENDER=your_email@gmail.com
```

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Start the Flask Backend**
```bash
# Make sure virtual environment is activated
python app.py
```
The backend will run on `http://localhost:5000`

**Terminal 2 - Start the React Frontend**
```bash
npm run dev
```
The frontend will run on `http://localhost:5173`

### Production Mode

```bash
# Build the frontend
npm run build

# Run with Gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

## 📚 Key Features

### 1. **User Management**
- User registration and authentication
- Profile management
- User roles (Student, Mentor, Admin)

### 2. **AI-Powered Mentorship**
- Real-time LLM-based mentor assistance (Google Generative AI)
- Personalized guidance and learning paths
- Context-aware responses

### 3. **Community Projects**
- Create and manage community projects
- Track project progress
- Collaborative features

### 4. **Gamification (Eco-Points)**
- Earn points for contributions
- Leaderboard rankings
- Achievement badges

### 5. **Real-time Communication**
- Live chat with Socket.io
- Event notifications
- Activity feed

### 6. **Content Moderation**
- Automatic profanity filtering
- Toxicity detection (using custom model)
- Community guidelines enforcement

### 7. **Analytics & Leaderboards**
- User contribution tracking
- Global leaderboards
- Impact metrics visualization

## 📊 API Documentation

### Main Routes
- `GET /api/` - Health check
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/projects` - List projects
- `POST /api/projects` - Create project
- `GET /api/mentor` - Get AI mentor responses
- `GET /api/leaderboard` - Get leaderboard data

For detailed API documentation, refer to the individual route files in `src/routes/`

## 🧪 Testing

Run the test suite:
```bash
python -m pytest test_algorithms.py
```

## 🔐 Security Considerations

- Use environment variables for sensitive data
- Validate and sanitize all user inputs
- Enable HTTPS in production
- Use secure MongoDB connection strings
- Implement rate limiting for API endpoints
- Keep dependencies updated

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make your changes and commit: `git commit -m 'Add feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Open a Pull Request

## 📝 Development Notes

- Frontend uses TypeScript for type safety
- Backend follows Flask best practices
- Database schemas defined in `src/models/`
- AI models are modular and can be swapped
- Real-time features use Socket.io events

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `mongod`
- Check `MONGO_URI` in `.env`

### AI Features Not Working
- Verify `GOOGLE_API_KEY` is set
- Check internet connection for API calls

### CORS Errors
- Verify frontend origin is in `ALLOWED_ORIGINS` in `app.py`
- Check Socket.io CORS configuration

### Missing Dependencies
- Run `pip install -r requirements.txt`
- Run `npm install`

## 📞 Support

For issues or questions:
- Check existing GitHub issues
- Open a new issue with detailed description
- Contact the development team

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🎯 Roadmap

- [ ] Mobile app deployment (React Native/Expo)
- [ ] Enhanced AI models for better recommendations
- [ ] Advanced analytics dashboard
- [ ] Blockchain integration for impact verification
- [ ] Multi-language support
- [ ] Progressive Web App (PWA) features

---

**Last Updated**: 2026-06-25  
**Version**: 1.0.0  
**Status**: Active Development
