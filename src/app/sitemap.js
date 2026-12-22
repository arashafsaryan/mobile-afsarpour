import { site } from '@/config/site';
import { getPublicArticles, getPublicCatalog } from '@/lib/server/catalog';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  const base = site.url;
  const now = new Date();
  const pages = ['', '/products', '/vpn', '/services', '/articles', '/about', '/contact'].map(
    (path) => ({
      url: `${base}${path}`,
      lastModified: now,
      changeFrequency: path === '' ? 'weekly' : 'monthly',
      priority: path === '' ? 1 : path === '/articles' ? 0.85 : 0.8,
    }),
  );

  const productPages = getPublicCatalog().map((product) => ({
    url: `${base}/products/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const articlePages = getPublicArticles().map((article) => ({
    url: `${base}/articles/${article.slug}`,
    lastModified: article.updatedAt ? new Date(article.updatedAt) : now,
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...pages, ...productPages, ...articlePages];
}
