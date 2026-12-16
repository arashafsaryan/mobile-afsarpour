import { products as seedProducts } from '@/data/products';
import { clearMockSession } from '@/lib/admin/auth';
import {
  createProductId,
  normalizeProduct,
  revokeImageEntry,
  toSeedId,
} from '@/utils/admin/productHelpers';

/**
 * TEMPORARY FRONTEND DATA SOURCE (development preview only).
 *
 * - Seeds from the real catalog in src/data/products.js, without changing it.
 * - Keeps product fields in localStorage so the dashboard can be previewed.
 * - Keeps selected image previews in memory only (blob URLs are temporary).
 *
 * Replace this module with server-side PostgreSQL access later. Components
 * and hooks only use the exported async functions, so the UI stays the same.
 */
const STORAGE_KEY = 'afsarpour_admin_catalog_v1';
const NETWORK_DELAY = 140;

const imageStore = new Map();
let memoryCatalog = null;

const wait = (ms = NETWORK_DELAY) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

const getStorage = () => {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

const buildSeedCatalog = () =>
  seedProducts.map((product) =>
    normalizeProduct({
      ...product,
      id: toSeedId(product.slug),
      archived: false,
    }),
  );

const readPersistedCatalog = () => {
  const storage = getStorage();
  if (!storage) return null;
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return null;
    return parsed.map((item) => normalizeProduct({ ...item, images: [] }));
  } catch {
    return null;
  }
};

const loadCatalog = () => {
  const persisted = readPersistedCatalog();
  if (persisted) {
    memoryCatalog = persisted;
    return persisted;
  }
  if (!memoryCatalog) {
    memoryCatalog = buildSeedCatalog();
  }
  return memoryCatalog;
};

const writePersistedCatalog = (catalog) => {
  memoryCatalog = catalog;
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.setItem(
      STORAGE_KEY,
      JSON.stringify(catalog.map(({ images, ...rest }) => rest)),
    );
  } catch {
    /* Storage may be full or blocked. The in-memory catalog still works. */
  }
};

const withImages = (product) => ({
  ...product,
  images: imageStore.get(product.id) || [],
});

const replaceInCatalog = (id, updater) => {
  const catalog = loadCatalog();
  const index = catalog.findIndex((product) => product.id === id);
  if (index < 0) return null;
  const current = withImages(catalog[index]);
  const next = normalizeProduct({ ...updater(current), id });
  const nextCatalog = [...catalog];
  nextCatalog[index] = next;
  writePersistedCatalog(nextCatalog);
  return withImages(next);
};

export const productService = {
  async listProducts() {
    await wait();
    return loadCatalog().map(withImages);
  },

  async getProductById(id) {
    await wait(60);
    const product = loadCatalog().find((item) => item.id === id);
    return product ? withImages(product) : null;
  },

  async createProduct(payload) {
    await wait();
    const id = createProductId();
    const images = Array.isArray(payload.images) ? [...payload.images] : [];
    const created = normalizeProduct({
      ...payload,
      id,
      archived: false,
      images: [],
    });
    const catalog = loadCatalog();
    writePersistedCatalog([created, ...catalog]);
    imageStore.set(id, images);
    return withImages(created);
  },

  async updateProduct(id, payload) {
    await wait();
    if (Array.isArray(payload.images)) {
      imageStore.set(id, [...payload.images]);
    }
    const updated = replaceInCatalog(id, (current) => ({
      ...current,
      ...payload,
      id,
      archived: payload.archived ?? current.archived,
    }));
    if (!updated) throw new Error('Product not found');
    return updated;
  },

  async archiveProduct(id) {
    await wait(100);
    const updated = replaceInCatalog(id, (current) => ({ ...current, archived: true }));
    if (!updated) throw new Error('Product not found');
    return updated;
  },

  async restoreProduct(id) {
    await wait(100);
    const updated = replaceInCatalog(id, (current) => ({ ...current, archived: false }));
    if (!updated) throw new Error('Product not found');
    return updated;
  },

  async deleteProduct(id) {
    await wait(100);
    const catalog = loadCatalog();
    const target = catalog.find((product) => product.id === id);
    if (!target) throw new Error('Product not found');
    const removedImages = imageStore.get(id) || [];
    removedImages.forEach(revokeImageEntry);
    imageStore.delete(id);
    writePersistedCatalog(catalog.filter((product) => product.id !== id));
    return { id };
  },
};
