import { validateProductForm, hasErrors } from '@/lib/admin/validation';
import { getUploadedImageName } from '@/lib/server/products';

const MAX_PAYLOAD_BYTES = 200 * 1024;

/** Server-side validation for product create/update payloads. */
export const validateProductPayload = (
  payload,
  { products = [], id = null, mode = 'create', categories = null } = {},
) => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { formError: 'داده‌های محصول معتبر نیست.' };
  }

  let rawSize = 0;
  try {
    rawSize = Buffer.byteLength(JSON.stringify(payload), 'utf8');
  } catch {
    rawSize = MAX_PAYLOAD_BYTES + 1;
  }
  if (rawSize > MAX_PAYLOAD_BYTES) {
    return { formError: 'حجم اطلاعات ارسال‌شده بیش از حد مجاز است.' };
  }

  const images = Array.isArray(payload.images) ? payload.images : [];
  const normalizedImages = images.slice(0, 3).map((image) => ({
    id: String(image?.id || '').slice(0, 80),
    url: String(image?.url || ''),
    name: String(image?.name || 'تصویر محصول').slice(0, 180),
    size: Number(image?.size) || 0,
    type: String(image?.type || '').slice(0, 40),
  }));

  const values = {
    id: id || '',
    name: String(payload.name || '').trim(),
    nameLatin: String(payload.nameLatin || '').trim(),
    slug: String(payload.slug || '').trim(),
    brand: String(payload.brand || ''),
    category: String(payload.category || ''),
    price: payload.price === null || payload.price === undefined ? '' : String(payload.price),
    oldPrice:
      payload.oldPrice === null || payload.oldPrice === undefined ? '' : String(payload.oldPrice),
    inStock: Boolean(payload.inStock),
    featured: Boolean(payload.featured),
    isNew: Boolean(payload.isNew),
    archived: Boolean(payload.archived),
    art: String(payload.art || 'phone'),
    accent: String(payload.accent || '#8ea7c9'),
    tagline: String(payload.tagline || '').trim(),
    shortDescription: String(payload.shortDescription || '').trim(),
    description: String(payload.description || '').trim(),
    specs: Array.isArray(payload.specs)
      ? payload.specs.map((spec) => ({
          label: String(spec?.label || '').trim(),
          value: String(spec?.value || '').trim(),
        }))
      : [],
    colors: Array.isArray(payload.colors)
      ? payload.colors.map((color) => String(color || '').trim()).filter(Boolean)
      : [],
    images: normalizedImages,
  };

  const errors = validateProductForm(values, { products, mode, categories });

  if (!errors.images && normalizedImages.some((image) => !getUploadedImageName(image.url))) {
    errors.images = 'نشانی یکی از تصاویر معتبر نیست. تصاویر را دوباره بارگذاری کنید.';
  }

  if (hasErrors(errors)) return { errors, values };

  const accentOk = /^#[0-9a-fA-F]{3,8}$/.test(values.accent);
  return {
    values: {
      ...values,
      accent: accentOk ? values.accent : '#8ea7c9',
      art: values.art || 'phone',
      images: normalizedImages,
    },
  };
};
