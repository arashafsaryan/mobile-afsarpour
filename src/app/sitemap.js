import { site } from '@/config/site';
import { getPublicCatalog } from '@/lib/server/catalog';

export const dynamic = 'force-dynamic';

export default function sitemap() {
  const base = site.url;
  const now = new Date();
  const pages = ['', '/products', '/vpn', '/services', '/about', '/contact'].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  const productPages = getPublicCatalog().map((product) => ({
    url: `${base}/products/${product.slug}`,
    lastModified: product.updatedAt ? new Date(product.updatedAt) : now,
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  return [...pages, ...productPages];
}
