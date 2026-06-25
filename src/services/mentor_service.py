import os
import json
import google.generativeai as genai
from datetime import datetime
from src.database.db import get_db

class EcoMentorService:
    """
    Personalized Eco Mentor using Google Gemini API.
    Provides project recommendations and FAQ answers based on user profile.
    """
    
    def __init__(self):
        self.db = get_db()
        self.api_key = os.getenv("GOOGLE_API_KEY")
        if self.api_key:
            genai.configure(api_key=self.api_key)
            self.model = genai.GenerativeModel('gemini-pro')
        else:
            self.model = None
    
    def get_user_profile(self, user_id):
        """Get or create user eco profile."""
        profile = self.db.mentor_personalization.find_one({"user_id": user_id})
        
        if not profile:
            profile = {
                "user_id": user_id,
                "eco_level": "beginner",  # beginner, intermediate, expert
                "interests": [],
                "past_projects": [],
                "completed_projects": 0,
                "total_eco_points": 0,
                "created_at": datetime.utcnow(),
                "last_updated": datetime.utcnow()
            }
            self.db.mentor_personalization.insert_one(profile)
        
        return profile
    
    def update_user_interests(self, user_id, interests):
        """Update user's eco interests."""
        self.db.mentor_personalization.update_one(
            {"user_id": user_id},
            {
                "$set": {
                    "interests": interests,
                    "last_updated": datetime.utcnow()
                }
            },
            upsert=True
        )
    
    def update_eco_level(self, user_id, eco_points):
        """Determine and update user's eco level based on points."""
        if eco_points < 1000:
            level = "beginner"
        elif eco_points < 5000:
            level = "intermediate"
        else:
            level = "expert"
        
        self.db.mentor_personalization.update_one(
            {"user_id": user_id},
            {"$set": {"eco_level": level}},
            upsert=True
        )
        
        return level
    
    def get_project_recommendations(self, user_id, limit=5):
        """
        Get personalized project recommendations.
        """
        profile = self.get_user_profile(user_id)
        
        # Get user's interests and level
        interests = profile.get("interests", [])
        eco_level = profile.get("eco_level", "beginner")
        completed = profile.get("completed_projects", 0)
        
        # Build recommendation prompt
        prompt = f"""
        Based on the following user profile, suggest {limit} eco-friendly projects they should work on:
        
        Eco Level: {eco_level}
        Interests: {', '.join(interests) if interests else 'General sustainability'}
        Past Projects Completed: {completed}
        
        For each project, provide:
        1. Project name
        2. Difficulty level (Easy/Medium/Hard)
        3. Estimated time commitment (hours)
        4. Expected eco-points reward
        5. Short description (1-2 sentences)
        6. Key benefits
        
        Format as JSON array of objects.
        """
        
        try:
            if self.model:
                response = self.model.generate_content(prompt)
                # Parse response
                import json as json_module
                text = response.text
                # Extract JSON from response
                start = text.find('[')
                end = text.rfind(']') + 1
                if start >= 0 and end > start:
                    json_str = text[start:end]
                    recommendations = json_module.loads(json_str)
                    
                    # Cache recommendations
                    self.db.mentor_personalization.update_one(
                        {"user_id": user_id},
                        {
                            "$set": {
                                "recommendations": recommendations,
                                "recommendations_updated_at": datetime.utcnow()
                            }
                        }
                    )
                    
                    return recommendations
            
            # Fallback to generic recommendations
            return self._get_generic_recommendations(eco_level, interests)
        
        except Exception as e:
            print(f"❌ Error generating recommendations: {e}")
            return self._get_generic_recommendations(eco_level, interests)
    
    def _get_generic_recommendations(self, eco_level, interests):
        """Fallback generic recommendations."""
        recommendations = {
            "beginner": [
                {
                    "name": "Campus Waste Audit",
                    "difficulty": "Easy",
                    "time_commitment": 3,
                    "eco_points": 100,
                    "description": "Analyze waste generation on your campus and identify reduction opportunities.",
                    "benefits": ["Awareness building", "Data collection", "Team collaboration"]
                },
                {
                    "name": "Plastic-Free Week Challenge",
                    "difficulty": "Easy",
                    "time_commitment": 5,
                    "eco_points": 150,
                    "description": "Lead a week-long challenge to reduce single-use plastics.",
                    "benefits": ["Habit formation", "Community engagement", "Environmental impact"]
                },
                {
                    "name": "School Recycling Program",
                    "difficulty": "Medium",
                    "time_commitment": 10,
                    "eco_points": 200,
                    "description": "Establish or improve recycling infrastructure at your school.",
                    "benefits": ["Infrastructure improvement", "Leadership", "Long-term impact"]
                }
            ],
            "intermediate": [
                {
                    "name": "Carbon Footprint Analysis",
                    "difficulty": "Medium",
                    "time_commitment": 8,
                    "eco_points": 250,
                    "description": "Calculate and develop reduction strategies for your community's carbon footprint.",
                    "benefits": ["Technical skills", "Strategic planning", "Data analysis"]
                },
                {
                    "name": "Green Campus Initiative",
                    "difficulty": "Medium",
                    "time_commitment": 15,
                    "eco_points": 350,
                    "description": "Develop and implement a comprehensive green campus plan.",
                    "benefits": ["Project management", "Policy influence", "Scale impact"]
                }
            ],
            "expert": [
                {
                    "name": "Regional Sustainability Policy Development",
                    "difficulty": "Hard",
                    "time_commitment": 30,
                    "eco_points": 500,
                    "description": "Create evidence-based sustainability policies for your region.",
                    "benefits": ["Policy expertise", "Major impact", "Leadership"]
                },
                {
                    "name": "Ecosystem Restoration Project",
                    "difficulty": "Hard",
                    "time_commitment": 40,
                    "eco_points": 600,
                    "description": "Lead ecosystem restoration on degraded land in your area.",
                    "benefits": ["Conservation impact", "Community building", "Scientific contribution"]
                }
            ]
        }
        
        return recommendations.get(eco_level, [])
    
    def get_personalized_faq(self, user_id, search_query=None):
        """
        Get personalized FAQ based on user profile and query.
        """
        profile = self.get_user_profile(user_id)
        interests = profile.get("interests", [])
        eco_level = profile.get("eco_level", "beginner")
        
        # Build FAQ prompt
        prompt = f"""
        Provide helpful FAQ answers for an eco-aware person at {eco_level} level,
        with interests in: {', '.join(interests) if interests else 'general sustainability'}.
        
        {f'Topic: {search_query}' if search_query else 'Provide general eco-sustainability FAQs'}
        
        Provide 5 most relevant FAQ items with:
        1. Question
        2. Answer (2-3 sentences)
        3. Actionable tips (2-3 bullet points)
        
        Format as JSON array.
        """
        
        try:
            if self.model:
                response = self.model.generate_content(prompt)
                import json as json_module
                text = response.text
                start = text.find('[')
                end = text.rfind(']') + 1
                if start >= 0 and end > start:
                    json_str = text[start:end]
                    faq = json_module.loads(json_str)
                    return faq
            
            return self._get_generic_faq(eco_level)
        
        except Exception as e:
            print(f"❌ Error generating FAQ: {e}")
            return self._get_generic_faq(eco_level)
    
    def _get_generic_faq(self, eco_level):
        """Generic FAQ fallback."""
        return [
            {
                "question": "How can I reduce my carbon footprint?",
                "answer": "Start with transportation choices (walk, bike, public transit), reduce energy consumption, eat less meat, and support renewable energy. Small consistent changes add up!",
                "tips": [
                    "Track your carbon emissions",
                    "Use renewable energy when possible",
                    "Reduce, reuse, recycle mindfully"
                ]
            },
            {
                "question": "What's the most impactful environmental action I can take?",
                "answer": "The most impact comes from systemic changes: supporting sustainable policies, reducing consumption, using renewable energy, and encouraging others to act.",
                "tips": [
                    "Advocate for policy changes",
                    "Influence your community",
                    "Support sustainable businesses"
                ]
            },
            {
                "question": "How do eco-points work?",
                "answer": "Eco-points reward sustainable actions and project completion. They track your environmental impact and help rank contributors in our community.",
                "tips": [
                    "Complete verified projects",
                    "Share sustainable practices",
                    "Mentor others"
                ]
            }
        ]
    
    def get_tips_of_the_day(self, user_id):
        """Get personalized daily eco-tips."""
        profile = self.get_user_profile(user_id)
        interests = profile.get("interests", [])
        eco_level = profile.get("eco_level", "beginner")
        
        prompt = f"""
        Generate 3 specific, actionable eco-tips for today for someone at {eco_level} level
        interested in: {', '.join(interests) if interests else 'general sustainability'}.
        
        Make them practical and achievable in a single day.
        Format as JSON array with: tip, difficulty, expected_impact.
        """
        
        try:
            if self.model:
                response = self.model.generate_content(prompt)
                import json as json_module
                text = response.text
                start = text.find('[')
                end = text.rfind(']') + 1
                if start >= 0 and end > start:
                    json_str = text[start:end]
                    tips = json_module.loads(json_str)
                    return tips
            
            return []
        except Exception as e:
            print(f"❌ Error generating tips: {e}")
            return []
