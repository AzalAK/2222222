@echo off
echo 🚀 إعداد وتشغيل MVP AI Bot
echo ===========================

echo [1] إنشاء package.json صحيح...
echo {> package.json
echo   "name": "mvp-ai-bot-backend",>> package.json
echo   "version": "1.0.0",>> package.json
echo   "type": "module",>> package.json
echo   "main": "src/backend/server.js",>> package.json
echo   "scripts": {>> package.json
echo     "start": "node src/backend/server.js">> package.json
echo   }>> package.json
echo }>> package.json

echo ✅ تم إنشاء package.json

echo [2] تثبيت التبعيات...
npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv

echo [3] إعداد قاعدة البيانات...
node src/backend/initDatabase.js

echo [4] تشغيل الخادم...
echo ✅ الخادم سيعمل على: http://localhost:3001
echo 🌐 افتح index.html في المتصفح
echo.

node src/backend/server.js
