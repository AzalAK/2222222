@echo off
echo بدء MVP AI Bot...

copy package-backend.json package.json
npm i express cors helmet compression express-rate-limit sqlite3 node-fetch dotenv
node src/backend/initDatabase.js
echo.
echo النظام جاهز! افتح index.html في المتصفح
node src/backend/server.js
