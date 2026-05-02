@echo off
echo ==========================================
echo College Feedback ^& Complaint System
echo ==========================================
echo.

echo MongoDB should be running before starting the application
echo Download from: https://www.mongodb.com/try/download/community
echo.

echo.
echo 📦 Starting Backend Server...
echo    Location: backend/
echo    Command: npm run dev
echo    Running on: http://localhost:5000
echo.

cd backend
if not exist node_modules (
    echo Installing backend dependencies...
    call npm install
)

if not exist .env (
    echo Creating .env from .env.example
    copy .env.example .env
    echo ⚠️  Please update .env with your MongoDB URI and settings
)

echo.
echo ✅ Backend starting in a new terminal...
start cmd /k "npm run dev"

timeout /t 3

cd ..

echo.
echo ⚛️  Starting Frontend Server...
echo    Location: frontend/
echo    Command: npm start
echo    Running on: http://localhost:3000
echo.

cd frontend
if not exist node_modules (
    echo Installing frontend dependencies...
    call npm install
)

echo.
echo ✅ Frontend starting in a new terminal...
start cmd /k "npm start"

cd ..

echo.
echo ==========================================
echo 🎉 Application Starting!
echo ==========================================
echo.
echo 📍 Frontend: http://localhost:3000
echo 📍 Backend:  http://localhost:5000
echo 📍 Database: MongoDB (localhost:27017)
echo.
echo 📚 Documentation:
echo    - README.md - Full documentation
echo    - QUICKSTART.md - Quick start guide
echo    - PROJECT_OVERVIEW.md - How it works
echo    - API_TESTING.md - Test endpoints
echo.
echo 🛑 Close the terminal windows to stop the servers
echo.
pause
