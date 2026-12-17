import crypto from 'node:crypto';
import { getDb } from '@/lib/server/db';

/**
 * Single-administrator authentication.
 * - Passwords are stored as salted scrypt hashes.
 * - Sessions are random tokens; only their SHA-256 hash is stored in SQLite.
 * - Login is rate limited per IP address.
 */

export const SESSION_COOKIE = 'afsarpour_admin_session';
export const SESSION_SHORT_MS = 12 * 60 * 60 * 1000; // 12 hours
export const SESSION_REMEMBER_MS = 30 * 24 * 60 * 60 * 1000; // 30 days
const SCRYPT_KEYLEN = 64;
const MAX_FAILED_ATTEMPTS = 5;
const ATTEMPT_WINDOW_MS = 15 * 60 * 1000;

export const hashPassword = (password) => {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(String(password), salt, SCRYPT_KEYLEN).toString('hex');
  return `scrypt$${salt}$${derived}`;
};

export const verifyPassword = (password, stored) => {
  try {
    const [scheme, salt, expectedHex] = String(stored || '').split('$');
    if (scheme !== 'scrypt' || !salt || !expectedHex) return false;
    const expected = Buffer.from(expectedHex, 'hex');
    const actual = crypto.scryptSync(String(password), salt, expected.length);
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
};

export const hashToken = (token) =>
  crypto.createHash('sha256').update(String(token)).digest('hex');

/**
 * Creates the admin account from env vars when the table is empty.
 * Set ADMIN_USERNAME and ADMIN_PASSWORD (or ADMIN_PASSWORD_HASH) on the host,
 * or run `npm run admin:create -- <username> <password>`.
 */
export const ensureAdminAccount = () => {
  const db = getDb();
  const existing = db.prepare('SELECT COUNT(*) AS total FROM admin_users').get().total;
  if (existing > 0) return;

  const username = String(process.env.ADMIN_USERNAME || '').trim();
  const password = String(process.env.ADMIN_PASSWORD || '');
  const passwordHash = String(process.env.ADMIN_PASSWORD_HASH || '');

  if (!username) return;
  if (!passwordHash && password.length < 8) return;

  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO admin_users (username, password_hash, created_at, updated_at)
     VALUES (?, ?, ?, ?)`,
  ).run(username.toLowerCase(), passwordHash || hashPassword(password), now, now);
};

export const authenticateAdmin = (username, password) => {
  ensureAdminAccount();
  const db = getDb();
  const normalized = String(username || '').trim().toLowerCase();
  const user = db.prepare('SELECT * FROM admin_users WHERE username = ?').get(normalized);
  if (!user) {
    // Run a dummy hash check to keep response timing similar for unknown usernames.
    verifyPassword(password, 'scrypt$00$00');
    return null;
  }
  if (!verifyPassword(password, user.password_hash)) return null;
  return { id: user.id, username: user.username };
};

export const createSession = (adminId, remember = false) => {
  const db = getDb();
  const now = Date.now();
  const ttl = remember ? SESSION_REMEMBER_MS : SESSION_SHORT_MS;
  const token = crypto.randomBytes(32).toString('base64url');
  db.prepare('DELETE FROM sessions WHERE expires_at <= ?').run(now);
  db.prepare(
    `INSERT INTO sessions (token_hash, admin_id, expires_at, created_at)
     VALUES (?, ?, ?, ?)`,
  ).run(hashToken(token), adminId, now + ttl, now);
  return { token, expiresAt: now + ttl, maxAgeSeconds: Math.floor(ttl / 1000) };
};

export const getSessionAdmin = (token) => {
  if (!token) return null;
  const db = getDb();
  const row = db
    .prepare(
      `SELECT u.id, u.username, s.expires_at
       FROM sessions s JOIN admin_users u ON u.id = s.admin_id
       WHERE s.token_hash = ?`,
    )
    .get(hashToken(token));
  if (!row) return null;
  if (row.expires_at <= Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
    return null;
  }
  return { id: row.id, username: row.username };
};

export const deleteSession = (token) => {
  if (!token) return;
  getDb().prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
};

export const getRequestIp = (request) => {
  const forwarded = request.headers.get('x-forwarded-for');
  if (forwarded) return forwarded.split(',')[0].trim();
  return request.headers.get('x-real-ip') || 'unknown';
};

export const isLoginBlocked = (ip) => {
  const db = getDb();
  const since = Date.now() - ATTEMPT_WINDOW_MS;
  const row = db
    .prepare(
      `SELECT COUNT(*) AS failures FROM login_attempts
       WHERE ip = ? AND success = 0 AND created_at > ?`,
    )
    .get(ip, since);
  return row.failures >= MAX_FAILED_ATTEMPTS;
};

export const recordLoginAttempt = (ip, success) => {
  const db = getDb();
  const now = Date.now();
  if (success) {
    db.prepare('DELETE FROM login_attempts WHERE ip = ? AND success = 0').run(ip);
  } else {
    db.prepare('INSERT INTO login_attempts (ip, success, created_at) VALUES (?, 0, ?)').run(ip, now);
    // Keep the table small.
    db.prepare('DELETE FROM login_attempts WHERE created_at < ?').run(now - 24 * 60 * 60 * 1000);
  }
};

export const isSecureRequest = (request) => {
  const forwardedProto = request.headers.get('x-forwarded-proto');
  if (forwardedProto) return forwardedProto.split(',')[0].trim() === 'https';
  try {
    return new URL(request.url).protocol === 'https:';
  } catch {
    return process.env.NODE_ENV === 'production';
  }
};
