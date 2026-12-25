import { products as seedProducts } from '@/data/products';
import { categories as defaultCategories } from '@/data/categories';
import { services, softwareServices } from '@/data/services';
import { brands } from '@/data/brands';
import { site } from '@/config/site';
import { normalizeText } from '@/utils/format';
import { ARTICLE_CATEGORY_LABELS } from '@/utils/articleContent';

/** Builds the flat search index from the given catalog, articles and static site content. */
export const buildSearchIndex = (
  products = seedProducts,
  categories = defaultCategories,
  articles = [],
  info = {},
) => [
  ...products.map((product) => ({
    id: `product-${product.slug}`,
    type: 'product',
    group: 'محصولات',
    title: product.name,
    subtitle: `${brands.find((b) => b.slug === product.brand)?.titleFa || ''} · ${
      categories.find((c) => c.slug === product.category)?.title || ''
    }`,
    keywords: [product.nameLatin, product.name, product.tagline],
    href: `/products/${product.slug}`,
    meta: 'product',
  })),
  ...categories.map((category) => ({
    id: `category-${category.slug}`,
    type: 'category',
    group: 'دسته‌بندی‌ها',
    title: category.title,
    subtitle: category.subtitle,
    keywords: [category.title, category.subtitle, category.description],
    href: `/products?category=${category.slug}`,
    meta: 'category',
  })),
  ...(Array.isArray(articles) ? articles : []).map((article) => ({
    id: `article-${article.slug}`,
    type: 'article',
    group: 'مقالات',
    title: article.title,
    subtitle: `${ARTICLE_CATEGORY_LABELS[article.category] || 'مقاله'} · ${article.excerpt}`,
    keywords: [
      article.title,
      article.excerpt,
      ...(article.tags || []),
      ARTICLE_CATEGORY_LABELS[article.category],
      article.content,
    ],
    href: `/articles/${article.slug}`,
    meta: 'article',
  })),
  ...[...services, ...softwareServices].map((service) => ({
    id: `service-${service.slug}`,
    type: 'service',
    group: 'خدمات',
    title: service.title,
    subtitle: service.summary,
    keywords: [service.title, service.summary, service.detail],
    href: `/services#${service.slug}`,
    meta: 'service',
  })),
  {
    id: 'page-vpn',
    type: 'page',
    group: 'صفحات',
    title: 'خرید فیلترشکن',
    subtitle: 'V2Ray و WireGuard · از ۱۰ گیگ تا نامحدود',
    keywords: ['فیلترشکن', 'فیلتر شکن', 'vpn', 'v2ray', 'wireguard', 'وی پی ان'],
    href: '/vpn',
    meta: 'page',
  },
  {
    id: 'page-contact',
    type: 'page',
    group: 'صفحات',
    title: 'تماس با ما',
    subtitle: `${info.address || site.address} · ${info.phone || site.phoneDisplay}`,
    keywords: ['تماس', 'شماره', 'آدرس', 'واتساپ', 'روبیکا', 'دهدشت'],
    href: '/contact',
    meta: 'page',
  },
  {
    id: 'page-about',
    type: 'page',
    group: 'صفحات',
    title: 'درباره موبایل افسرپور',
    subtitle: `${info.owner || site.owner} · ${info.city || site.city}`,
    keywords: ['درباره', 'افسرپور', 'فروشگاه', 'احمدرضا'],
    href: '/about',
    meta: 'page',
  },
];

export const searchIndex = buildSearchIndex();

const scoreItem = (item, query) => {
  const title = normalizeText(item.title);
  const keywords = normalizeText(item.keywords.join(' '));
  if (title === query) return 100;
  if (title.startsWith(query)) return 80;
  if (title.includes(query)) return 60;
  if (keywords.includes(query)) return 30;
  return 0;
};

export const searchLocal = (rawQuery, limit = 8, index = searchIndex) => {
  const query = normalizeText(rawQuery);
  if (!query) return [];
  return index
    .map((item) => ({ ...item, score: scoreItem(item, query) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
};

export const searchSuggestions = [
  'آب خوردگی',
  'باتری',
  'فلش',
  'آیفون',
  'شارژر',
  'تعمیرات',
];
