import { getDb } from '@/lib/server/db';
import { site as defaults } from '@/config/site';

/** Store contact and personal info stored in the settings table (key: site_info). */

const SETTINGS_KEY = 'site_info';

const toEnglishDigits = (value) =>
  String(value ?? '')
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));

export const normalizeWhatsapp = (value) => {
  let digits = toEnglishDigits(value).replace(/[^\d]/g, '');
  if (digits.startsWith('0098')) digits = digits.slice(4);
  else if (digits.startsWith('0')) digits = digits.slice(1);
  if (digits.startsWith('98')) return digits;
  if (digits.startsWith('9') && digits.length === 10) return `98${digits}`;
  return digits;
};

export const normalizePhone = (value) => {
  let digits = toEnglishDigits(value).replace(/[\s\-()_.]/g, '');
  if (digits.startsWith('+')) digits = digits.slice(1);
  if (digits.startsWith('0098')) digits = `0${digits.slice(4)}`;
  else if (digits.startsWith('98') && digits.length === 12) digits = `0${digits.slice(2)}`;
  else if (digits.length === 10 && digits.startsWith('9')) digits = `0${digits}`;
  return digits;
};

export const defaultSiteInfo = () => ({
  name: defaults.name,
  owner: defaults.owner,
  tagline: defaults.tagline,
  description: defaults.description,
  phone: defaults.phone,
  whatsapp: defaults.whatsapp,
  rubikaHandle: defaults.rubikaHandle,
  instagramHandle: defaults.instagramHandle,
  email: defaults.email,
  address: defaults.address,
  city: defaults.city,
  province: defaults.province,
  hours: defaults.hours,
  mapUrl: defaults.mapUrl,
});

const derive = (info) => {
  const rubikaHandle = info.rubikaHandle;
  const instagramHandle = info.instagramHandle;
  return {
    ...info,
    phoneDisplay: info.phone,
    hoursShort:
      info.hours === defaults.hours
        ? defaults.hoursShort
        : info.hours.replace(/،\s*/g, ' · '),
    rubika: `https://rubika.ir/${rubikaHandle}`,
    rubikaDeepLink: `rubika://r.rubika.ir/${rubikaHandle}`,
    instagram: `https://www.instagram.com/${instagramHandle}`,
    openingHours: defaults.openingHours,
    url: defaults.url,
    nameLatin: defaults.nameLatin,
    locale: defaults.locale,
    country: defaults.country,
    priceRange: defaults.priceRange,
  };
};

export const normalizeSiteInfo = (value) => {
  const fallback = defaultSiteInfo();
  const source = value && typeof value === 'object' ? value : {};
  const pick = (key) =>
    typeof source[key] === 'string' && source[key].trim()
      ? source[key].trim()
      : fallback[key];

  const whatsappRaw = pick('whatsapp');
  const whatsapp = normalizeWhatsapp(whatsappRaw) || fallback.whatsapp;
  const phone = normalizePhone(pick('phone')) || fallback.phone;
  const mapUrl = /^https?:\/\//i.test(pick('mapUrl')) ? pick('mapUrl') : fallback.mapUrl;

  return derive({
    name: pick('name'),
    owner: pick('owner'),
    tagline: pick('tagline'),
    description: pick('description'),
    phone,
    whatsapp,
    rubikaHandle: pick('rubikaHandle').replace(/^@+/, ''),
    instagramHandle: pick('instagramHandle').replace(/^@+/, ''),
    email: pick('email').toLowerCase(),
    address: pick('address'),
    city: pick('city'),
    province: pick('province'),
    hours: pick('hours'),
    mapUrl,
  });
};

export const getSiteInfo = () => {
  try {
    const row = getDb().prepare('SELECT value FROM settings WHERE key = ?').get(SETTINGS_KEY);
    if (!row) return normalizeSiteInfo(defaultSiteInfo());
    return normalizeSiteInfo(JSON.parse(row.value));
  } catch (error) {
    console.error('Failed to load site info:', error);
    return normalizeSiteInfo(defaultSiteInfo());
  }
};

export const saveSiteInfo = (info) => {
  const normalized = normalizeSiteInfo(info);
  const now = new Date().toISOString();
  getDb()
    .prepare(
      `INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    )
    .run(SETTINGS_KEY, JSON.stringify(normalized), now);
  return normalized;
};
