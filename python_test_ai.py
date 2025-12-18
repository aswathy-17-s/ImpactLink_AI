import requests
import json

BASE_URL = "http://localhost:5000"

def test_register():
    print("\n🔹 TESTING REGISTER API...")

    url = f"{BASE_URL}/register"
    payload = {
        "name": "Aswathy",
        "email": "ashashwathy7@gmail.com",
        "password": "Ashu1705.",
        "role": "Student"
    }

    try:
        res = requests.post(url, json=payload)
        print("Status:", res.status_code)
        print("Response:", res.json())
    except Exception as e:
        print("❌ Error:", e)

def test_login():
    print("\n🔹 TESTING LOGIN API...")

    url = f"{BASE_URL}/login"
    payload = {
        "email": "ashashwathy7@gmail.com",
        "password": "Ashu1705."
    }

    try:
        res = requests.post(url, json=payload)
        print("Status:", res.status_code)
        print("Response:", res.json())
    except Exception as e:
        print("❌ Error:", e)


print("\n🚀 Running API Tests...")

test_register()
test_login()

print("\n✅ Testing Complete!")
