@echo off
echo 🚀 MVP AI Bot - Quick Setup Script
echo =====================================

echo.
echo ⚙️ Setting up the new advanced system...
echo.

REM Copy backend package.json
echo 📦 Setting up dependencies...
copy package-backend.json package.json

REM Install dependencies
echo 📥 Installing dependencies...
npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv

REM Initialize database
echo 🗄️ Setting up database...
node src/backend/initDatabase.js

echo.
echo ✅ Setup completed successfully!
echo.
echo 🚀 Starting MVP AI Bot Advanced System...
echo.
echo 📡 Backend API will start on: http://localhost:3001
echo 🌐 Frontend will be available at: http://localhost:3000
echo.

REM Start the backend server
echo 🔥 Starting backend server...
start "MVP AI Bot Backend" node src/backend/server.js

REM Wait a bit for server to start
timeout /t 3 /nobreak >nul

REM Start a simple HTTP server for frontend
echo 🌐 Starting frontend server...
start "MVP AI Bot Frontend" python -m http.server 3000

echo.
echo 🎉 MVP AI Bot is now running!
echo.
echo 💡 Open your browser and go to: http://localhost:3000
echo 📊 Check system health at: http://localhost:3001/health
echo.
pause
