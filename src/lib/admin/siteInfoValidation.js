const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const HANDLE_RE = /^[A-Za-z0-9_.]{2,40}$/;
const PHONE_RE = /^0\d{10}$/;

export const validateSiteInfo = (info = {}) => {
  const errors = {};
  const text = (key) => String(info?.[key] ?? '').trim();

  const name = text('name');
  if (!name) errors.name = 'نام فروشگاه را وارد کنید.';
  else if (name.length > 60) errors.name = 'نام فروشگاه نباید بیشتر از ۶۰ نویسه باشد.';

  const owner = text('owner');
  if (!owner) errors.owner = 'نام مدیر را وارد کنید.';
  else if (owner.length > 60) errors.owner = 'نام مدیر نباید بیشتر از ۶۰ نویسه باشد.';

  const tagline = text('tagline');
  if (!tagline) errors.tagline = 'شعار فروشگاه را وارد کنید.';
  else if (tagline.length > 100) errors.tagline = 'شعار نباید بیشتر از ۱۰۰ نویسه باشد.';

  const description = text('description');
  if (!description) errors.description = 'توضیح کوتاه فروشگاه را وارد کنید.';
  else if (description.length > 400) errors.description = 'توضیح نباید بیشتر از ۴۰۰ نویسه باشد.';

  const phone = text('phone');
  if (!phone) errors.phone = 'شماره تماس را وارد کنید.';
  else if (!PHONE_RE.test(phone)) errors.phone = 'شماره تماس را مثل ۰۹۱۲۳۴۵۶۷۸۹ وارد کنید.';

  const whatsapp = text('whatsapp');
  if (!whatsapp) errors.whatsapp = 'شماره واتس‌اپ را وارد کنید.';
  else if (!/^98\d{9,12}$/.test(whatsapp)) {
    errors.whatsapp = 'شماره واتس‌اپ را با کد کشور (۹۸) و بدون صفر وارد کنید.';
  }

  const rubikaHandle = text('rubikaHandle');
  if (!rubikaHandle) errors.rubikaHandle = 'آیدی روبیکا را وارد کنید.';
  else if (!HANDLE_RE.test(rubikaHandle)) {
    errors.rubikaHandle = 'آیدی روبیکا فقط با حروف انگلیسی، عدد، نقطه و زیرخط وارد شود.';
  }

  const instagramHandle = text('instagramHandle');
  if (!instagramHandle) errors.instagramHandle = 'آیدی اینستاگرام را وارد کنید.';
  else if (!HANDLE_RE.test(instagramHandle)) {
    errors.instagramHandle = 'آیدی اینستاگرام فقط با حروف انگلیسی، عدد، نقطه و زیرخط وارد شود.';
  }

  const email = text('email');
  if (!email) errors.email = 'ایمیل را وارد کنید.';
  else if (email.length > 120 || !EMAIL_RE.test(email)) errors.email = 'ایمیل معتبر وارد کنید.';

  const address = text('address');
  if (!address) errors.address = 'آدرس فروشگاه را وارد کنید.';
  else if (address.length > 200) errors.address = 'آدرس نباید بیشتر از ۲۰۰ نویسه باشد.';

  const city = text('city');
  if (!city) errors.city = 'شهر را وارد کنید.';
  else if (city.length > 40) errors.city = 'نام شهر نباید بیشتر از ۴۰ نویسه باشد.';

  const province = text('province');
  if (!province) errors.province = 'استان را وارد کنید.';
  else if (province.length > 40) errors.province = 'نام استان نباید بیشتر از ۴۰ نویسه باشد.';

  const hours = text('hours');
  if (!hours) errors.hours = 'ساعات کاری را وارد کنید.';
  else if (hours.length > 120) errors.hours = 'ساعات کاری نباید بیشتر از ۱۲۰ نویسه باشد.';

  const mapUrl = text('mapUrl');
  if (!mapUrl) errors.mapUrl = 'لینک نقشه را وارد کنید.';
  else if (!/^https?:\/\/\S+$/i.test(mapUrl)) errors.mapUrl = 'لینک نقشه باید با http یا https شروع شود.';

  return errors;
};

export const hasSiteInfoErrors = (errors = {}) =>
  Object.values(errors).some((message) => Boolean(message));
