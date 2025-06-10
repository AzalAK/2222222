# 🚀 دليل إعداد وتشغيل MVP AI Bot

## 📋 المتطلبات

### 🔧 متطلبات النظام

- **Node.js** v18.0.0 أو أحدث
- **npm** v8.0.0 أو أحدث
- **متصفح حديث** (Chrome, Firefox, Safari, Edge)
- **مساحة تخزين** 100MB كحد أدنى

### 💾 متطلبات الذاكرة

- **RAM**: 512MB كحد أدنى، 1GB مُستحسن
- **CPU**: معالج واحد، معالجين مُستحسن

---

## 🛠️ إعداد النظام

### 1. 📥 تنزيل وإعداد المشروع

```bash
# استنساخ المشروع (إذا كان من Git)
git clone <repository-url>
cd mvp-ai-bot

# أو فك ضغط الملف إذا تم تحميله كـ ZIP
unzip mvp-ai-bot.zip
cd mvp-ai-bot
```

### 2. 📦 تثبيت التبعيات

```bash
# نسخ إعدادات package.json للخادم
cp package-backend.json package.json

# تثبيت التبعيات
npm install

# أو تثبيت سريع للتبعيات الأساسية
npm run install-deps
```

### 3. ⚙️ إعداد متغيرات البيئة

```bash
# نسخ ملف الإعدادات المثال
cp .env.example .env

# تحرير الإعدادات (اختياري)
nano .env
```

### 4. 🗄️ إعداد قاعدة البيانات

```bash
# تهيئة قاعدة البيانات
npm run init-db

# أو تشغيل مباشر
node src/backend/initDatabase.js
```

---

## 🚀 تشغيل النظام

### طريقة 1: التشغيل الكامل (مُوصى بها)

```bash
# بدء الخادم الخلفي
npm start

# أو
node src/backend/server.js
```

### طريقة 2: التطوير مع المراقبة

```bash
# تشغيل في وضع التطوير (إعادة تشغيل تلقائي)
npm run dev
```

### طريقة 3: التشغيل اليدوي

```bash
# تشغيل الخادم مباشرة
cd src/backend
node server.js
```

### 🌐 فتح الواجهة الأمامية

بعد تشغيل الخادم:

1. **افتح متصفحك**
2. **اذهب إلى**: `http://localhost:3000`
3. **أو افتح**: `index.html` مباشرة في المتصفح

---

## 🧪 اختبار النظام

### اختبار سريع

```bash
# اختبار حالة الخادم
curl http://localhost:3001/health

# اختبار رسالة AI
curl -X POST http://localhost:3001/api/message \
  -H "Content-Type: application/json" \
  -d '{"text": "مرحباً", "personality": "alpha"}'
```

### اختبار شامل

```bash
# تشغيل مجموعة اختبارات شاملة
npm test

# أو
node src/backend/test.js
```

---

## 🔧 استكشاف الأخطاء وإصلاحها

### المشاكل الشائعة

#### 1. **خطأ: "Cannot find module"**

```bash
# حل: إعادة تثبيت التبعيات
rm -rf node_modules package-lock.json
npm install
```

#### 2. **خطأ: "Port 3001 already in use"**

```bash
# حل: تغيير المنفذ
export PORT=3002
npm start

# أو قتل العملية المستخدمة للمنفذ
lsof -ti:3001 | xargs kill -9
```

#### 3. **خطأ: "Database locked"**

```bash
# حل: حذف قاعدة البيانات وإعادة إنشائها
rm -f data/mvp-ai-bot.db
npm run init-db
```

#### 4. **خطأ: "Failed to fetch"**

- تأكد من تشغيل الخادم الخلفي على المنفذ 3001
- تحقق من إعدادات الجدار الناري
- تأكد من الاتصال بالإنترنت

### سجلات النظام

```bash
# عرض سجلات الخادم
tail -f logs/server.log

# عرض سجلات قاعدة البيانات
tail -f logs/database.log

# تشغيل مع سجلات مفصلة
DEBUG=true npm start
```

---

## ⚙️ التخصيص والإعداد

### إعداد الشخصيات

يمكنك تخصيص الشخصيات الثلاث في ملف:

