import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getDb, getUploadDir } from '@/lib/server/db';
import { getUploadedImageName } from '@/lib/server/products';

/** Server-side article repository backed by SQLite. */

const parseJson = (value, fallback) => {
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

export const rowToArticle = (row) => {
  if (!row) return null;
  const cover = row.cover ? parseJson(row.cover, null) : null;
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    category: row.category === 'software' ? 'software' : 'hardware',
    serviceSlug: row.service_slug || '',
    excerpt: row.excerpt || '',
    content: row.content || '',
    tags: parseJson(row.tags, []),
    cover: cover && cover.url ? cover : null,
    published: Boolean(row.published),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};

export const toPublicArticle = (article) => ({
  id: article.id,
  slug: article.slug,
  title: article.title,
  category: article.category,
  serviceSlug: article.serviceSlug,
  excerpt: article.excerpt,
  content: article.content,
  tags: article.tags,
  cover: article.cover,
  published: article.published,
  createdAt: article.createdAt,
  updatedAt: article.updatedAt,
});

export const listAllArticles = () => {
  const rows = getDb()
    .prepare('SELECT * FROM articles ORDER BY created_at DESC, rowid DESC')
    .all();
  return rows.map(rowToArticle);
};

export const listPublicArticles = () => {
  const rows = getDb()
    .prepare('SELECT * FROM articles WHERE published = 1 ORDER BY created_at DESC, rowid DESC')
    .all();
  return rows.map((row) => toPublicArticle(rowToArticle(row)));
};

export const listPublicArticlesByCategory = (category) => {
  const rows = getDb()
    .prepare(
      `SELECT * FROM articles
       WHERE published = 1 AND category = ?
       ORDER BY created_at DESC, rowid DESC`,
    )
    .all(category);
  return rows.map((row) => toPublicArticle(rowToArticle(row)));
};

export const findArticleById = (id) => {
  const row = getDb().prepare('SELECT * FROM articles WHERE id = ?').get(id);
  return rowToArticle(row);
};

export const findPublicArticleBySlug = (slug) => {
  const row = getDb()
    .prepare('SELECT * FROM articles WHERE slug = ? AND published = 1')
    .get(slug);
  return row ? toPublicArticle(rowToArticle(row)) : null;
};

export const articleSlugExists = (slug, exceptId = null) => {
  const row = exceptId
    ? getDb().prepare('SELECT id FROM articles WHERE slug = ? AND id <> ?').get(slug, exceptId)
    : getDb().prepare('SELECT id FROM articles WHERE slug = ?').get(slug);
  return Boolean(row);
};

const uniqueSlug = (base, exceptId = null) => {
  let slug = base;
  let counter = 1;
  while (articleSlugExists(slug, exceptId)) {
    counter += 1;
    slug = `${base}-${counter}`;
  }
  return slug;
};

const serializeArticle = (data) => ({
  title: data.title,
  category: data.category === 'software' ? 'software' : 'hardware',
  service_slug: data.serviceSlug || '',
  excerpt: data.excerpt || '',
  content: data.content || '',
  tags: JSON.stringify(Array.isArray(data.tags) ? data.tags : []),
  cover: JSON.stringify(data.cover && data.cover.url ? data.cover : null),
  published: data.published === false ? 0 : 1,
});

export const createArticleRecord = (data) => {
  const db = getDb();
  const now = new Date().toISOString();
  const id = `art-${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;
  const baseSlug = String(data.slug || '').trim().toLowerCase() || `article-${Date.now().toString(36)}`;
  const slug = uniqueSlug(baseSlug);
  const row = serializeArticle(data);

  db.prepare(
    `INSERT INTO articles (
      id, slug, title, category, service_slug, excerpt, content, tags, cover,
      published, created_at, updated_at
    ) VALUES (
      @id, @slug, @title, @category, @service_slug, @excerpt, @content, @tags, @cover,
      @published, @created_at, @updated_at
    )`,
  ).run({ id, slug, ...row, created_at: now, updated_at: now });

  return findArticleById(id);
};

export const updateArticleRecord = (id, data) => {
  const db = getDb();
  const current = findArticleById(id);
  if (!current) return null;
  const next = { ...current, ...data };
  const row = serializeArticle(next);
  const baseSlug =
    String(data.slug || '').trim().toLowerCase() || current.slug;
  const slug =
    baseSlug === current.slug ? current.slug : uniqueSlug(baseSlug, id);

  db.prepare(
    `UPDATE articles SET
      slug = @slug, title = @title, category = @category, service_slug = @service_slug,
      excerpt = @excerpt, content = @content, tags = @tags, cover = @cover,
      published = @published, updated_at = @updated_at
     WHERE id = @id`,
  ).run({ id, slug, ...row, updated_at: new Date().toISOString() });

  return findArticleById(id);
};

export const deleteArticleRecord = (id) => {
  const db = getDb();
  const result = db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  return result.changes > 0;
};

/** Removes uploaded cover files that neither articles nor products use anymore. */
export const cleanupUnusedArticleCovers = (urls = []) => {
  const dir = getUploadDir();
  const db = getDb();
  const used = new Set();

  db.prepare('SELECT cover FROM articles').all().forEach((row) => {
    const cover = row.cover ? parseJson(row.cover, null) : null;
    const name = getUploadedImageName(cover?.url);
    if (name) used.add(name);
  });

  db.prepare('SELECT images FROM products').all().forEach((row) => {
    parseJson(row.images, []).forEach((image) => {
      const name = getUploadedImageName(image?.url);
      if (name) used.add(name);
    });
  });

  urls.forEach((url) => {
    const name = getUploadedImageName(url);
    if (!name || used.has(name)) return;
    try {
      fs.unlinkSync(path.join(dir, name));
    } catch {
      /* File may already be gone. */
    }
  });
};
