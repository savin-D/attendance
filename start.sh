#!/bin/bash
# Script to start the College Feedback & Complaint System

echo "=========================================="
echo "College Feedback & Complaint System"
echo "=========================================="
echo ""

# Check if MongoDB is running
echo "🔍 Checking MongoDB..."
if ! command -v mongod &> /dev/null; then
    echo "⚠️  MongoDB not installed. Please install it from https://www.mongodb.com/try/download/community"
    exit 1
fi

# Start backend
echo ""
echo "📦 Starting Backend Server..."
echo "   Location: backend/"
echo "   Command: npm run dev"
echo "   Running on: http://localhost:5000"
echo ""

cd backend
npm install 2>/dev/null || true

# Check if .env exists, if not create from example
if [ ! -f .env ]; then
    echo "📝 Creating .env from .env.example"
    cp .env.example .env
    echo "⚠️  Please update .env with your MongoDB URI and other settings"
fi

# In production, you would use:
# npm start

npm run dev &
BACKEND_PID=$!

echo ""
echo "✅ Backend started (PID: $BACKEND_PID)"
sleep 3

# Start frontend
echo ""
echo "⚛️  Starting Frontend Server..."
echo "   Location: frontend/"
echo "   Command: npm start"
echo "   Running on: http://localhost:3000"
echo ""

cd ../frontend
npm install 2>/dev/null || true

npm start &
FRONTEND_PID=$!

echo ""
echo "✅ Frontend started (PID: $FRONTEND_PID)"

echo ""
echo "=========================================="
echo "🎉 Application Started Successfully!"
echo "=========================================="
echo ""
echo "📍 Frontend: http://localhost:3000"
echo "📍 Backend:  http://localhost:5000"
echo "📍 Database: MongoDB (default localhost:27017)"
echo ""
echo "📚 Documentation:"
echo "   - README.md - Full documentation"
echo "   - QUICKSTART.md - Quick start guide"
echo "   - PROJECT_OVERVIEW.md - How it works"
echo "   - API_TESTING.md - Test endpoints"
echo ""
echo "🛑 To stop the servers, close this terminal or press Ctrl+C"
echo ""

# Keep the script running
wait
