import { products as seedProducts } from '@/data/products';
import { categories as seedCategories } from '@/data/categories';
import { listPublicProducts, findPublicProductBySlug } from '@/lib/server/products';
import { listCategories } from '@/lib/server/categories';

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

/** Categories, including any new category the admin added in the panel. */
export const getPublicCategories = () => {
  try {
    const list = listCategories();
    return Array.isArray(list) && list.length > 0 ? list : seedCategories;
  } catch (error) {
    console.error('Failed to load categories from database:', error);
    return seedCategories;
  }
};

export const getPublicCategory = (slug) =>
  getPublicCategories().find((category) => category.slug === slug) || null;

export const getRelatedCatalogProducts = (product, limit = 4) =>
  getPublicCatalog()
    .filter((item) => item.slug !== product.slug)
    .sort((a, b) => {
      const scoreA = (a.category === product.category ? 2 : 0) + (a.brand === product.brand ? 1 : 0);
      const scoreB = (b.category === product.category ? 2 : 0) + (b.brand === product.brand ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, limit);
