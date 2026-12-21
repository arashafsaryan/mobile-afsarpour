import { brands } from '@/data/brands';
import { categories } from '@/data/categories';
import { parseAmount } from '@/utils/admin/formatPrice';
import {
  ALLOWED_IMAGE_EXTENSIONS,
  ALLOWED_IMAGE_TYPES,
  PRODUCT_LIMITS,
} from '@/utils/admin/productHelpers';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const MAX_PRICE = 1000000000000;

export const CATEGORY_ICON_OPTIONS = [
  'Smartphone',
  'PlugZap',
  'Headphones',
  'ShieldCheck',
  'Layers',
  'Cable',
  'Watch',
];

export const CATEGORY_ART_OPTIONS = [
  'phone',
  'charger',
  'headphones',
  'glass',
  'case',
  'cable',
  'watch',
  'holder',
];

export const hasErrors = (errors = {}) =>
  Object.values(errors).some((message) => Boolean(message));

/** Development-only login validation. No credentials are checked here. */
export const validateLoginForm = ({ username = '', password = '' } = {}) => {
  const errors = {};
  const trimmedUsername = username.trim();

  if (!trimmedUsername) {
    errors.username = 'نام کاربری را وارد کنید.';
  } else if (trimmedUsername.length < 3) {
    errors.username = 'نام کاربری باید حداقل ۳ نویسه باشد.';
  }

  if (!password) {
    errors.password = 'رمز عبور را وارد کنید.';
  } else if (password.length < 4) {
    errors.password = 'رمز عبور باید حداقل ۴ نویسه باشد.';
  }

  return errors;
};

/** Returns a Persian error message, or null when the file is acceptable. */
export const getImageFileError = (file) => {
  if (!file) return 'فایلی انتخاب نشده است.';
  const typeOk = ALLOWED_IMAGE_TYPES.includes(file.type);
  const nameOk = ALLOWED_IMAGE_EXTENSIONS.test(file.name || '');
  if (!typeOk || !nameOk) {
    return 'فقط تصاویر JPG، PNG و WebP پذیرفته می‌شوند.';
  }
  if (file.size > PRODUCT_LIMITS.MAX_IMAGE_BYTES) {
    return 'حجم تصویر باید حداکثر ۵ مگابایت باشد.';
  }
  if (file.size === 0) {
    return 'فایل انتخاب‌شده خالی است.';
  }
  return null;
};

/**
 * Validates the product form on the client before saving.
 * Returns an object keyed by field name. An empty object means valid.
 */
