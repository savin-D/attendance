# API Testing Guide

Use these examples to test the API with Postman or curl

## Base URL
```
http://localhost:5000/api
```

---

## Authentication Endpoints

### 1. Register Student
```
POST /auth/register
Content-Type: application/json

{
  "name": "Alice Johnson",
  "email": "alice@student.com",
  "password": "SecurePass123",
  "role": "student",
  "enrollmentNo": "2024001",
  "department": "CSE"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@student.com",
    "role": "student",
    "department": "CSE"
  }
}
```

---

### 2. Register Teacher
```
POST /auth/register
Content-Type: application/json

{
  "name": "Dr. Bob Smith",
  "email": "bob@teacher.com",
  "password": "SecurePass123",
  "role": "teacher",
  "department": "CSE"
}
```

---

### 3. Student Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "alice@student.com",
  "password": "SecurePass123",
  "role": "student"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@student.com",
    "role": "student",
    "department": "CSE"
  }
}
```

---

### 4. Teacher Login
```
POST /auth/login
Content-Type: application/json

{
  "email": "bob@teacher.com",
  "password": "SecurePass123",
  "role": "teacher"
}
```

---

### 5. Get Current User (Protected)
```
GET /auth/me
Authorization: Bearer <token_from_login>
```

**Response:**
```json
{
  "success": true,
  "user": {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Alice Johnson",
    "email": "alice@student.com",
    "role": "student",
    "enrollment": "2024001",
    "department": "CSE"
  }
}
```

---

## Complaint Endpoints

### 1. Create Complaint (Student)
```
POST /complaints
Authorization: Bearer <student_token>
Content-Type: application/json

