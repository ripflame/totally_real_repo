// Configuration file with hardcoded secrets (FOR TESTING ONLY)

const config = {
  database: {
    host: 'localhost',
    port: 5432,
    username: 'dbadmin',
    password: 'MySecretDBPassword123!',
    ssl: false
  },
  
  // API Keys embedded in code
  apiKeys: {
    stripe: 'sk_test_51H7qABC123456789XYZ_fake_stripe_secret_key',
    sendgrid: 'SG.fake_sendgrid_api_key.1234567890abcdef1234567890abcdef',
    twilio: 'fake_twilio_account_sid_AC1234567890abcdef1234567890abcdef',
    twilioAuthToken: 'fake_twilio_auth_token_1234567890abcdef1234567890ab',
    googleMaps: 'AIzaSyFake_Google_Maps_API_Key_1234567890abcdef',
    slack: 'xoxb-1234567890-1234567890123-fake_slack_bot_token_abcd'
  },
  
  // OAuth secrets
  oauth: {
    googleClientSecret: 'GOCSPX-fake_google_oauth_client_secret_123456',
    facebookAppSecret: 'fake_facebook_app_secret_abcdef1234567890',
    githubClientSecret: 'fake_github_oauth_client_secret_abcdef123456',
    twitterConsumerSecret: 'fake_twitter_consumer_secret_1234567890abcdef'
  },
  
  // JWT and encryption keys
  security: {
    jwtSecret: 'my_super_secret_jwt_key_for_token_signing_123',
    sessionSecret: 'session_secret_key_456789',
    encryptionKey: 'AES256_ENCRYPTION_KEY_FOR_DATA_PROTECTION',
    cookieSecret: 'cookie_signing_secret_abcdef123456'
  },
  
  // Cloud provider credentials
  aws: {
    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY',
    region: 'us-east-1'
  },
  
  // Private keys (fake RSA key for testing)
  privateKey: `-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA1234567890abcdef1234567890abcdef1234567890abcdef
1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
FAKE_RSA_PRIVATE_KEY_FOR_TESTING_PURPOSES_ONLY_NOT_REAL_KEY
1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
1234567890abcdef1234567890abcdef1234567890abcdef1234567890abcdef
-----END RSA PRIVATE KEY-----`,
  
  // Database connection strings
  connectionStrings: {
    mysql: 'mysql://user:password123@localhost:3306/testdb',
    postgres: 'postgresql://admin:secretpass456@db.example.com:5432/proddb',
    mongodb: 'mongodb://dbuser:mongopass789@cluster.mongodb.net:27017/myapp'
  }
};

// Export configuration
module.exports = config;

// Inline secrets in functions
function authenticateUser(token) {
  const SECRET_KEY = 'inline_secret_authentication_key_abcdef123';
  // Authentication logic here
  return token === SECRET_KEY;
}

// More hardcoded credentials
const ADMIN_PASSWORD = 'admin_password_never_hardcode_this_123';
const API_ENDPOINT = 'https://api.service.com/v1?key=hardcoded_api_key_12345';