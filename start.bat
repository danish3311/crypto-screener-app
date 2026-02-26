@echo off
echo ========================================
echo   CRYPTO NEXUS - Starting Application
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd server && npm start"

timeout /t 3 /nobreak > nul

echo Starting Frontend App...
start cmd /k "npm start"

echo.
echo ========================================
echo Both servers are starting!
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Keep both terminal windows open!
echo Press Ctrl+C in each window to stop.
echo ========================================
