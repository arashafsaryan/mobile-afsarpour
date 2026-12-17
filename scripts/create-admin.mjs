#!/usr/bin/env node
/**
 * Creates or updates the single admin account in the SQLite database.
 *
 * Usage:
 *   npm run admin:create -- <username> <password>
 *   npm run admin:create -- <username> <password> --update
 *
 * Requires a password of at least 8 characters. The password is hashed with
 * scrypt before it is stored; the plain password is never saved.
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';

const args = process.argv.slice(2).filter((arg) => arg !== '--update');
const update = process.argv.includes('--update');
const [username, password] = args;

if (!username || !password) {
  console.error('Usage: npm run admin:create -- <username> <password> [--update]');
  process.exit(1);
}
if (username.trim().length < 3) {
  console.error('Username must be at least 3 characters.');
  process.exit(1);
}
if (password.length < 8) {
  console.error('Password must be at least 8 characters.');
  process.exit(1);
}

const dataDir = process.env.DATA_DIR ? path.resolve(process.env.DATA_DIR) : path.join(process.cwd(), 'data');
fs.mkdirSync(dataDir, { recursive: true });
const db = new Database(path.join(dataDir, 'afsarpour.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS admin_users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    admin_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  );
`);

const salt = crypto.randomBytes(16).toString('hex');
const derived = crypto.scryptSync(password, salt, 64).toString('hex');
const hash = `scrypt$${salt}$${derived}`;
const now = new Date().toISOString();
const normalized = username.trim().toLowerCase();
const existing = db.prepare('SELECT id FROM admin_users WHERE username = ?').get(normalized);

if (existing && !update) {
  console.error(`Admin "${normalized}" already exists. Add --update to replace its password.`);
  process.exit(1);
}

if (existing) {
  db.prepare('UPDATE admin_users SET password_hash = ?, updated_at = ? WHERE id = ?').run(hash, now, existing.id);
  db.prepare('DELETE FROM sessions').run();
  console.log(`Password updated for "${normalized}". Existing sessions were cleared.`);
} else {
  db.prepare('INSERT INTO admin_users (username, password_hash, created_at, updated_at) VALUES (?, ?, ?, ?)').run(
    normalized,
    hash,
    now,
    now,
  );
  console.log(`Admin account "${normalized}" created.`);
}
db.close();