export const validateProductForm = (values, { products = [], mode = 'create', categories: categoryList } = {}) => {
  const errors = {};
  const name = String(values.name || '').trim();
  const nameLatin = String(values.nameLatin || '').trim();
  const slug = String(values.slug || '').trim();
  const tagline = String(values.tagline || '').trim();
  const shortDescription = String(values.shortDescription || '').trim();
  const description = String(values.description || '').trim();

  if (!name) {
    errors.name = 'نام فارسی محصول را وارد کنید.';
  } else if (name.length < 2) {
    errors.name = 'نام محصول باید حداقل ۲ نویسه باشد.';
  } else if (name.length > 120) {
    errors.name = 'نام محصول نباید بیشتر از ۱۲۰ نویسه باشد.';
  }

  if (!nameLatin) {
    errors.nameLatin = 'نام لاتین یا مدل محصول را وارد کنید.';
  } else if (nameLatin.length > 120) {
    errors.nameLatin = 'نام لاتین نباید بیشتر از ۱۲۰ نویسه باشد.';
  }

  if (!slug) {
    errors.slug = 'نشانی محصول (اسلاگ) را وارد کنید.';
  } else if (!SLUG_PATTERN.test(slug)) {
    errors.slug = 'اسلاگ فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد.';
  } else {
    const duplicate = products.some(
      (product) => product.slug === slug && product.id !== values.id,
    );
    if (duplicate) {
      errors.slug = 'این اسلاگ قبلاً برای محصول دیگری استفاده شده است.';
    }
  }

  const brandSlugs = brands.map((brand) => brand.slug);
  const categorySlugs = (Array.isArray(categoryList) && categoryList.length > 0
    ? categoryList
    : categories
  ).map((category) => category.slug);

  if (!values.brand || !brandSlugs.includes(values.brand)) {
    errors.brand = 'برند محصول را انتخاب کنید.';
  }

  if (!values.category || !categorySlugs.includes(values.category)) {
    errors.category = 'دسته‌بندی محصول را انتخاب کنید.';
  }

  if (tagline.length > 140) {
    errors.tagline = 'شعار محصول نباید بیشتر از ۱۴۰ نویسه باشد.';
  }

  if (!shortDescription) {
    errors.shortDescription = 'توضیح کوتاه محصول را وارد کنید.';
  } else if (shortDescription.length > 320) {
    errors.shortDescription = 'توضیح کوتاه نباید بیشتر از ۳۲۰ نویسه باشد.';
  }

  if (!description) {
    errors.description = 'توضیحات کامل محصول را وارد کنید.';
  } else if (description.length > 5000) {
    errors.description = 'توضیحات کامل نباید بیشتر از ۵۰۰۰ نویسه باشد.';
  }

  const price = parseAmount(values.price);
  if (price === null) {
    errors.price = 'قیمت فعلی محصول را وارد کنید.';
  } else if (!Number.isFinite(price) || price <= 0) {
    errors.price = 'قیمت فعلی باید عددی بزرگ‌تر از صفر باشد.';
  } else if (price > MAX_PRICE) {
    errors.price = 'قیمت فعلی بیش از حد مجاز است.';
  } else if (!Number.isInteger(price)) {
    errors.price = 'قیمت فعلی باید عدد صحیح باشد.';
  }

  const oldPrice = parseAmount(values.oldPrice);
  if (parseAmount(values.oldPrice) !== null) {
    if (!Number.isFinite(oldPrice) || oldPrice <= 0) {
      errors.oldPrice = 'قیمت قبلی باید عددی بزرگ‌تر از صفر باشد.';
    } else if (oldPrice > MAX_PRICE) {
      errors.oldPrice = 'قیمت قبلی بیش از حد مجاز است.';
    } else if (price !== null && price > 0 && oldPrice <= price) {
      errors.oldPrice = 'قیمت قبلی باید بیشتر از قیمت فعلی باشد.';
    }
  } else if (String(values.oldPrice || '').trim() !== '') {
    errors.oldPrice = 'قیمت قبلی معتبر نیست.';
  }

  const specs = Array.isArray(values.specs) ? values.specs : [];
  if (specs.length === 0) {
    errors.specs = 'حداقل یک مشخصه فنی اضافه کنید.';
  } else if (specs.length > PRODUCT_LIMITS.MAX_SPECS) {
    errors.specs = `حداکثر ${PRODUCT_LIMITS.MAX_SPECS} مشخصه مجاز است.`;
  } else if (
    specs.some(
      (spec) => !String(spec.label || '').trim() || !String(spec.value || '').trim(),
    )
  ) {
    errors.specs = 'عنوان و مقدار همه مشخصه‌ها را کامل کنید.';
  }

  const colors = Array.isArray(values.colors) ? values.colors : [];
  if (colors.length === 0) {
    errors.colors = 'حداقل یک رنگ برای محصول اضافه کنید.';
  } else if (colors.length > PRODUCT_LIMITS.MAX_COLORS) {
    errors.colors = `حداکثر ${PRODUCT_LIMITS.MAX_COLORS} رنگ مجاز است.`;
  }

  const images = Array.isArray(values.images) ? values.images : [];
  if (images.length > PRODUCT_LIMITS.MAX_IMAGES) {
    errors.images = 'هر محصول حداکثر می‌تواند ۳ تصویر داشته باشد.';
  } else if (mode === 'create' && images.length === 0) {
    errors.images = 'برای محصول جدید حداقل یک تصویر انتخاب کنید.';
  }

  return errors;
};

/** Validates the "new category" form in the admin panel. */
export const validateCategoryForm = (values, { existing = [] } = {}) => {
  const errors = {};
  const title = String(values.title || '').trim();
  const slug = String(values.slug || '').trim();
  const subtitle = String(values.subtitle || '').trim();
  const description = String(values.description || '').trim();
  const icon = String(values.icon || 'Layers');
  const art = String(values.art || 'phone');
  const existingSlugs = existing.map((category) => category.slug);

  if (!title) {
    errors.title = 'نام دسته‌بندی را وارد کنید.';
  } else if (title.length < 2) {
    errors.title = 'نام دسته‌بندی باید حداقل ۲ نویسه باشد.';
  } else if (title.length > 60) {
    errors.title = 'نام دسته‌بندی نباید بیشتر از ۶۰ نویسه باشد.';
  }

  if (!slug) {
    errors.slug = 'نشانی انگلیسی دسته‌بندی را وارد کنید.';
  } else if (!SLUG_PATTERN.test(slug)) {
    errors.slug = 'نشانی فقط می‌تواند شامل حروف کوچک انگلیسی، عدد و خط تیره باشد.';
  } else if (slug.length > 60) {
    errors.slug = 'نشانی دسته‌بندی نباید بیشتر از ۶۰ نویسه باشد.';
  } else if (existingSlugs.includes(slug)) {
    errors.slug = 'این نشانی قبلاً برای دسته‌بندی دیگری استفاده شده است.';
  }

  if (subtitle.length > 40) {
    errors.subtitle = 'زیرعنوان نباید بیشتر از ۴۰ نویسه باشد.';
  }

  if (description.length > 200) {
    errors.description = 'توضیح کوتاه نباید بیشتر از ۲۰۰ نویسه باشد.';
  }

  if (!CATEGORY_ICON_OPTIONS.includes(icon)) {
    errors.icon = 'آیکون دسته‌بندی معتبر نیست.';
  }

  if (!CATEGORY_ART_OPTIONS.includes(art)) {
    errors.art = 'تصویر پیش‌فرض دسته‌بندی معتبر نیست.';
  }

  return errors;
};
