import { formatNumber, formatPrice, toPersianDigits } from '@/utils/format';

const PERSIAN_DIGIT_MAP = {
  '۰': '0',
  '۱': '1',
  '۲': '2',
  '۳': '3',
  '۴': '4',
  '۵': '5',
  '۶': '6',
  '۷': '7',
  '۸': '8',
  '۹': '9',
  '٠': '0',
  '١': '1',
  '٢': '2',
  '٣': '3',
  '٤': '4',
  '٥': '5',
  '٦': '6',
  '٧': '7',
  '٨': '8',
  '٩': '9',
};

/** Converts Persian/Arabic digits to Latin digits. */
export const normalizeDigits = (value = '') =>
  String(value).replace(/[۰-۹٠-٩]/g, (digit) => PERSIAN_DIGIT_MAP[digit] || digit);

/** Keeps digits only. Use this before saving a price. */
export const digitsOnly = (value = '') => normalizeDigits(value).replace(/[^\d]/g, '');

/** Formats a price field for display inside an input, e.g. ۹۴٬۵۰۰٬۰۰۰. */
export const formatAmountInput = (value) => {
  const digits = digitsOnly(value ?? '');
  return digits ? formatNumber(Number(digits)) : '';
};

/** Parses a price field into a number, or null when it is empty. */
export const parseAmount = (value) => {
  const digits = digitsOnly(value ?? '');
  if (!digits) return null;
  return Number(digits);
};

/** Formats a price in Toman, with a dash for empty values. */
export const formatToman = (value) => {
  if (value === null || value === undefined || value === '') return '—';
  const numeric = Number(value);
  if (!Number.isFinite(numeric)) return '—';
  return formatPrice(numeric);
};

export const formatFileSize = (bytes) => {
  const numeric = Number(bytes);
  if (!Number.isFinite(numeric) || numeric <= 0) return '';
  if (numeric < 1024) return `${toPersianDigits(numeric)} بایت`;
  if (numeric < 1024 * 1024) return `${toPersianDigits((numeric / 1024).toFixed(0))} کیلوبایت`;
  return `${toPersianDigits((numeric / (1024 * 1024)).toFixed(1))} مگابایت`;
};

export const formatPercent = (value) => `${toPersianDigits(Number(value).toFixed(0))}٪`;

export { formatNumber, formatPrice, toPersianDigits };
