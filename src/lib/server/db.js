import fs from 'node:fs';
import path from 'node:path';
import Database from 'better-sqlite3';
import { products as seedProducts } from '@/data/products';
import { categories as seedCategories } from '@/data/categories';
import { seedArticles } from '@/data/articles';
import { vpnContent, vpnPlans } from '@/data/vpn';

/**
 * Server-only SQLite storage for the admin catalog and sessions.
 *
 * DATA_DIR defaults to <project>/data. On hosting, point DATA_DIR (or
 * UPLOAD_DIR) to a persistent disk so products and images survive deploys.
 */

export const getDataDir = () => {
  const custom = process.env.DATA_DIR;
  return custom ? path.resolve(custom) : path.join(process.cwd(), 'data');
};

export const getUploadDir = () => {
  const custom = process.env.UPLOAD_DIR;
  const dir = custom ? path.resolve(custom) : path.join(getDataDir(), 'uploads');
  fs.mkdirSync(dir, { recursive: true });
  return dir;
};

const DB_FILE = path.join(getDataDir(), 'afsarpour.db');

const createSchema = (db) => {
  db.pragma('journal_mode = WAL');
  db.exec(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      name_latin TEXT NOT NULL DEFAULT '',
      brand TEXT NOT NULL DEFAULT '',
      category TEXT NOT NULL DEFAULT '',
      price INTEGER NOT NULL DEFAULT 0,
      old_price INTEGER,
      in_stock INTEGER NOT NULL DEFAULT 1,
      featured INTEGER NOT NULL DEFAULT 0,
      is_new INTEGER NOT NULL DEFAULT 0,
      archived INTEGER NOT NULL DEFAULT 0,
      art TEXT NOT NULL DEFAULT 'phone',
      accent TEXT NOT NULL DEFAULT '#8ea7c9',
      tagline TEXT NOT NULL DEFAULT '',
      short_description TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      specs TEXT NOT NULL DEFAULT '[]',
      colors TEXT NOT NULL DEFAULT '[]',
      images TEXT NOT NULL DEFAULT '[]',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS categories (
      slug TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      subtitle TEXT NOT NULL DEFAULT '',
      description TEXT NOT NULL DEFAULT '',
      icon TEXT NOT NULL DEFAULT 'Layers',
      art TEXT NOT NULL DEFAULT 'phone',
      sort_order INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS articles (
      id TEXT PRIMARY KEY,
      slug TEXT NOT NULL UNIQUE,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'hardware',
      service_slug TEXT NOT NULL DEFAULT '',
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      tags TEXT NOT NULL DEFAULT '[]',
      cover TEXT NOT NULL DEFAULT 'null',
      published INTEGER NOT NULL DEFAULT 1,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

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
      created_at INTEGER NOT NULL,
      FOREIGN KEY (admin_id) REFERENCES admin_users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS login_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      ip TEXT NOT NULL DEFAULT '',
      success INTEGER NOT NULL DEFAULT 0,
      created_at INTEGER NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
    CREATE INDEX IF NOT EXISTS idx_categories_sort ON categories(sort_order);
    CREATE INDEX IF NOT EXISTS idx_articles_slug ON articles(slug);
    CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);
    CREATE INDEX IF NOT EXISTS idx_sessions_expires ON sessions(expires_at);
    CREATE INDEX IF NOT EXISTS idx_attempts_created ON login_attempts(created_at);
  `);
};

const seedProductsIfEmpty = (db) => {
  const count = db.prepare('SELECT COUNT(*) AS total FROM products').get().total;
  if (count > 0) return;

  const now = new Date().toISOString();
  const insert = db.prepare(`
    INSERT INTO products (
      id, slug, name, name_latin, brand, category, price, old_price,
      in_stock, featured, is_new, archived, art, accent, tagline,
      short_description, description, specs, colors, images,
      sort_order, created_at, updated_at
    ) VALUES (
      @id, @slug, @name, @name_latin, @brand, @category, @price, @old_price,
      @in_stock, @featured, @is_new, 0, @art, @accent, @tagline,
      @short_description, @description, @specs, @colors, '[]',
      @sort_order, @created_at, @updated_at
    )
  `);

  const seedAll = db.transaction((items) => {
    items.forEach((item, index) => {
      insert.run({
        id: `seed-${item.slug}`,
        slug: item.slug,
        name: item.name,
        name_latin: item.nameLatin || '',
        brand: item.brand || '',
        category: item.category || '',
        price: Number(item.price) || 0,
        old_price: item.oldPrice === null || item.oldPrice === undefined ? null : Number(item.oldPrice),
        in_stock: item.inStock ? 1 : 0,
        featured: item.featured ? 1 : 0,
        is_new: item.isNew ? 1 : 0,
        art: item.art || 'phone',
        accent: item.accent || '#8ea7c9',
        tagline: item.tagline || '',
        short_description: item.shortDescription || '',
        description: item.description || '',
        specs: JSON.stringify(Array.isArray(item.specs) ? item.specs : []),
        colors: JSON.stringify(Array.isArray(item.colors) ? item.colors : []),
        sort_order: index,
        created_at: now,
        updated_at: now,
      });
    });
  });

  seedAll(seedProducts);
};

const seedCategoriesIfEmpty = (db) => {
  const count = db.prepare('SELECT COUNT(*) AS total FROM categories').get().total;
  if (count > 0) return;

  const now = new Date().toISOString();
  const insert = db.prepare(`
    INSERT INTO categories (
      slug, title, subtitle, description, icon, art, sort_order, created_at, updated_at
    ) VALUES (
      @slug, @title, @subtitle, @description, @icon, @art, @sort_order, @created_at, @updated_at
    )
  `);

  const seedAll = db.transaction((items) => {
    items.forEach((item, index) => {
      insert.run({
        slug: item.slug,
        title: item.title,
        subtitle: item.subtitle || '',
        description: item.description || '',
        icon: item.icon || 'Layers',
        art: item.art || 'phone',
        sort_order: index,
        created_at: now,
        updated_at: now,
      });
    });
  });

  seedAll(seedCategories);
};

const seedArticlesIfEmpty = (db) => {
  const count = db.prepare('SELECT COUNT(*) AS total FROM articles').get().total;
  if (count > 0) return;

  const now = Date.now();
  const insert = db.prepare(`
    INSERT INTO articles (
      id, slug, title, category, service_slug, excerpt, content, tags, cover,
      published, created_at, updated_at
    ) VALUES (
      @id, @slug, @title, @category, @service_slug, @excerpt, @content, @tags, 'null',
      1, @created_at, @updated_at
    )
  `);

  const seedAll = db.transaction((items) => {
    items.forEach((item, index) => {
      const stamp = new Date(now - index * 1000).toISOString();
      insert.run({
        id: `seed-art-${item.slug}`,
        slug: item.slug,
        title: item.title,
        category: item.category === 'software' ? 'software' : 'hardware',
        service_slug: item.serviceSlug || '',
        excerpt: item.excerpt || '',
        content: item.content || '',
        tags: JSON.stringify(Array.isArray(item.tags) ? item.tags : []),
        created_at: stamp,
        updated_at: stamp,
      });
    });
  });

  seedAll(seedArticles);
};

const seedVpnSettingsIfEmpty = (db) => {
  const row = db.prepare("SELECT key FROM settings WHERE key = 'vpn_page'").get();
  if (row) return;
  db.prepare('INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)').run(
    'vpn_page',
    JSON.stringify({ content: vpnContent, plans: vpnPlans }),
    new Date().toISOString(),
  );
};

export const getDb = () => {
  if (!globalThis.__afsarpourDb) {
    fs.mkdirSync(getDataDir(), { recursive: true });
    const db = new Database(DB_FILE);
    createSchema(db);
    seedProductsIfEmpty(db);
    seedCategoriesIfEmpty(db);
    seedArticlesIfEmpty(db);
    seedVpnSettingsIfEmpty(db);
    globalThis.__afsarpourDb = db;
  }
  return globalThis.__afsarpourDb;
};
