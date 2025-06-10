@echo off
chcp 65001 >nul
echo.
echo 🤖 MVP AI Bot - النظام المتطور الجديد
echo ========================================
echo.

echo 🔍 فحص المتطلبات...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js غير مثبت. يرجى تثبيت Node.js أولاً
    echo 💡 تحميل من: https://nodejs.org
    pause
    exit /b 1
)

echo ✅ Node.js متوفر: 
node --version

echo.
echo 📦 إعداد المشروع الجديد...

REM Copy backend package.json
if exist package-backend.json (
    copy package-backend.json package.json >nul
    echo ✅ تم نسخ إعدادات المشروع
) else (
    echo ❌ ملف package-backend.json غير موجود
    echo 💡 تأكد من وجود جميع ملفات النظام الجديد
    pause
    exit /b 1
)

echo.
echo 📥 تثبيت التبعيات...
call npm install express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv

if errorlevel 1 (
    echo ❌ فشل في تثبيت التبعيات
    echo 💡 جرب: npm cache clean --force ثم أعد المحاولة
    pause
    exit /b 1
)

echo ✅ تم تثبيت التبعيات بنجاح

echo.
echo 🗄️ إعداد قاعدة البيانات...
node src/backend/initDatabase.js

if errorlevel 1 (
    echo ❌ فشل في إعداد قاعدة البيانات
    pause
    exit /b 1
)

echo ✅ تم إعداد قاعدة البيانات

echo.
echo 🧪 اختبار النظام...
timeout /t 2 /nobreak >nul

echo.
echo 🚀 تشغيل النظام...
echo.
echo 📡 سيتم تشغيل الخادم على: http://localhost:3001
echo 🌐 افتح المتصفح على: http://localhost:3000 (أو افتح index.html مباشرة)
echo.
echo ⏹️ للإيقاف: اضغط Ctrl+C
echo.

REM Start backend server
echo 🔥 بدء تشغيل الخادم الخلفي...
start "MVP AI Bot Backend" cmd /k "echo 🔥 MVP AI Bot Backend Server && echo 📡 Running on http://localhost:3001 && echo ⏹️ Press Ctrl+C to stop && node src/backend/server.js"

REM Wait for backend to start
echo ⏳ انتظار تشغيل الخادم...
timeout /t 5 /nobreak >nul

REM Test backend health
echo 🏥 فحص حالة الخادم...
curl -s http://localhost:3001/health >nul 2>&1
if errorlevel 1 (
    echo ⚠️ الخادم قد يحتاج وقت إضافي للتشغيل
) else (
    echo ✅ الخادم يعمل بنجاح
)

echo.
echo 🌐 لفتح الواجهة، يمكنك:
echo    1. فتح index.html مباشرة في المتصفح
echo    2. أو تشغيل خادم ويب بسيط للواجهة
echo.

REM Ask user if they want to start frontend server
set /p choice="هل تريد تشغيل خادم الواجهة تلقائياً؟ (y/n): "
if /i "%choice%"=="y" (
    echo 🌐 تشغيل خادم الواجهة...
    
    REM Try Python first
    python --version >nul 2>&1
    if not errorlevel 1 (
        start "MVP AI Bot Frontend" cmd /k "echo 🌐 MVP AI Bot Frontend && echo 📱 Open: http://localhost:3000 && echo ⏹️ Press Ctrl+C to stop && python -m http.server 3000"
        echo ✅ تم تشغيل خادم الواجهة على http://localhost:3000
    ) else (
        REM Try Node.js http-server
        npx http-server --version >nul 2>&1
        if not errorlevel 1 (
            start "MVP AI Bot Frontend" cmd /k "echo 🌐 MVP AI Bot Frontend && echo 📱 Open: http://localhost:3000 && echo ⏹️ Press Ctrl+C to stop && npx http-server . -p 3000"
            echo ✅ تم تشغيل خادم الواجهة على http://localhost:3000
        ) else (
            echo 💡 افتح index.html مباشرة في المتصفح
        )
    )
) else (
    echo 💡 افتح index.html مباشرة في المتصفح
)

echo.
echo 🎉 MVP AI Bot جاهز للاستخدام!
echo.
echo 📋 الروابط المفيدة:
echo    🏠 الصفحة الرئيسية: http://localhost:3000
echo    🏥 حالة النظام: http://localhost:3001/health
echo    📊 إحصائيات النظام: http://localhost:3001/api/metrics
echo    🧪 اختبار سريع: http://localhost:3001/api/test
echo.
echo 💡 لاختبار المحادثة مباشرة:
echo    curl -X POST http://localhost:3001/api/message -H "Content-Type: application/json" -d "{\"text\":\"مرحباً\",\"personality\":\"alpha\"}"
echo.

pause
