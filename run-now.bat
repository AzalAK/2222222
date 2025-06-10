@echo off
echo 🚀 تشغيل MVP AI Bot الجديد فوراً
echo ===================================

cd /d "%~dp0"

echo 📦 إعداد النظام...
copy package-backend.json package.json >nul 2>&1

echo 📥 تثبيت التبعيات...
call npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv >nul 2>&1

echo 🗄️ إعداد قاعدة البيانات...
call node src/backend/initDatabase.js

echo 🔥 تشغيل الخادم...
echo.
echo ✅ النظام جاهز! افتح index.html في المتصفح
echo 📡 الخادم على: http://localhost:3001
echo.

call node src/backend/server.js
