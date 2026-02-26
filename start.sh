#!/bin/bash

echo "========================================"
echo "  CRYPTO NEXUS - Starting Application"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "⚠️  Frontend dependencies not found. Installing..."
    npm install
fi

if [ ! -d "server/node_modules" ]; then
    echo "⚠️  Backend dependencies not found. Installing..."
    cd server && npm install && cd ..
fi

echo ""
echo "🚀 Starting Backend Server..."
cd server
npm start &
BACKEND_PID=$!
cd ..

sleep 3

echo ""
echo "🚀 Starting Frontend App..."
npm start &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "✅ Both servers are running!"
echo ""
echo "Backend:  http://localhost:5000"
echo "Frontend: http://localhost:3000"
echo ""
echo "Press Ctrl+C to stop both servers"
echo "========================================"

# Trap Ctrl+C to kill both processes
trap "kill $BACKEND_PID $FRONTEND_PID; exit" INT

# Wait for both processes
wait
