import crypto from 'node:crypto';
import { getDb } from '@/lib/server/db';

/** Server-side category repository backed by SQLite. */

export const rowToCategory = (row) => {
  if (!row) return null;
  return {
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || '',
    description: row.description || '',
    icon: row.icon || 'Layers',
    art: row.art || 'phone',
  };
};

export const listCategories = () => {
  const rows = getDb()
    .prepare('SELECT * FROM categories ORDER BY sort_order ASC, created_at ASC')
    .all();
  return rows.map(rowToCategory);
};

export const findCategoryBySlug = (slug) => {
  const row = getDb().prepare('SELECT * FROM categories WHERE slug = ?').get(slug);
  return rowToCategory(row);
};

export const createCategoryRecord = (data) => {
  const db = getDb();
  const now = new Date().toISOString();
  const maxOrder = db.prepare('SELECT MAX(sort_order) AS value FROM categories').get().value;
  const sortOrder = (maxOrder === null || maxOrder === undefined ? 0 : maxOrder) + 1;
  const id = `cat-${crypto.randomBytes(4).toString('hex')}`;
  db.prepare(
    `INSERT INTO categories (
      slug, title, subtitle, description, icon, art, sort_order, created_at, updated_at
    ) VALUES (
      @slug, @title, @subtitle, @description, @icon, @art, @sort_order, @created_at, @updated_at
    )`,
  ).run({
    slug: data.slug,
    title: data.title,
    subtitle: data.subtitle || '',
    description: data.description || '',
    icon: data.icon || 'Layers',
    art: data.art || 'phone',
    sort_order: sortOrder,
    created_at: now,
    updated_at: now,
  });
  return { ...findCategoryBySlug(data.slug), id };
};
