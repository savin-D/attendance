# Backend Setup Guide

## Installation

1. Install Node.js from https://nodejs.org/

2. Navigate to backend directory:
```bash
cd backend
```

3. Install dependencies:
```bash
npm install
```

## Environment Configuration

1. Create `.env` file by copying `.env.example`:
```bash
cp .env.example .env
```

2. Update `.env` with your configuration:
```
MONGODB_URI=mongodb://localhost:27017/college-feedback
JWT_SECRET=your_secure_jwt_secret_key
PORT=5000
NODE_ENV=development
```

## MongoDB Setup

### Option 1: Local MongoDB (Windows)
```bash
# Download MongoDB from: https://www.mongodb.com/try/download/community

# After installation, MongoDB runs as a service
# To verify it's running:
mongosh
```

### Option 2: MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/college-feedback
```

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server will run on http://localhost:5000

## Testing API Endpoints

Use Postman or any REST client to test endpoints:

### Register Student
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@student.com",
  "password": "password123",
  "role": "student",
  "enrollmentNo": "2024001",
  "department": "CSE"
}
```

### Register Teacher
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Jane Smith",
  "email": "jane@teacher.com",
  "password": "password123",
  "role": "teacher",
  "department": "CSE"
}
```

### Login
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "john@student.com",
  "password": "password123",
  "role": "student"
}
```

Response will contain JWT token - use in subsequent requests:
```
Authorization: Bearer <token>
```

## Dependencies

- **express**: Web framework
- **mongoose**: MongoDB ODM
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin support
- **dotenv**: Environment variables
- **nodemon**: Development auto-reload

## Project Structure

```
backend/
├── models/
│   ├── User.js
│   ├── Complaint.js
│   └── Feedback.js
├── controllers/
│   ├── authController.js
│   ├── complaintController.js
│   └── feedbackController.js
├── routes/
│   ├── authRoutes.js
│   ├── complaintRoutes.js
│   └── feedbackRoutes.js
├── middleware/
│   └── auth.js
├── server.js
├── package.json
└── .env (create from .env.example)
```

## Troubleshooting

### Port already in use
Change PORT in `.env` to another port like 5001

### MongoDB not found
- Ensure MongoDB service is running
- Check connection string is correct

### JWT not working
- Make sure JWT_SECRET is set in `.env`
- Token should be sent as: `Authorization: Bearer <token>`

## Production Deployment

Before deploying:
1. Change NODE_ENV to 'production'
2. Use a strong JWT_SECRET
3. Use MongoDB Atlas for database
4. Set up proper environment variables
5. Enable CORS for frontend domain only

Popular deployment platforms:
- Heroku
- Railway
- Render
- AWS
- DigitalOcean
