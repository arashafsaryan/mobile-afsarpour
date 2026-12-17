import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { getDb, getUploadDir } from '@/lib/server/db';

/** Server-side product repository backed by SQLite. */

const parseJson = (value, fallback) => {
  try {
    const parsed = JSON.parse(value);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
};

export const rowToProduct = (row) => {
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    nameLatin: row.name_latin || '',
    brand: row.brand || '',
    category: row.category || '',
    price: row.price,
    oldPrice: row.old_price === null || row.old_price === undefined ? null : row.old_price,
    inStock: Boolean(row.in_stock),
    featured: Boolean(row.featured),
    isNew: Boolean(row.is_new),
    archived: Boolean(row.archived),
    art: row.art || 'phone',
    accent: row.accent || '#8ea7c9',
    tagline: row.tagline || '',
    shortDescription: row.short_description || '',
    description: row.description || '',
    specs: parseJson(row.specs, []),
    colors: parseJson(row.colors, []),
    images: parseJson(row.images, []),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
};

/** Public storefront shape: adds safe defaults while keeping catalog fields. */
export const toPublicProduct = (product) => ({
  id: product.id,
  slug: product.slug,
  name: product.name,
  nameLatin: product.nameLatin,
  brand: product.brand,
  category: product.category,
  price: product.price,
  oldPrice: product.oldPrice,
  inStock: product.inStock,
  featured: product.featured,
  isNew: product.isNew,
  art: product.art,
  accent: product.accent,
  tagline: product.tagline,
  shortDescription: product.shortDescription,
  description: product.description,
  specs: product.specs,
  colors: product.colors,
  images: Array.isArray(product.images) ? product.images : [],
});

export const listAllProducts = () => {
  const rows = getDb().prepare('SELECT * FROM products ORDER BY sort_order ASC, created_at DESC').all();
  return rows.map(rowToProduct);
};

export const findProductById = (id) => {
  const row = getDb().prepare('SELECT * FROM products WHERE id = ?').get(id);
  return rowToProduct(row);
};

export const listPublicProducts = () => {
  const rows = getDb()
    .prepare('SELECT * FROM products WHERE archived = 0 ORDER BY sort_order ASC, created_at DESC')
    .all();
  return rows.map((row) => toPublicProduct(rowToProduct(row)));
};

export const findPublicProductBySlug = (slug) => {
  const row = getDb().prepare('SELECT * FROM products WHERE slug = ? AND archived = 0').get(slug);
  return row ? toPublicProduct(rowToProduct(row)) : null;
};

export const slugExists = (slug, exceptId = null) => {
  const row = exceptId
    ? getDb().prepare('SELECT id FROM products WHERE slug = ? AND id <> ?').get(slug, exceptId)
    : getDb().prepare('SELECT id FROM products WHERE slug = ?').get(slug);
  return Boolean(row);
};

const serializeProduct = (data) => ({
  slug: data.slug,
  name: data.name,
  name_latin: data.nameLatin || '',
  brand: data.brand,
  category: data.category,
  price: Math.trunc(Number(data.price) || 0),
  old_price: data.oldPrice === null || data.oldPrice === undefined ? null : Math.trunc(Number(data.oldPrice)),
  in_stock: data.inStock ? 1 : 0,
  featured: data.featured ? 1 : 0,
  is_new: data.isNew ? 1 : 0,
  archived: data.archived ? 1 : 0,
  art: data.art || 'phone',
  accent: data.accent || '#8ea7c9',
  tagline: data.tagline || '',
  short_description: data.shortDescription || '',
  description: data.description || '',
  specs: JSON.stringify(Array.isArray(data.specs) ? data.specs : []),
  colors: JSON.stringify(Array.isArray(data.colors) ? data.colors : []),
  images: JSON.stringify(Array.isArray(data.images) ? data.images.slice(0, 3) : []),
});

export const createProductRecord = (data) => {
  const db = getDb();
  const now = new Date().toISOString();
  const id = `prd-${Date.now().toString(36)}-${crypto.randomBytes(4).toString('hex')}`;
  const minOrder = db.prepare('SELECT MIN(sort_order) AS value FROM products').get().value;
  const sortOrder = (minOrder === null || minOrder === undefined ? 0 : minOrder) - 1;
  const row = serializeProduct({ ...data, archived: false });

  db.prepare(
    `INSERT INTO products (
      id, slug, name, name_latin, brand, category, price, old_price,
      in_stock, featured, is_new, archived, art, accent, tagline,
      short_description, description, specs, colors, images,
      sort_order, created_at, updated_at
    ) VALUES (
      @id, @slug, @name, @name_latin, @brand, @category, @price, @old_price,
      @in_stock, @featured, @is_new, @archived, @art, @accent, @tagline,
      @short_description, @description, @specs, @colors, @images,
      @sort_order, @created_at, @updated_at
    )`,
  ).run({ id, ...row, sort_order: sortOrder, created_at: now, updated_at: now });

  return findProductById(id);
};

export const updateProductRecord = (id, data) => {
  const db = getDb();
  const current = findProductById(id);
  if (!current) return null;
  const next = {
    ...current,
    ...data,
    archived: data.archived === undefined ? current.archived : Boolean(data.archived),
  };
  const row = serializeProduct(next);
  db.prepare(
    `UPDATE products SET
      slug = @slug, name = @name, name_latin = @name_latin, brand = @brand,
      category = @category, price = @price, old_price = @old_price,
      in_stock = @in_stock, featured = @featured, is_new = @is_new,
      archived = @archived, art = @art, accent = @accent, tagline = @tagline,
      short_description = @short_description, description = @description,
      specs = @specs, colors = @colors, images = @images, updated_at = @updated_at
     WHERE id = @id`,
  ).run({ id, ...row, updated_at: new Date().toISOString() });
  return findProductById(id);
};

export const deleteProductRecord = (id) => {
  const db = getDb();
  const result = db.prepare('DELETE FROM products WHERE id = ?').run(id);
  return result.changes > 0;
};

export const getUploadedImageName = (url) => {
  const match = /^\/api\/uploads\/([a-z0-9-]+\.(?:jpg|png|webp))$/.exec(String(url || ''));
  return match ? match[1] : null;
};

/** Removes uploaded files that are no longer referenced by any product. */
export const cleanupUnusedImages = (urls = []) => {
  const dir = getUploadDir();
  const db = getDb();
  const rows = db.prepare('SELECT images FROM products').all();
  const used = new Set();
  rows.forEach((row) => {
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
