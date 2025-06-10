@echo off
echo 🔥 الأوامر الصحيحة لتشغيل MVP AI Bot
echo ==========================================

echo [1] نسخ إعدادات النظام الجديد...
copy package-backend.json package.json

echo [2] تثبيت التبعيات...
npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv

echo [3] ��عداد قاعدة البيانات...
node src/backend/initDatabase.js

echo [4] تشغيل الخادم...
echo ✅ الخادم سيعمل على: http://localhost:3001
echo 🌐 افتح index.html في المتصفح
echo.

node src/backend/server.js
