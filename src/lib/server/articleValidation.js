import {
  ARTICLE_LIMITS,
  hasArticleErrors,
  validateArticleForm,
} from '@/lib/admin/articleValidation';
import { getUploadedImageName } from '@/lib/server/products';

const MAX_PAYLOAD_BYTES = 400 * 1024;

const normalizeTags = (tags) => {
  const list = Array.isArray(tags)
    ? tags
    : typeof tags === 'string'
      ? tags.split(/[،,\n]/)
      : [];
  const seen = new Set();
  const result = [];
  list.forEach((tag) => {
    const value = String(tag || '').trim();
    if (!value || seen.has(value)) return;
    seen.add(value);
    result.push(value);
  });
  return result.slice(0, ARTICLE_LIMITS.MAX_TAGS);
};

const normalizeCover = (cover) => {
  if (!cover || typeof cover !== 'object' || !cover.url) return null;
  return {
    id: String(cover.id || '').slice(0, 80),
    url: String(cover.url || ''),
    name: String(cover.name || 'تصویر مقاله').slice(0, 180),
    size: Number(cover.size) || 0,
    type: String(cover.type || '').slice(0, 40),
  };
};

/** Server-side validation for article create/update payloads. */
export const validateArticlePayload = (
  payload,
  { articles = [], id = null, mode = 'create', currentSlug = '' } = {},
) => {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { formError: 'داده‌های مقاله معتبر نیست.' };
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

  const rawSlug = String(payload.slug || '').trim().toLowerCase();
  const slug = rawSlug || (mode === 'edit' ? currentSlug : '');
  const cover = normalizeCover(payload.cover);

  const values = {
    id: id || '',
    title: String(payload.title || '').trim(),
    slug,
    category: String(payload.category || ''),
    serviceSlug: String(payload.serviceSlug || '').trim(),
    excerpt: String(payload.excerpt || '').trim(),
    content: String(payload.content || '').replace(/\r\n/g, '\n').trim(),
    tags: normalizeTags(payload.tags),
    cover,
    published: payload.published !== false,
  };

  const errors = validateArticleForm(values, { articles, mode });

  if (!errors.cover && cover && !getUploadedImageName(cover.url)) {
    errors.cover = 'نشانی تصویر کاور معتبر نیست. تصویر را دوباره بارگذاری کنید.';
  }

  if (hasArticleErrors(errors)) return { errors, values };
  return { values };
};
