import { site } from '@/config/site';

/** Web link to the Rubika account. The optional text is kept for compatibility. */
export const buildRubikaLink = (message, handle = site.rubikaHandle) => {
  const base = `https://rubika.ir/${handle || site.rubikaHandle}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};

/** App deep link that opens the chat with this username inside Rubika. */
export const buildRubikaAppLink = (message, handle = site.rubikaHandle) => {
  const base = `rubika://r.rubika.ir/${handle || site.rubikaHandle}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
};