```
services/ai/responseEngine.js
```

### إعداد قاعدة البيانات

لتغيير مسار قاعدة البيانات:

```bash
# في ملف .env
DATABASE_PATH=./custom/path/database.db
```

### إعداد LLM خارجي

لاستخدام OpenAI أو مقدمي خدمة آخرين:

1. **احصل على API Key** من المقدم
2. **أضف في ملف .env**:
   ```
   OPENAI_API_KEY=your_api_key_here
   MOCK_LLM_RESPONSES=false
   ```
3. **أعد تشغيل الخادم**

---

## 📊 مراقبة النظام

### نقاط النهاية المفيدة

```bash
# حالة النظام
GET http://localhost:3001/health

# مقاييس الأداء
GET http://localhost:3001/api/metrics

# الجلسات النشطة
GET http://localhost:3001/api/sessions

# إعدادات النظام
GET http://localhost:3001/api/config
```

### مراقبة قاعدة البيانات

```bash
# إحصائيات قاعدة البيانات
node -e "
import('./src/backend/database.js').then(async (db) => {
  await db.default.initialize();
  const stats = await db.default.getStats();
  console.log(stats);
  await db.default.close();
});
"
```

---

## 🔒 الأمان والحماية

### إعدادات الأمان الأساسية

1. **تفعيل HTTPS** في الإنتاج:

   ```
   ENABLE_SECURITY=true
   ```

2. **تحديد معدل الطلبات**:

   ```
   RATE_LIMIT_MAX=50
   RATE_LIMIT_WINDOW=900000
   ```

3. **حماية API Keys**:
   - لا تضع API keys في الكود
   - استخدم متغيرات البيئة
   - احتفظ بـ .env آمناً

### النسخ الاحتياطية

```bash
# نسخة احتياطية من قاعدة البيانات
cp data/mvp-ai-bot.db backups/backup-$(date +%Y%m%d).db

# نسخة احتياطية تلقائية (أضف لـ crontab)
0 2 * * * cp /path/to/data/mvp-ai-bot.db /path/to/backups/backup-$(date +\%Y\%m\%d).db
```

---

## 🚀 النشر في الإنتاج

### إعداد الخادم

```bash
# تثبيت PM2 لإدارة العمليات
npm install -g pm2

# تشغيل مع PM2
pm2 start src/backend/server.js --name "mvp-ai-bot"

# حفظ إعدادات PM2
pm2 save
pm2 startup
```

### إعدادات الإنتاج

```bash
# متغيرات بيئة الإنتاج
export NODE_ENV=production
export PORT=80
export ENABLE_SECURITY=true
export DEBUG=false
```

### استخدام خادم ويب

```nginx
# إعداد Nginx
server {
    listen 80;
    server_name your-domain.com;

    # للواجهة الأمامية
    location / {
        root /path/to/mvp-ai-bot;
        index index.html;
    }

    # للخادم الخلفي
    location /api/ {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /health {
        proxy_pass http://localhost:3001;
    }
}
```

---

## 📞 الدعم والمساعدة

### الحصول على المساعدة

1. **تحقق من السجلات** أولاً
2. **راجع الوثائق** في README.md و USER_GUIDE.md
3. **جرب الاختبارات** لتحديد المشكلة
4. **ابحث في Issues** على GitHub

### معلومات مفيدة للدعم

عند طلب المساعدة، قدم:

- **إصدار Node.js**: `node --version`
- **إصدار npm**: `npm --version`
- **نظام التشغيل**: Windows/Mac/Linux
- **رسائل الخطأ** كاملة
- **خطوات إعادة الإنتاج**

---

## 🎉 التحقق من نجاح الإعداد

إذا رأيت هذه العلامات، فالنظام يعمل بنجاح:

✅ **الخادم يعمل**: رسالة "Server is ready to handle requests!"  
✅ **قاعدة البيانات جاهزة**: لا توجد أخطاء في السجلات  
✅ **الواجهة تفتح**: index.html يُحمل بدون أخطاء  
✅ **AI يرد**: رسائل المحادثة تعمل  
✅ **الاختبارات تنجح**: `npm test` ينجح

**🎊 مبروك! نظام MVP AI Bot جاهز للاستخدام!**
