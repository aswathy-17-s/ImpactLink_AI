import os
import json
from cryptography.fernet import Fernet
from datetime import datetime
from src.database.db import get_db
import base64

class EncryptionService:
    """
    Handles end-to-end encryption for messages.
    Uses Fernet (symmetric encryption) with unique keys per conversation.
    """
    
    def __init__(self):
        self.db = get_db()
        self.master_key = os.getenv("ENCRYPTION_MASTER_KEY", Fernet.generate_key())
        self.cipher_suite = Fernet(self.master_key)
    
    def generate_conversation_key(self, user_id_1, user_id_2):
        """
        Generate a unique encryption key for a conversation pair.
        The key is deterministic based on user IDs.
        """
        # Create a deterministic key based on sorted user IDs
        pair_key = f"{min(user_id_1, user_id_2)}:{max(user_id_1, user_id_2)}"
        
        # Hash to create a consistent key
        import hashlib
        hash_obj = hashlib.sha256(pair_key.encode())
        # Derive a Fernet-compatible key (must be 32 bytes, base64 encoded)
        key_bytes = hash_obj.digest()
        key = base64.urlsafe_b64encode(key_bytes)
        
        return key
    
    def store_conversation_key(self, user_id_1, user_id_2, key):
        """Store the conversation key in DB (for later retrieval)."""
        self.db.encryption_keys.update_one(
            {
                "participants": sorted([user_id_1, user_id_2])
            },
            {
                "$set": {
                    "participants": sorted([user_id_1, user_id_2]),
                    "key": key.decode() if isinstance(key, bytes) else key,
                    "created_at": datetime.utcnow()
                }
            },
            upsert=True
        )
    
    def get_conversation_key(self, user_id_1, user_id_2):
        """Retrieve conversation key from DB."""
        doc = self.db.encryption_keys.find_one({
            "participants": sorted([user_id_1, user_id_2])
        })
        
        if doc:
            key = doc["key"]
            if isinstance(key, str):
                key = key.encode()
            return key
        
        # Generate if not found
        key = self.generate_conversation_key(user_id_1, user_id_2)
        self.store_conversation_key(user_id_1, user_id_2, key)
        return key
    
    def encrypt_message(self, message_text, user_id_1, user_id_2):
        """
        Encrypt a message for a conversation.
        Returns: (encrypted_text, key_id)
        """
        key = self.get_conversation_key(user_id_1, user_id_2)
        cipher = Fernet(key)
        
        # Encrypt the message
        encrypted = cipher.encrypt(message_text.encode())
        
        # Return base64-encoded encrypted message
        return base64.b64encode(encrypted).decode(), f"{min(user_id_1, user_id_2)}:{max(user_id_1, user_id_2)}"
    
    def decrypt_message(self, encrypted_text, user_id_1, user_id_2):
        """
        Decrypt a message.
        Returns: decrypted_text or None if decryption fails
        """
        try:
            key = self.get_conversation_key(user_id_1, user_id_2)
            cipher = Fernet(key)
            
            # Decode from base64 first
            encrypted_bytes = base64.b64decode(encrypted_text.encode())
            
            # Decrypt
            decrypted = cipher.decrypt(encrypted_bytes)
            return decrypted.decode()
        except Exception as e:
            print(f"❌ Decryption failed: {e}")
            return None
    
    def get_user_public_key(self, user_id):
        """
        Get or create a public key for a user.
        In production, use proper asymmetric encryption (RSA/ECC).
        """
        user = self.db.users.find_one({"_id": user_id})
        
        if user and "public_key" in user:
            return user["public_key"]
        
        # Generate a new key for this user
        key = Fernet.generate_key()
        self.db.users.update_one(
            {"_id": user_id},
            {"$set": {"public_key": key.decode()}},
            upsert=True
        )
        
        return key.decode()
