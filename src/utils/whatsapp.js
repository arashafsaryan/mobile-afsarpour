import { site } from '@/config/site';
import { formatNumber } from '@/utils/format';

/** Builds an encoded wa.me link with a Persian pre-filled message. */
export const buildWhatsAppLink = (message, whatsapp = site.whatsapp) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

export const generalInquiryMessage = () =>
  'سلام، از سایت موبایل افسرپور پیام می‌دهم. برای مشاوره و راهنمایی درباره محصولات نیاز به کمک دارم.';

export const productInquiryMessage = (product, productUrl) => {
  const url = productUrl ? `\nآدرس محصول: ${productUrl}` : '';
  return `سلام، برای محصول «${product.name}» از سایت موبایل افسرپور درخواست ثبت سفارش دارم. لطفاً راهنمایی کنید.${url}`;
};

export const serviceInquiryMessage = (serviceTitle) =>
  serviceTitle
    ? `سلام، از سایت موبایل افسرپور درباره «${serviceTitle}» سؤال دارم. لطفاً راهنمایی کنید.`
    : 'سلام، از سایت موبایل افسرپور درباره خدمات تعمیرات موبایل سؤال دارم. لطفاً راهنمایی کنید.';

export const vpnOrderMessage = (plan, tier) =>
  `سلام، از سایت موبایل افسرپور برای خرید «${plan.name}» با حجم ${tier.label} (${formatNumber(
    tier.price,
  )} تومان) درخواست ثبت سفارش دارم. لطفاً راهنمایی کنید.`;

export const vpnHelpMessage = () =>
  'سلام، از سایت موبایل افسرپور درباره انتخاب و خرید فیلترشکن سؤال دارم. لطفاً راهنمایی کنید.';

export const contactInquiryMessage = () =>
  'سلام، از صفحه تماس سایت موبایل افسرپور پیام می‌دهم. لطفاً برای راهنمایی پاسخ دهید.';

export const cartInquiryMessage = (items) => {
  if (!items.length) return generalInquiryMessage();
  const lines = items.map((item, index) => `${index + 1}) ${item.name} × ${item.quantity}`);
  return `سلام، از سایت موبایل افسرپور قصد خرید این موارد را دارم:\n${lines.join('\n')}\nلطفاً راهنمایی کنید.`;
};
