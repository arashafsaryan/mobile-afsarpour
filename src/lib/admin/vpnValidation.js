import { parseAmount } from '@/utils/admin/formatPrice';

export const VPN_LIMITS = {
  MAX_TIERS: 12,
  MAX_FEATURES: 8,
  MAX_PRICE: 1000000000,
  MAX_LABEL: 40,
};

/** Validates the VPN page form on both the admin page and the API. */
export const validateVpnSettings = (settings = {}) => {
  const errors = {};
  const content = settings?.content || {};
  const heading = String(content.heading || '').trim();
  const eyebrow = String(content.eyebrow || '').trim();
  const lead = String(content.lead || '').trim();
  const note = String(content.note || '').trim();

  if (!heading) {
    errors['content.heading'] = 'عنوان بخش پلن‌ها را وارد کنید.';
  } else if (heading.length > 80) {
    errors['content.heading'] = 'عنوان نباید بیشتر از ۸۰ نویسه باشد.';
  }

  if (eyebrow.length > 40) {
    errors['content.eyebrow'] = 'زیرعنوان انگلیسی نباید بیشتر از ۴۰ نویسه باشد.';
  }

  if (lead.length > 320) {
    errors['content.lead'] = 'توضیح نباید بیشتر از ۳۲۰ نویسه باشد.';
  }

  if (note.length > 320) {
    errors['content.note'] = 'متن پایانی نباید بیشتر از ۳۲۰ نویسه باشد.';
  }

  const plans = Array.isArray(settings?.plans) ? settings.plans : [];
  if (plans.length === 0) {
    errors.plans = 'حداقل یک پلن باید وجود داشته باشد.';
  }

  plans.forEach((plan, index) => {
    const prefix = `plans.${index}`;
    const name = String(plan?.name || '').trim();
    const latin = String(plan?.latin || '').trim();
    const badge = String(plan?.badge || '').trim();
    const tagline = String(plan?.tagline || '').trim();

    if (!name) {
      errors[`${prefix}.name`] = 'نام پلن را وارد کنید.';
    } else if (name.length > 60) {
      errors[`${prefix}.name`] = 'نام پلن نباید بیشتر از ۶۰ نویسه باشد.';
    }

    if (latin.length > 24) {
      errors[`${prefix}.latin`] = 'نام لاتین نباید بیشتر از ۲۴ نویسه باشد.';
    }

    if (badge.length > 30) {
      errors[`${prefix}.badge`] = 'برچسب نباید بیشتر از ۳۰ نویسه باشد.';
    }

    if (tagline.length > 160) {
      errors[`${prefix}.tagline`] = 'توضیح کوتاه نباید بیشتر از ۱۶۰ نویسه باشد.';
    }

    const features = Array.isArray(plan?.features)
      ? plan.features.map((feature) => String(feature || '').trim()).filter(Boolean)
      : [];
    if (features.length > VPN_LIMITS.MAX_FEATURES) {
      errors[`${prefix}.features`] = `حداکثر ${VPN_LIMITS.MAX_FEATURES} ویژگی مجاز است.`;
    } else if (features.some((feature) => feature.length > 80)) {
      errors[`${prefix}.features`] = 'هر ویژگی نباید بیشتر از ۸۰ نویسه باشد.';
    }

    const tiers = Array.isArray(plan?.tiers) ? plan.tiers : [];
    if (tiers.length === 0) {
      errors[`${prefix}.tiers`] = 'حداقل یک حجم با قیمت وارد کنید.';
    } else if (tiers.length > VPN_LIMITS.MAX_TIERS) {
      errors[`${prefix}.tiers`] = `حداکثر ${VPN_LIMITS.MAX_TIERS} حجم مجاز است.`;
    }

    tiers.forEach((tier, tierIndex) => {
      const tierPrefix = `${prefix}.tiers.${tierIndex}`;
      const label = String(tier?.label || '').trim();
      if (!label) {
        errors[`${tierPrefix}.label`] = 'عنوان حجم را وارد کنید.';
      } else if (label.length > VPN_LIMITS.MAX_LABEL) {
        errors[`${tierPrefix}.label`] = 'عنوان حجم نباید بیشتر از ۴۰ نویسه باشد.';
      }

      const price = parseAmount(tier?.price);
      if (price === null) {
        errors[`${tierPrefix}.price`] = 'قیمت را وارد کنید.';
      } else if (!Number.isFinite(price) || price <= 0) {
        errors[`${tierPrefix}.price`] = 'قیمت باید عددی بزرگ‌تر از صفر باشد.';
      } else if (price > VPN_LIMITS.MAX_PRICE) {
        errors[`${tierPrefix}.price`] = 'قیمت بیش از حد مجاز است.';
      }
    });
  });

  return errors;
};

export const hasVpnErrors = (errors = {}) =>
  Object.values(errors).some((message) => Boolean(message));
