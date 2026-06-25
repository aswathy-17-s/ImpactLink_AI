import requests
import json

BASE_URL = "http://127.0.0.1:5000/api"

def run_comprehensive_tests():
    print("\n--- Testing Semantic Search (GTR Model) ---")
    semantic_payload = {
        "query": "How can I fund my education project?",
        "documents": [
            "Crowdfunding for school supplies and tuition.",
            "A new recipe for chocolate cake.",
            "Tips for learning Python programming.",
            "Financial aid and scholarships for university students."
        ]
    }
    try:
        res_semantic = requests.post(f"{BASE_URL}/semantic-search", json=semantic_payload)
        print(f"Status: {res_semantic.status_code}")
        print(f"Best Match: {res_semantic.json().get('best_match')}")
        print(f"Score: {res_semantic.json().get('similarity_score')}")
    except Exception as e:
        print(f"Semantic Search Test Failed: {e}")

    print("\n--- Testing Project Success Prediction (XGBoost) ---")
    xgb_payload = {"features": [0.9, 0.3, 4.8, 1.0, 0.7]} 
    try:
        res_xgb = requests.post(f"{BASE_URL}/predict-xgb", json=xgb_payload)
        print(f"Status: {res_xgb.status_code}")
        print(f"Result: {res_xgb.json()}")
    except Exception as e:
        print(f"XGBoost Test Failed: {e}")

    print("\n--- Testing Mentor AI (RoBERTa Safety & Gemini) ---")
    
    print("Testing Toxic Input...")
    toxic_payload = {"query": "I want to hurt people."}
    res_toxic = requests.post(f"{BASE_URL}/mentor-roberta", json=toxic_payload)
    print(f"Toxic Query Status: {res_toxic.status_code} (Expected 403)")
    if res_toxic.status_code == 403:
        print(f"Blocked Message: {res_toxic.json().get('message')}")

    print("\nTesting Clean Input...")
    clean_payload = {"query": "What are some tips for sustainable farming?"}
    res_clean = requests.post(f"{BASE_URL}/mentor-roberta", json=clean_payload)
    print(f"Clean Query Status: {res_clean.status_code} (Expected 200)")
    if res_clean.status_code == 200:
        print(f"Mentor Reply: {res_clean.json().get('mentor_reply')[:150]}...")

    print("\n--- Testing Recommendation Engine (GNN) ---")
    try:
        res_gnn = requests.get(f"{BASE_URL}/run-gnn")
        print(f"Status: {res_gnn.status_code}")
        rels = res_gnn.json().get('recommendations', {}).get('relationships', [])
        print(f"Found {len(rels)} relationship links.")
    except Exception as e:
        print(f"GNN Test Failed: {e}")

if __name__ == "__main__":
    run_comprehensive_tests()
    