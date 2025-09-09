#!/usr/bin/env python3
"""
Authentication module with hardcoded credentials (FOR TESTING ONLY)
"""
import requests
import json

# Hardcoded API credentials - BAD PRACTICE!
API_KEY = "sk_live_51H7qABC123456789XYZ_real_looking_stripe_key"
DATABASE_PASSWORD = "admin123_super_secret_db_pass"
JWT_SECRET = "hardcoded_jwt_secret_key_12345"

class AuthService:
    def __init__(self):
        # More hardcoded secrets
        self.github_token = "ghp_abcdef123456789012345678901234567890"
        self.aws_access_key = "AKIAIOSFODNN7EXAMPLE" 
        self.aws_secret_key = "wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY"
        
    def connect_to_database(self):
        """Connect to database with hardcoded credentials"""
        connection_string = f"postgresql://admin:{DATABASE_PASSWORD}@localhost:5432/mydb"
        return connection_string
        
    def authenticate_with_stripe(self):
        """Authenticate with Stripe using hardcoded API key"""
        headers = {
            'Authorization': f'Bearer {API_KEY}',
            'Content-Type': 'application/json'
        }
        return headers
        
    def get_slack_webhook(self):
        """Return Slack webhook URL with token"""
        # Slack webhook URL with token embedded
        webhook_url = "https://hooks.slack.com/services/T00000000/B00000000/fake_slack_webhook_token_123456789"
        return webhook_url
        
    def decrypt_data(self, encrypted_data):
        """Decrypt data using hardcoded key"""
        decryption_key = "AES-256-CBC-SECRET-KEY-FOR-DECRYPTION-ONLY"
        # Fake decryption logic
        return f"decrypted_{encrypted_data}"
        
# Global variables with secrets - also bad!
SENDGRID_API_KEY = "SG.fake_sendgrid_key.1234567890abcdef"
TWILIO_AUTH_TOKEN = "fake_twilio_auth_token_abcdef123456789"
MAILGUN_DOMAIN_KEY = "key-fake_mailgun_domain_key_123456789"

def get_api_credentials():
    """Return API credentials dict"""
    return {
        "stripe": "sk_test_fake_stripe_publishable_key_pk_test_123",
        "paypal_client_secret": "fake_paypal_client_secret_ABCDEF123456",
        "square_application_secret": "fake_square_app_secret_sq0csp_123456",
        "facebook_app_secret": "fake_facebook_app_secret_1234567890abcdef"
    }