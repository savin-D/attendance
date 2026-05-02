# Quick Start Guide

## Complete Setup in 5 Minutes

### Step 1: Install MongoDB

**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Run installer and follow default settings
3. MongoDB runs as a service automatically

**Mac/Linux:**
```bash
# Using Homebrew (Mac)
brew tap mongodb/brew
brew install mongodb-community

# Then run
brew services start mongodb-community
```

### Step 2: Backend Setup

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Copy example env file
cp .env.example .env

# Start server (runs on port 5000)
npm run dev
```

You should see: `Server running on port 5000`

### Step 3: Frontend Setup (in another terminal)

```bash
# Navigate to frontend
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

Browser will open automatically to http://localhost:3000

## Now You're Ready!

### Test the Application

1. **Student Registration:**
   - Go to http://localhost:3000
   - Click "Student Register"
   - Fill form with:
     - Name: John Doe
     - Email: john@student.com
     - Password: password123
     - Enrollment No: 2024001
     - Department: CSE
   - Click Register

2. **Student Login:**
   - Enter email and password
   - You'll be redirected to Student Dashboard

3. **Try Features:**
   - File a complaint
   - Give feedback
   - View your submissions

4. **Teacher Registration:**
   - Go to http://localhost:3000
   - Click "Teacher Register"
   - Fill form
   - Login to see all complaints and feedback

## Troubleshooting

### Issue: "Cannot GET /api/..."
**Solution:** Backend not running. Run `npm run dev` in backend folder

### Issue: CORS Error
**Solution:** Make sure backend is on port 5000. Check proxy in frontend `package.json`

### Issue: MongoDB Connection Error
**Solution:** Start MongoDB:
```bash
# Windows (if installed as service it starts automatically)
# Mac/Linux
brew services start mongodb-community

# Or run mongod manually
mongod
```

### Issue: Port already in use
**Solution:** Change PORT in backend `.env`:
```
PORT=5001
```

Then update frontend `src/services/api.js`:
```javascript
baseURL: 'http://localhost:5001/api',
```

## Database

MongoDB stores all data including:
- ✅ User accounts (students and teachers)
- ✅ Complaints with status tracking
- ✅ Feedback with ratings

Data persists even after stopping the server!

## File Structure

```
noothan/
├── backend/           (Node.js + Express server)
│   ├── models/       (MongoDB schemas)
│   ├── controllers/  (Business logic)
│   ├── routes/       (API endpoints)
│   └── server.js     (Main server file)
├── frontend/          (React app)
│   ├── src/
│   │   ├── components/  (React components)
│   │   ├── pages/       (Page components)
│   │   ├── services/    (API calls)
│   │   └── styles/      (CSS files)
│   └── package.json
└── README.md          (Full documentation)
```

## Common Commands

### Backend
```bash
cd backend
npm run dev          # Start development server with auto-reload
npm start            # Start production server
npm install          # Install dependencies
```

### Frontend
```bash
cd frontend
npm start           # Start development server
npm run build       # Create production build
npm install         # Install dependencies
npm test            # Run tests
```

## Next Steps

1. Explore the code structure
2. Read the full README.md for detailed information
3. Check SETUP.md files for detailed guides
4. Customize the application as needed
5. Deploy to production when ready

## Project Features

✅ Student & Teacher separate authentication
✅ Complaint management system
✅ Feedback collection
✅ Status tracking
✅ Role-based dashboards
✅ MongoDB database
✅ JWT authentication
✅ Responsive design
✅ Admin panel for teachers

## Support

- Check README.md for detailed docs
- Check SETUP.md files for specific setup issues
- API documentation is in README.md
- Check browser console for errors (F12)

Happy coding! 🚀
