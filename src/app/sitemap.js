import { site } from '@/config/site';
import { products } from '@/data/products';

export default function sitemap() {
  const base = site.url;
  const pages = ['', '/products', '/services', '/about', '/contact'].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.8,
  }));

  const productPages = products.map((product) => ({
    url: `${base}/products/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...pages, ...productPages];
}
