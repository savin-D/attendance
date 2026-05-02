# College Feedback & Complaint System - Complete Installation Guide

## 📋 Table of Contents
1. [Prerequisites](#prerequisites)
2. [Installation Steps](#installation-steps)
3. [Running the Application](#running-the-application)
4. [Testing the System](#testing-the-system)
5. [Troubleshooting](#troubleshooting)
6. [Features Checklist](#features-checklist)

---

## Prerequisites

### Required Software
- **Node.js v14+** - https://nodejs.org/
- **MongoDB v4.4+** - https://www.mongodb.com/try/download/community
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional) - https://git-scm.com/

### Recommended Tools
- **Postman** - For API testing
- **VS Code** - For code editing
- **MongoDB Compass** - For database visualization

---

## Installation Steps

### Step 1: Download MongoDB

**Windows:**
1. Visit https://www.mongodb.com/try/download/community
2. Select Windows, choose MSI installer
3. Download and run installer
4. Follow default installation steps
5. MongoDB will run as a Windows Service automatically

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux (Ubuntu):**
```bash
sudo apt-get update
sudo apt-get install -y mongodb
sudo systemctl start mongodb
```

### Step 2: Verify MongoDB Installation

Open terminal/command prompt and run:
```bash
mongosh
```

You should see MongoDB shell connecting. Type `exit` to quit.

### Step 3: Clone or Copy Project

If using Git:
```bash
git clone <your-repo-url>
cd noothan
```

Or just open the project folder you have.

### Step 4: Setup Backend

```bash
# Navigate to backend
cd backend

# Install dependencies (this will take a minute)
npm install

# Create .env file
# Windows
copy .env.example .env

# Mac/Linux
cp .env.example .env

# Edit .env file (optional - defaults work for local development)
# MONGODB_URI=mongodb://localhost:27017/college-feedback
# JWT_SECRET=your_jwt_secret_key_here
# PORT=5000
```

### Step 5: Setup Frontend

```bash
# Navigate to frontend
cd ../frontend

# Install dependencies (this will take a minute)
npm install

# No .env needed for development
```

---

## Running the Application

### Option 1: Automatic Scripts (Easiest)

**Windows:**
```bash
double-click start.bat
```

**Mac/Linux:**
```bash
bash start.sh
```

This will start both backend and frontend automatically.

### Option 2: Manual - Two Terminals

**Terminal 1 (Backend):**
```bash
cd backend
npm run dev

# Expected output:
# MongoDB connected
# Server running on port 5000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm start

# Browser will open automatically on http://localhost:3000
```

### Option 3: Manual - One Terminal at a Time

**First, start backend:**
```bash
cd backend
npm run dev

# Wait until you see "Server running on port 5000"
```

**Then in another terminal, start frontend:**
```bash
cd frontend
npm start

# Browser will open automatically
```

---

## Testing the System

### A. Test Student Registration

1. Browser opens http://localhost:3000
2. Click "Student Register"
3. Fill the form:
   - Name: `John Doe`
   - Email: `john@student.com`
   - Password: `password123`
   - Enrollment No: `2024001`
   - Department: `CSE`
4. Click Register
5. You'll be redirected to login page

### B. Test Student Login

1. On login page, enter:
   - Email: `john@student.com`
   - Password: `password123`
2. Click Login
3. You should see Student Dashboard

### C. Test Filing Complaint

1. In Student Dashboard, click "File Complaint"
2. Fill the form:
   - Title: `Broken chairs in library`
   - Description: `Several chairs are broken in the reading section`
   - Category: `Infrastructure`
   - Location: `Central Library`
3. Click "Submit Complaint"
4. You'll see success message

### D. Test Teacher Registration & Login

1. Click "Teacher Login" link
2. Click "Teacher Register"
3. Fill form:
   - Name: `Dr. Smith`
   - Email: `smith@teacher.com`
   - Password: `password123`
   - Department: `CSE`
4. Register then Login

### E. Test Teacher Features

1. In Teacher Dashboard, click "All Complaints"
2. You'll see the complaint filed by student
3. Click "Edit Status" button
4. Change status from "Open" to "In-progress"
5. Add resolution: `Maintenance team contacted`
6. Click Save

### F. Test Feedback System

1. Login as Student
2. Click "Give Feedback"
3. Fill form:
   - Title: `Great facilities`
   - Message: `Canteen is very clean`
   - Category: `Food & Canteen`
   - Rating: 5 stars
   - Anonymous: unchecked (or checked)
4. Submit

### G. Test Teacher Feedback View

1. Logout and Login as Teacher
2. Click "All Feedback"
3. You'll see the feedback submitted

---

## Troubleshooting

### Problem: "MongoDB connection failed"

**Solution:**
```bash
# Check if MongoDB is running
# Windows: Go to Services and look for MongoDB Server
# Mac: brew services list | grep mongodb
# Linux: sudo systemctl status mongodb

# If not running, start it:
# Windows: MongoDB should auto-start
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongodb
```

### Problem: "Port 5000 already in use"

**Solution:**
1. Edit `backend/.env`
2. Change `PORT=5001` (any free port)
3. Edit `frontend/src/services/api.js`
4. Change `baseURL: 'http://localhost:5001/api'`

### Problem: "Cannot GET /api/..."

**Solution:**
- Backend not running
- Start backend: `cd backend && npm run dev`
- Check if running on http://localhost:5000

### Problem: "CORS error"

**Solution:**
- Backend and frontend URLs don't match
- Ensure backend is on port 5000
- Ensure frontend proxy is set correctly in `package.json`

### Problem: "npm install stuck"

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install

# Or use yarn
yarn install
```

### Problem: "Module not found" error

**Solution:**
```bash
# Delete and reinstall node_modules
rm -rf node_modules package-lock.json

# Or on Windows
rmdir /s node_modules
del package-lock.json

# Reinstall
npm install
```

### Problem: "localhost:3000 blank page"

**Solution:**
1. Open browser DevTools (F12)
2. Check Console for errors
3. Check Network tab for failed requests
4. Hard refresh (Ctrl+Shift+R or Cmd+Shift+R)

---

## Features Checklist

### Student Features
- ✅ Register with enrollment number
- ✅ Login with email/password
- ✅ File complaints with category
- ✅ View own complaints
- ✅ Track complaint status
- ✅ Give feedback with ratings
- ✅ Option for anonymous feedback
- ✅ View own feedback
- ✅ Delete own submissions
- ✅ Logout

### Teacher Features
- ✅ Register with department
- ✅ Login with email/password
- ✅ View all complaints
- ✅ Update complaint status
- ✅ Add resolution notes
- ✅ View all feedback
- ✅ See feedback ratings
- ✅ Monitor complaint trends
- ✅ Logout

### Security Features
- ✅ Password encryption (bcryptjs)
- ✅ JWT authentication
- ✅ Role-based access control
- ✅ Protected API routes
- ✅ Token expiry (7 days)
- ✅ Input validation

### Database Features
- ✅ User accounts stored
- ✅ Complaints with full history
- ✅ Feedback with ratings
- ✅ Status tracking
- ✅ Timestamps
- ✅ Data persistence

---

## Next Steps After Installation

1. **Explore the Code**
   - Check `backend/models/` to see database schemas
   - Check `backend/controllers/` to see business logic
   - Check `frontend/pages/` to see React components

2. **Customize**
   - Change colors in `frontend/src/styles/`
   - Add more complaint categories
   - Add more feedback categories
   - Modify form fields

3. **Deploy**
   - Deploy backend to Heroku, Railway, or AWS
   - Deploy frontend to Vercel or Netlify
   - Use MongoDB Atlas for cloud database

4. **Extend Features**
   - Add email notifications
   - Add file uploads
   - Add advanced search/filtering
   - Add analytics/reports
   - Add admin dashboard

---

## File Descriptions

| File | Purpose |
|------|---------|
| **README.md** | Complete documentation |
| **QUICKSTART.md** | 5-minute quick setup |
| **PROJECT_OVERVIEW.md** | How the system works |
| **PROJECT_SUMMARY.md** | What was created |
| **API_TESTING.md** | API endpoint examples |
| **backend/SETUP.md** | Backend details |
| **frontend/SETUP.md** | Frontend details |
| **start.bat** | Windows starter script |
| **start.sh** | Linux/Mac starter script |

---

## Getting Help

### Check These First
1. Have you installed MongoDB? ✓
2. Is MongoDB running? ✓
3. Did you run `npm install` in both folders? ✓
4. Are both backend and frontend running? ✓

### Documentation
- Read **README.md** - Most questions answered here
- Read **API_TESTING.md** - How to test API
- Check code comments in source files

### Common Questions

**Q: Where is my data stored?**
A: In MongoDB database (local or Atlas)

**Q: How long do login tokens last?**
A: 7 days from login

**Q: Can I change port numbers?**
A: Yes, in .env file (backend) and api.js (frontend)

**Q: Can students see each other's submissions?**
A: Yes, they can see all complaints but not other's details by default

**Q: Is this production-ready?**
A: Yes! Add HTTPS, use strong JWT secret, use MongoDB Atlas

---

## Quick Commands Reference

```bash
# Backend
cd backend
npm install          # Install dependencies
npm run dev         # Start development server
npm start           # Start production server
npm test            # Run tests (if configured)

# Frontend
cd frontend
npm install          # Install dependencies
npm start           # Start dev server (opens browser)
npm run build       # Create production build
npm test            # Run tests

# Database
mongosh             # Open MongoDB shell
db.adminCommand({ping: 1})  # Check connection
show databases      # List all databases
use college-feedback # Switch database
show collections    # List collections
```

---

## Environment Variables

### Backend (.env)
```
MONGODB_URI=mongodb://localhost:27017/college-feedback
JWT_SECRET=your_secret_key_here
PORT=5000
NODE_ENV=development
```

### Frontend (not needed, uses proxy)
```
# No .env needed for development
# In production, might want API_URL environment variable
```

---

## Deployment Checklist

Before deploying to production:

- [ ] Change JWT_SECRET to a strong value
- [ ] Use MongoDB Atlas instead of local
- [ ] Update API URLs for production
- [ ] Enable HTTPS
- [ ] Set NODE_ENV=production
- [ ] Test all features on production setup
- [ ] Set up proper error logging
- [ ] Configure CORS for frontend domain only
- [ ] Set up backup strategy
- [ ] Test database backups

---

## Support Contacts

For issues:
1. Check all documentation files
2. Check browser console for errors (F12)
3. Check backend console for errors
4. Review code comments
5. Look at similar examples in code

---

## Success Indicators

You'll know everything is working when:

✅ Server log shows "Server running on port 5000"
✅ Browser opens on http://localhost:3000
✅ Landing page shows Student/Teacher options
✅ Can register new accounts
✅ Can login with created account
✅ Dashboard loads with user info
✅ Can create complaints
✅ Can submit feedback
✅ Teachers can see all complaints
✅ Can update complaint status
✅ No errors in browser console (F12)

---

**🎉 Congratulations! Your application is ready to use!**

Start with QUICKSTART.md for the fastest setup experience.
