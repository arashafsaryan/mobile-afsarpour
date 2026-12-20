import { site } from '@/config/site';

/** Web link to the Rubika account. The optional text is kept for compatibility. */
export const buildRubikaLink = (message) => {
  const base = `https://rubika.ir/${site.rubikaHandle}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};

/** App deep link that opens the chat with this username inside Rubika. */
export const buildRubikaAppLink = (message) => {
  const base = site.rubikaDeepLink;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};
