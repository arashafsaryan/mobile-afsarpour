import { products as seedProducts } from '@/data/products';
import { listPublicProducts, findPublicProductBySlug } from '@/lib/server/products';

/** Public storefront catalog read from SQLite, with a safe static fallback. */
export const getPublicCatalog = () => {
  try {
    const list = listPublicProducts();
    if (Array.isArray(list) && list.length > 0) return list;
    // An empty catalog can be intentional (all archived), so only fall back on error below.
    return list;
  } catch (error) {
    console.error('Failed to load catalog from database:', error);
    return seedProducts;
  }
};

export const getPublicCatalogProduct = (slug) => {
  try {
    return findPublicProductBySlug(slug);
  } catch (error) {
    console.error('Failed to load product from database:', error);
    const fallback = seedProducts.find((item) => item.slug === slug);
    return fallback || null;
  }
};

export const getRelatedCatalogProducts = (product, limit = 4) =>
  getPublicCatalog()
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => {
      const scoreA = (a.category === product.category ? 2 : 0) + (a.brand === product.brand ? 1 : 0);
      const scoreB = (b.category === product.category ? 2 : 0) + (b.brand === product.brand ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, limit);
