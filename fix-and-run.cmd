@echo off
chcp 65001 >nul
cls
echo.
echo 🔥 MVP AI Bot - إصلاح فوري وتشغيل
echo =====================================
echo.

echo ⚠️  توقف عن استخدام npm start ⚠️
echo 💡 سنقوم بتشغيل النظام الجديد المتطور
echo.

echo 🧹 تنظيف النظام القديم...
if exist node_modules (
    echo    - حذف node_modules القديم...
    rmdir /s /q node_modules
)

if exist package-lock.json (
    echo    - حذف package-lock.json القديم...
    del package-lock.json
)

echo ✅ تم التنظيف

echo.
echo 📦 إعداد النظام الجديد...

REM Copy new package.json
copy package-backend.json package.json
echo ✅ تم نسخ إعدادات النظام الجديد

echo.
echo 📥 تثبيت التبعيات الصحيحة...
npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv

echo.
echo 🗄️ إعداد قاعدة البيانات...
node src/backend/initDatabase.js

echo.
echo 🎉 النظام جاهز! تشغيل الخادم...
echo.
echo 📡 الخادم سيعمل على: http://localhost:3001
echo 🌐 افتح index.html في المتصفح بعد تشغيل الخادم
echo.
echo ⏹️  للإيقاف: اضغط Ctrl+C
echo.
echo 🚀 بدء التشغيل...

node src/backend/server.js

pause
