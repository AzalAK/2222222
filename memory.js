const Database = require('better-sqlite3');
const db = new Database('mvp_memory.db');

// إنشاء الجداول الأساسية
db.exec(`
  CREATE TABLE IF NOT EXISTS memory (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user TEXT,
    message TEXT,
    role TEXT,
    mood TEXT,
    intent TEXT,
    style TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

function saveMemory({ user, message, role, mood, intent, style }) {
  const stmt = db.prepare(`
    INSERT INTO memory (user, message, role, mood, intent, style)
    VALUES (?, ?, ?, ?, ?, ?)
  `);
  stmt.run(user, message, role, mood, intent, style);
}

function getRecentMemory(user, limit = 20) {
  const stmt = db.prepare(`
    SELECT * FROM memory WHERE user = ? ORDER BY created_at DESC LIMIT ?
  `);
  return stmt.all(user, limit);
}

module.exports = { saveMemory, getRecentMemory };
