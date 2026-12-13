const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export const toPersianDigits = (value) =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);

export const formatNumber = (value) => Number(value).toLocaleString('fa-IR');

export const formatPrice = (value) => `${formatNumber(value)} تومان`;

/** Normalizes Persian/Arabic characters so search matches either form. */
export const normalizeText = (text = '') =>
  text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[يى]/g, 'ی')
    .replace(/ك/g, 'ک')
    .replace(/[أإآ]/g, 'ا')
    .replace(/[ؤ]/g, 'و')
    .replace(/[ة]/g, 'ه')
    .replace(/[\u200c\u200f\u200e]/g, ' ')
    .replace(/[ًٌٍَُِّْـ]/g, '')
    .replace(/\s+/g, ' ');
