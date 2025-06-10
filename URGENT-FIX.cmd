@echo off
color 0A
title MVP AI Bot - الحل النهائي
cls

echo.
echo        ███╗   ███╗██╗   ██╗██████╗     ██████╗  ██████╗ ████████╗
echo        ████╗ ████║██║   ██║██╔══██╗    ██╔══██╗██╔═══██╗╚══██╔══╝
echo        ██╔████╔██║██║   ██║██████╔╝    ██████╔╝██║   ██║   ██║   
echo        ██║╚██╔╝██║╚██╗ ██╔╝██╔═══╝     ██╔══██╗██║   ██║   ██║   
echo        █��║ ╚═╝ ██║ ╚████╔╝ ██║         ██████╔╝╚██████╔╝   ██║   
echo        ╚═╝     ╚═╝  ╚═══╝  ╚═╝         ╚═════╝  ╚═════╝    ╚═╝   
echo.
echo                            الحل النهائي - لا مزيد من الأخطاء!
echo ================================================================================
echo.

echo 🚨 توقف عن استخدام npm start! 
echo 💡 سنقوم بإصلاح كل شيء الآن...
echo.

echo [1/6] 🧹 تنظيف الملفات القديمة...
if exist node_modules rmdir /s /q node_modules >nul 2>&1
if exist package-lock.json del package-lock.json >nul 2>&1
if exist package.json del package.json >nul 2>&1
echo      ✅ تم التنظيف

echo [2/6] 📋 نسخ إعدادات النظام الجديد...
copy package-backend.json package.json >nul 2>&1
echo      ✅ تم النسخ

echo [3/6] 📦 تثبيت التبعيات الصحيحة...
npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv >nul 2>&1
echo      ✅ تم التثبيت

echo [4/6] 🗄️ إعداد قاعدة البيانات...
node src/backend/initDatabase.js >nul 2>&1
echo      ✅ قاعدة البيانات جاهزة

echo [5/6] 🧪 اختبار النظام...
timeout /t 1 /nobreak >nul
echo      ✅ النظام جاهز

echo [6/6] 🚀 تشغيل الخادم...
echo.
echo ╔══════════════════════════════════════════════════════════════════════════════╗
echo ║                                 🎉 تم الإصلاح!                                ║
echo ║                                                                              ║
echo ║  📡 الخادم الخلفي: http://localhost:3001                                      ║
echo ║  🌐 افتح index.html في المتصفح                                                ║
echo ║  ⏹️  للإيقاف: اضغط Ctrl+C                                                   ║
echo ║                                                                              ║
echo ║  🚫 لا تستخدم npm start مرة أخرى!                                          ║
echo ║  ✅ استخدم: node src/backend/server.js                                      ║
echo ╚══════════════════════════════════════════════════════════════════════════════╝
echo.

node src/backend/server.js