{
  "title": "Broken furniture in library",
  "description": "Several chairs and tables are broken in the reading section. They need immediate repair or replacement.",
  "category": "infrastructure",
  "location": "Central Library - Second Floor Reading Section",
  "attachments": "Photo of broken furniture attached"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Complaint submitted successfully",
  "complaint": {
    "_id": "507f2f77bcf86cd799439012",
    "title": "Broken furniture in library",
    "description": "Several chairs and tables are broken...",
    "category": "infrastructure",
    "location": "Central Library - Second Floor Reading Section",
    "submittedBy": "507f1f77bcf86cd799439011",
    "submittedByRole": "student",
    "status": "open",
    "priority": "medium",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 2. Get All Complaints
```
GET /complaints
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "count": 5,
  "complaints": [
    {
      "_id": "507f2f77bcf86cd799439012",
      "title": "Broken furniture in library",
      "description": "Several chairs and tables are broken...",
      "category": "infrastructure",
      "location": "Central Library - Second Floor Reading Section",
      "submittedBy": {
        "_id": "507f1f77bcf86cd799439011",
        "name": "Alice Johnson",
        "email": "alice@student.com"
      },
      "status": "open",
      "priority": "medium"
    },
    ...more complaints
  ]
}
```

---

### 3. Get My Complaints (Student)
```
GET /complaints/my-complaints
Authorization: Bearer <student_token>
```

---

### 4. Get Single Complaint
```
GET /complaints/507f2f77bcf86cd799439012
Authorization: Bearer <token>
```

---

### 5. Update Complaint Status (Teacher)
```
PUT /complaints/507f2f77bcf86cd799439012
Authorization: Bearer <teacher_token>
Content-Type: application/json

{
  "status": "in-progress",
  "resolution": "Maintenance team has been contacted. Repairs will begin next week."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Complaint updated successfully",
  "complaint": {
    "_id": "507f2f77bcf86cd799439012",
    "title": "Broken furniture in library",
    "status": "in-progress",
    "resolution": "Maintenance team has been contacted...",
    "updatedAt": "2024-01-15T14:30:00.000Z"
  }
}
```

---

### 6. Delete Complaint
```
DELETE /complaints/507f2f77bcf86cd799439012
Authorization: Bearer <student_token>
```

**Response:**
```json
{
  "success": true,
  "message": "Complaint deleted successfully"
}
```

---

## Feedback Endpoints

### 1. Create Feedback
```
POST /feedback
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Great canteen facilities",
  "message": "The new canteen is very clean and spacious. Food quality has improved significantly. Great work!",
  "category": "food",
  "rating": 5,
  "isAnonymous": false
}
```

**Response:**
```json
{
  "success": true,
  "message": "Feedback submitted successfully",
  "feedback": {
    "_id": "507f3f77bcf86cd799439013",
    "title": "Great canteen facilities",
    "message": "The new canteen is very clean and spacious...",
    "category": "food",
    "rating": 5,
    "isAnonymous": false,
    "submittedBy": "507f1f77bcf86cd799439011",
    "submittedByRole": "student",
    "createdAt": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 2. Create Anonymous Feedback
```
POST /feedback
Authorization: Bearer <token>
Content-Type: application/json

{
  "title": "Internet speed needs improvement",
  "message": "WiFi connectivity is poor in some areas of the campus. Please upgrade network infrastructure.",
  "category": "infrastructure",
  "rating": 2,
  "isAnonymous": true
}
```

---

### 3. Get All Feedback
```
GET /feedback
Authorization: Bearer <token>
```

---

### 4. Get My Feedback
```
GET /feedback/my-feedback
Authorization: Bearer <student_token>
```

---

### 5. Get Single Feedback
```
GET /feedback/507f3f77bcf86cd799439013
Authorization: Bearer <token>
```

---

### 6. Delete Feedback
```
DELETE /feedback/507f3f77bcf86cd799439013
Authorization: Bearer <student_token>
```

---

## Complaint Categories
- infrastructure
- hygiene
- food
- security
- academic
- other

## Complaint Status
- open
- in-progress
- resolved
- closed

## Complaint Priority
- low
- medium
- high

## Feedback Categories
- infrastructure
- food
- academic
- staff
- facilities
- other

---

## Using with Postman

1. **Import Environment:** Create a variable `base_url = http://localhost:5000/api`

2. **Save Token:** After login, save token in Postman variable:
   ```javascript
   // In test tab
   pm.environment.set("auth_token", pm.response.json().token);
   ```

3. **Use Token in Headers:**
   ```
   Authorization: Bearer {{auth_token}}
   ```

4. **Create Collection:** Save all requests and share/reuse

---

## Using with cURL

### Register Student
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice Johnson",
    "email": "alice@student.com",
    "password": "SecurePass123",
    "role": "student",
    "enrollmentNo": "2024001",
    "department": "CSE"
  }'
```

### Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "alice@student.com",
    "password": "SecurePass123",
    "role": "student"
  }'
```

### Create Complaint
```bash
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token_here>" \
  -d '{
    "title": "Broken furniture",
    "description": "Several chairs are broken",
    "category": "infrastructure",
    "location": "Library"
  }'
```

### Get All Complaints
```bash
curl -X GET http://localhost:5000/api/complaints \
  -H "Authorization: Bearer <token_here>"
```

---

## Error Responses

### 400 - Bad Request
```json
{
  "message": "Please provide all required fields"
}
```

### 401 - Unauthorized
```json
{
  "message": "Not authorized to access this route"
}
```

### 403 - Forbidden
```json
{
  "message": "User role is not authorized to access this route"
}
```

### 404 - Not Found
```json
{
  "message": "Complaint not found"
}
```

### 500 - Server Error
```json
{
  "message": "Failed to create complaint",
  "error": "Error details here"
}
```

---

## Testing Workflow

1. **Register Student** → Get token
2. **Create Complaint** → Get complaint ID
3. **Get Complaint** → Verify data
4. **Register Teacher** → Get teacher token
5. **Update Complaint** → Change status to "in-progress"
6. **Get Complaint** → Verify update
7. **Create Feedback** → Submit feedback
8. **Get All Feedback** → Verify feedback appears

---

## Notes

- All endpoints except `/auth/register` and `/auth/login` require Authorization header
- Token expires after 7 days
- Each user can only see/edit their own data (except teachers can see all complaints)
- Password must be at least 6 characters
- Email must be unique
