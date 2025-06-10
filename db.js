const Database = require('better-sqlite3');
const db = new Database('mvpbot.db');

// إنشاء جدول الذاكرة إذا ما موجود
db.prepare(`
  CREATE TABLE IF NOT EXISTS memory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    role TEXT,
    message TEXT,
    timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`).run();

// حفظ رسالة في الذاكرة
function logMessage(role, message) {
  db.prepare('INSERT INTO memory (role, message) VALUES (?, ?)').run(role, message);
}

// جلب آخر N رسالة من الذاكرة
function getRecentMessages(limit = 10) {
  return db.prepare(`
    SELECT role, message FROM memory
    ORDER BY id DESC
    LIMIT ?
  `).all(limit).reverse();
}

module.exports = { logMessage, getRecentMessages };
