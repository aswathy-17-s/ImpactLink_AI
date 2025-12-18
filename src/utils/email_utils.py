# src/utils/email_utils.py
import smtplib
from email.mime.text import MIMEText
import os

def send_registration_email(recipient_email: str, username: str):
    """
    Sends a confirmation email to the newly registered user.
    """
    
    # 1. Load SMTP configuration from environment variables
    # We will define these in the .env file
    SMTP_SERVER = os.getenv("SMTP_SERVER")
    SMTP_PORT = int(os.getenv("SMTP_PORT", 587)) # Default to 587 (TLS)
    SMTP_USER = os.getenv("SMTP_USER")
    SMTP_PASSWORD = os.getenv("SMTP_PASSWORD")
    SENDER_EMAIL = os.getenv("SENDER_EMAIL", SMTP_USER) # Use SMTP_USER if SENDER is not set

    if not all([SMTP_SERVER, SMTP_USER, SMTP_PASSWORD]):
        print("⚠️ SMTP configuration missing. Cannot send email.")
        return False
    
    # 2. Construct the email content
    subject = "Welcome to ImpactLink AI! Registration Successful 🎉"
    body = f"""
    Dear {username},

    Thank you for registering with ImpactLink AI! Your account is now active.
    You can now log in and start exploring green innovation projects with your EcoMentor+.

    Happy innovating!

    The ImpactLink Team
    """

    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['From'] = SENDER_EMAIL
    msg['To'] = recipient_email

    # 3. Send the email
    try:
        # Connect to the SMTP server (using TLS/STARTTLS)
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls()  # Secure the connection
            server.login(SMTP_USER, SMTP_PASSWORD)
            server.sendmail(SENDER_EMAIL, recipient_email, msg.as_string())
        
        print(f"✅ Registration email successfully sent to {recipient_email}")
        return True

    except Exception as e:
        print(f"❌ Failed to send registration email to {recipient_email}: {e}")
        return False