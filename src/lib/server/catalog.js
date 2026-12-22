import { products as seedProducts } from '@/data/products';
import { categories as seedCategories } from '@/data/categories';
import { seedArticles } from '@/data/articles';
import { listPublicProducts, findPublicProductBySlug } from '@/lib/server/products';
import { listCategories } from '@/lib/server/categories';
import {
  findPublicArticleBySlug,
  listPublicArticles,
  listPublicArticlesByCategory,
} from '@/lib/server/articles';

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

/** Published articles (from the admin panel), with a safe static fallback. */
export const getPublicArticles = () => {
  try {
    const list = listPublicArticles();
    if (Array.isArray(list) && list.length > 0) return list;
    return list;
  } catch (error) {
    console.error('Failed to load articles from database:', error);
    return seedArticles.map((article) => ({ ...article, published: true }));
  }
};

export const getPublicArticlesByCategory = (category) => {
  try {
    return listPublicArticlesByCategory(category);
  } catch (error) {
    console.error('Failed to load articles from database:', error);
    return seedArticles
      .filter((article) => article.category === category)
      .map((article) => ({ ...article, published: true }));
  }
};

export const getPublicArticle = (slug) => {
  try {
    return findPublicArticleBySlug(slug);
  } catch (error) {
    console.error('Failed to load article from database:', error);
    const fallback = seedArticles.find((article) => article.slug === slug);
    return fallback ? { ...fallback, published: true } : null;
  }
};

/** Related articles: same service first, then same category. */
export const getRelatedArticles = (article, limit = 3) => {
  if (!article) return [];
  const all = getPublicArticles().filter((item) => item.slug !== article.slug);
  const score = (item) =>
    (item.serviceSlug && item.serviceSlug === article.serviceSlug ? 4 : 0) +
    (item.category === article.category ? 2 : 0) +
    (item.tags || []).filter((tag) => (article.tags || []).includes(tag)).length;
  return all
    .map((item) => ({ item, value: score(item) }))
    .filter((entry) => entry.value > 0)
    .sort((a, b) => b.value - a.value)
    .slice(0, limit)
    .map((entry) => entry.item);
};

export const getArticlesForService = (service, limit = 3) => {
  if (!service) return [];
  const all = getPublicArticles();
  const exact = all.filter((article) => article.serviceSlug === service.slug);
  const sameCategory = all.filter(
    (article) =>
      article.category === service.category &&
      article.serviceSlug !== service.slug,
  );
  return [...exact, ...sameCategory].slice(0, limit);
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
