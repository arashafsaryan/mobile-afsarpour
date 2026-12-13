export const brands = [
  { slug: 'apple', title: 'Apple', titleFa: 'اپل', wordmark: 'Apple' },
  { slug: 'samsung', title: 'Samsung', titleFa: 'سامسونگ', wordmark: 'SAMSUNG' },
  { slug: 'xiaomi', title: 'Xiaomi', titleFa: 'شیائومی', wordmark: 'XIAOMI' },
  { slug: 'huawei', title: 'Huawei', titleFa: 'هوآوی', wordmark: 'HUAWEI' },
  { slug: 'honor', title: 'Honor', titleFa: 'آنر', wordmark: 'HONOR' },
  { slug: 'realme', title: 'Realme', titleFa: 'ریلمی', wordmark: 'realme' },
  { slug: 'anker', title: 'Anker', titleFa: 'انکر', wordmark: 'ANKER' },
  { slug: 'baseus', title: 'Baseus', titleFa: 'بیسوس', wordmark: 'BASEUS' },
  { slug: 'jbl', title: 'JBL', titleFa: 'جی‌بی‌ال', wordmark: 'JBL' },
];

export const getBrand = (slug) => brands.find((brand) => brand.slug === slug);
