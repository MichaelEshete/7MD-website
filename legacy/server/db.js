'use strict';
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

function open(dataDir) {
  fs.mkdirSync(dataDir, { recursive: true });
  const db = new Database(path.join(dataDir, 'enquiries.db'));
  db.pragma('journal_mode = WAL');
  db.pragma('busy_timeout = 5000');
  db.exec(`
    CREATE TABLE IF NOT EXISTS enquiries (
      id          INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at  TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ','now')),
      name        TEXT    NOT NULL,
      org         TEXT,
      email       TEXT    NOT NULL,
      interest    TEXT    NOT NULL,
      message     TEXT    NOT NULL,
      page        TEXT,
      ip          TEXT,
      user_agent  TEXT,
      status      TEXT    NOT NULL DEFAULT 'new' CHECK (status IN ('new','replied','archived')),
      notified    INTEGER NOT NULL DEFAULT 0
    );
    CREATE INDEX IF NOT EXISTS enquiries_created ON enquiries(created_at DESC);
  `);

  // Shared filter: optional status, optional text search over the visible fields.
  const WHERE = `WHERE (@status IS NULL OR status = @status)
                   AND (@q IS NULL OR name LIKE @q ESCAPE '\\' OR org LIKE @q ESCAPE '\\'
                        OR email LIKE @q ESCAPE '\\' OR message LIKE @q ESCAPE '\\')`;

  const stmts = {
    insert: db.prepare(`INSERT INTO enquiries (name, org, email, interest, message, page, ip, user_agent)
                        VALUES (@name, @org, @email, @interest, @message, @page, @ip, @user_agent)`),
    markNotified: db.prepare('UPDATE enquiries SET notified = 1 WHERE id = ?'),
    list: db.prepare(`SELECT * FROM enquiries ${WHERE} ORDER BY id DESC LIMIT @limit OFFSET @offset`),
    total: db.prepare(`SELECT COUNT(*) AS n FROM enquiries ${WHERE}`),
    count: db.prepare('SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status'),
    all: db.prepare('SELECT * FROM enquiries ORDER BY id DESC'),
    setStatus: db.prepare('UPDATE enquiries SET status = ? WHERE id = ?'),
    remove: db.prepare('DELETE FROM enquiries WHERE id = ?'),
    scrub: db.prepare(`UPDATE enquiries SET ip = NULL, user_agent = NULL
                       WHERE (ip IS NOT NULL OR user_agent IS NOT NULL)
                         AND created_at < strftime('%Y-%m-%dT%H:%M:%SZ', 'now', ?)`),
  };

  function filter({ status = null, q = '' } = {}) {
    const term = String(q || '').trim();
    return { status, q: term ? '%' + term.replace(/[\\%_]/g, (c) => '\\' + c) + '%' : null };
  }

  return {
    raw: db,
    insert: (row) => Number(stmts.insert.run(row).lastInsertRowid),
    markNotified: (id) => stmts.markNotified.run(id),
    list: ({ status = null, q = '', limit = 100, offset = 0 } = {}) =>
      stmts.list.all({ ...filter({ status, q }), limit, offset }),
    total: ({ status = null, q = '' } = {}) => stmts.total.get(filter({ status, q })).n,
    counts: () => Object.fromEntries(stmts.count.all().map((r) => [r.status, r.n])),
    all: () => stmts.all.all(),
    setStatus: (id, status) => stmts.setStatus.run(status, id).changes,
    remove: (id) => stmts.remove.run(id).changes,
    // Erase IP and browser details from enquiries older than `days` days. Returns rows changed.
    scrubOlderThan: (days) => stmts.scrub.run(`-${Math.floor(days)} days`).changes,
    close: () => db.close(),
  };
}

module.exports = { open };
