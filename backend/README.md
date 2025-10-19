# JWT Authentication API

This is a Node.js Express API with JWT authentication.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file with the following variables:
```
URI=mongodb://localhost:27017/your_database_name
JWT_SECRET=your_super_secret_jwt_key_here
PORT=6000
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
```

3. Start the server:
```bash
npm run dev
```

## Email Setup (Required for OTP)

To use the OTP system, you need to configure Gmail:

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate a password for "Mail"
3. **Add to .env file**:
   ```
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   ```

## API Endpoints

### Authentication Routes (`/api/auth`)

#### 1. Sign Up
- **POST** `/api/auth/sign-up`
- **Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phoneNumber": "+1234567890",
  "type": "user"
}
```

#### 2. Login
- **POST** `/api/auth/login`
- **Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```
- **Response:**
```json
{
  "message": "Login successful",
  "status": true,
  "data": {
    "user": {
      "_id": "user_id",
      "fullName": "John Doe",
      "email": "john@example.com",
      "phoneNumber": "+1234567890",
      "type": "user"
    },
    "token": "jwt_token_here"
  }
}
```

#### 3. Get Profile (Protected Route)
- **GET** `/api/auth/profile`
- **Headers:** `Authorization: Bearer <jwt_token>`
- **Response:**
```json
{
  "message": "Profile retrieved successfully",
  "status": true,
  "data": {
    "userId": "user_id",
    "email": "john@example.com",
    "type": "user"
  }
}
```

### OTP Routes (`/api/otp`)

#### 1. Send OTP
- **POST** `/api/otp/send`
- **Body:**
```json
{
  "email": "john@example.com"
}
```
- **Response:**
```json
{
  "message": "OTP sent successfully",
  "status": true,
  "data": {
    "email": "john@example.com"
  }
}
```

#### 2. Verify OTP
- **POST** `/api/otp/verify`
- **Body:**
```json
{
  "email": "john@example.com",
  "otp": "123456"
}
```
- **Response:**
```json
{
  "message": "Email verified successfully",
  "status": true,
  "data": {
    "email": "john@example.com",
    "isEmailVerified": true
  }
}
```

#### 3. Resend OTP
- **POST** `/api/otp/resend`
- **Body:**
```json
{
  "email": "john@example.com"
}
```
- **Response:**
```json
{
  "message": "OTP resent successfully",
  "status": true,
  "data": {
    "email": "john@example.com"
  }
}
```

## JWT Token Usage

1. After successful login, you'll receive a JWT token
2. Include the token in the Authorization header for protected routes:
   ```
   Authorization: Bearer <your_jwt_token>
   ```
3. The token expires after 24 hours

## Error Responses

All endpoints return consistent error responses:
```json
{
  "message": "Error description",
  "status": false,
  "data": null
}
```

## Security Features

- Passwords are hashed using bcrypt
- JWT tokens for stateless authentication
- Token expiration (24 hours)
- Protected routes with middleware validation
- Email verification with OTP system
- OTP expiration (5 minutes)
- Email verification required for login 