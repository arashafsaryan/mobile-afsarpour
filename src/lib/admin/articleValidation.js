import { services, softwareServices } from '@/data/services';
import { ARTICLE_CATEGORY_SLUGS } from '@/utils/articleContent';

export const ARTICLE_LIMITS = {
  MAX_TITLE: 120,
  MAX_SLUG: 80,
  MAX_EXCERPT: 320,
  MAX_CONTENT: 30000,
  MAX_TAGS: 12,
  MAX_COVER_BYTES: 5 * 1024 * 1024,
};

export const ARTICLE_CATEGORY_OPTIONS = [
  { value: 'hardware', label: 'سخت‌افزار' },
  { value: 'software', label: 'نرم‌افزار' },
];

export const getServiceOptions = (category = '') => {
  const list =
    category === 'hardware'
      ? services
      : category === 'software'
        ? softwareServices
        : [
            ...services.map((service) => ({ ...service, _group: 'سخت‌افزار' })),
            ...softwareServices.map((service) => ({ ...service, _group: 'نرم‌افزار' })),
          ];
  return list.map((service) => ({
    value: service.slug,
    label: service._group ? `${service._group} · ${service.title}` : service.title,
  }));
};

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const hasArticleErrors = (errors = {}) =>
  Object.values(errors).some((message) => Boolean(message));

/** Validates the article form on both the admin page and the API. */
export const validateArticleForm = (
  values = {},
  { articles = [], mode = 'create' } = {},
) => {
  const errors = {};
  const title = String(values.title || '').trim();
  const slug = String(values.slug || '').trim().toLowerCase();
  const category = String(values.category || '');
  const serviceSlug = String(values.serviceSlug || '').trim();
  const excerpt = String(values.excerpt || '').trim();
  const content = String(values.content || '').trim();
  const tags = Array.isArray(values.tags) ? values.tags : [];

  if (!title) {
    errors.title = 'عنوان مقاله را وارد کنید.';
  } else if (title.length < 3) {
    errors.title = 'عنوان مقاله باید حداقل ۳ نویسه باشد.';
  } else if (title.length > ARTICLE_LIMITS.MAX_TITLE) {
    errors.title = `عنوان مقاله نباید بیشتر از ${ARTICLE_LIMITS.MAX_TITLE} نویسه باشد.`;
  }

  if (!category || !ARTICLE_CATEGORY_SLUGS.includes(category)) {
    errors.category = 'دسته مقاله را انتخاب کنید (سخت‌افزار یا نرم‌افزار).';
  }

  if (slug) {
    if (!SLUG_PATTERN.test(slug)) {
      errors.slug = 'نشانی مقاله فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد.';
    } else if (slug.length > ARTICLE_LIMITS.MAX_SLUG) {
      errors.slug = `نشانی مقاله نباید بیشتر از ${ARTICLE_LIMITS.MAX_SLUG} نویسه باشد.`;
    } else {
      const duplicate = articles.some(
        (article) => article.slug === slug && article.id !== values.id,
      );
      if (duplicate) errors.slug = 'این نشانی قبلاً برای مقاله دیگری استفاده شده است.';
    }
  }

  if (serviceSlug) {
    const known = [...services, ...softwareServices].some(
      (service) => service.slug === serviceSlug,
    );
    if (!known) errors.serviceSlug = 'خدمت مرتبط معتبر نیست.';
  }

  if (!excerpt) {
    errors.excerpt = 'خلاصه کوتاه مقاله را وارد کنید.';
  } else if (excerpt.length < 10) {
    errors.excerpt = 'خلاصه مقاله باید حداقل ۱۰ نویسه باشد.';
  } else if (excerpt.length > ARTICLE_LIMITS.MAX_EXCERPT) {
    errors.excerpt = `خلاصه مقاله نباید بیشتر از ${ARTICLE_LIMITS.MAX_EXCERPT} نویسه باشد.`;
  }

  if (!content) {
    errors.content = 'متن مقاله را وارد کنید.';
  } else if (content.length < 40) {
    errors.content = 'متن مقاله خیلی کوتاه است. حداقل چند جمله بنویسید.';
  } else if (content.length > ARTICLE_LIMITS.MAX_CONTENT) {
    errors.content = 'متن مقاله بیش از حد مجاز است.';
  }

  if (tags.length > ARTICLE_LIMITS.MAX_TAGS) {
    errors.tags = `حداکثر ${ARTICLE_LIMITS.MAX_TAGS} برچسب مجاز است.`;
  } else if (tags.some((tag) => String(tag).length > 40)) {
    errors.tags = 'هر برچسب نباید بیشتر از ۴۰ نویسه باشد.';
  }

  if (mode === 'edit' && !values.id) {
    errors.id = 'شناسه مقاله معتبر نیست.';
  }

  return errors;
};
