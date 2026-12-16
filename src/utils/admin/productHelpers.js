import { HOMEPAGE_FEATURED_SLUGS } from '@/config/homepage';
import { normalizeText, toPersianDigits } from '@/utils/format';
import { normalizeDigits } from '@/utils/admin/formatPrice';

export const PRODUCT_LIMITS = {
  MAX_IMAGES: 3,
  MAX_IMAGE_BYTES: 5 * 1024 * 1024,
  MAX_SPECS: 20,
  MAX_COLORS: 12,
  PAGE_SIZE: 6,
};

export const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export const ALLOWED_IMAGE_EXTENSIONS = /\.(jpe?g|png|webp)$/i;

let imageSequence = 0;

export const createProductId = () => {
  const randomPart =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().slice(0, 8)
      : Math.random().toString(36).slice(2, 10);
  return `prd-${Date.now().toString(36)}-${randomPart}`;
};

/** ID for the 15 products that come from src/data/products.js. */
export const toSeedId = (slug) => `seed-${slug}`;

/** Suggested slug for a new product. The admin can edit it before saving. */
export const slugify = (value = '') =>
  normalizeDigits(String(value))
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

/** Converts any product-like object into the full admin model. */
export const normalizeProduct = (raw = {}) => {
  const slug = raw.slug ? String(raw.slug) : '';
  const images = Array.isArray(raw.images)
    ? raw.images.filter((image) => image && image.url).slice(0, PRODUCT_LIMITS.MAX_IMAGES)
    : [];

  return {
    id: raw.id || toSeedId(slug || createProductId()),
    slug,
    name: raw.name || '',
    nameLatin: raw.nameLatin || '',
    brand: raw.brand || '',
    category: raw.category || '',
    price: raw.price === null || raw.price === undefined || raw.price === '' ? 0 : Number(raw.price) || 0,
    oldPrice:
      raw.oldPrice === null || raw.oldPrice === undefined || raw.oldPrice === ''
        ? null
        : Number(raw.oldPrice) || null,
    inStock: raw.inStock !== false,
    featured: Boolean(raw.featured),
    isNew: Boolean(raw.isNew),
    archived: Boolean(raw.archived),
    art: raw.art || 'phone',
    accent: raw.accent || '#8ea7c9',
    tagline: raw.tagline || '',
    shortDescription: raw.shortDescription || '',
    description: raw.description || '',
    specs: Array.isArray(raw.specs)
      ? raw.specs.map((spec) => ({
          label: spec?.label ? String(spec.label) : '',
          value: spec?.value ? String(spec.value) : '',
        }))
      : [],
    colors: Array.isArray(raw.colors) ? raw.colors.map((color) => String(color)) : [],
    images,
  };
};

/** Default values for the "add product" form. */
export const createEmptyProduct = () => ({
  id: '',
  slug: '',
  name: '',
  nameLatin: '',
  brand: '',
  category: '',
  price: '',
  oldPrice: '',
  inStock: true,
  featured: false,
  isNew: false,
  archived: false,
  art: 'phone',
  accent: '#8ea7c9',
  tagline: '',
  shortDescription: '',
  description: '',
  specs: [{ label: '', value: '' }],
  colors: [],
  images: [],
});

/** Converts a saved product into editable form values. */
export const toFormValues = (product) =>
  normalizeProduct({
    ...product,
    price: product?.price ? String(product.price) : '',
    oldPrice: product?.oldPrice ? String(product.oldPrice) : '',
    specs:
      Array.isArray(product?.specs) && product.specs.length > 0
        ? product.specs.map((spec) => ({ ...spec }))
        : [{ label: '', value: '' }],
    colors: Array.isArray(product?.colors) ? [...product.colors] : [],
    images: Array.isArray(product?.images) ? [...product.images] : [],
  });

/** Creates a temporary in-browser preview entry. Nothing is uploaded. */
export const createImageEntry = (file) => {
  imageSequence += 1;
  return {
    id: `img-${Date.now().toString(36)}-${imageSequence}`,
    url: URL.createObjectURL(file),
    name: file.name,
    size: file.size,
    type: file.type,
  };
};

export const revokeImageEntry = (image) => {
  if (image?.url && String(image.url).startsWith('blob:')) {
    try {
      URL.revokeObjectURL(image.url);
    } catch {
      /* The browser already released the URL. */
    }
  }
};

export const getPrimaryImage = (product) =>
  Array.isArray(product?.images) && product.images.length > 0 ? product.images[0] : null;

export const getDiscountPercent = (price, oldPrice) => {
  const current = Number(price);
  const previous = Number(oldPrice);
  if (!current || !previous || previous <= current) return null;
  const percent = Math.round(((previous - current) / previous) * 100);
  return percent > 0 ? percent : null;
};

export const isHomepagePinned = (slug) => HOMEPAGE_FEATURED_SLUGS.includes(slug);

export const countProductsByCategory = (products = [], categories = []) => {
  const counts = new Map(categories.map((category) => [category.slug, 0]));
  products.forEach((product) => {
    if (counts.has(product.category)) {
      counts.set(product.category, counts.get(product.category) + 1);
    }
  });
  return categories.map((category) => ({
    ...category,
    count: counts.get(category.slug) || 0,
  }));
};

export const formatCount = (value) => toPersianDigits(Number(value) || 0);

export const matchesProductQuery = (product, rawQuery = '') => {
  const query = normalizeText(rawQuery);
  if (!query) return true;
  const haystack = normalizeText(
    [product.name, product.nameLatin, product.tagline, product.slug].filter(Boolean).join(' '),
  );
  return haystack.includes(query);
};
