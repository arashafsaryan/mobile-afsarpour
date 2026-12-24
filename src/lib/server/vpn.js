import { getDb } from '@/lib/server/db';
import { vpnContent, vpnPlans } from '@/data/vpn';

/** Server-side VPN page content stored in the settings table. */

const SETTINGS_KEY = 'vpn_page';

export const defaultVpnSettings = () => ({
  content: { ...vpnContent },
  plans: vpnPlans.map((plan) => ({
    ...plan,
    features: [...plan.features],
    tiers: plan.tiers.map((tier) => ({ ...tier })),
  })),
});

export const normalizeVpnSettings = (value) => {
  const fallback = defaultVpnSettings();
  if (!value || typeof value !== 'object') return fallback;

  const content = { ...fallback.content };
  if (value.content && typeof value.content === 'object') {
    Object.keys(content).forEach((key) => {
      if (typeof value.content[key] === 'string') content[key] = value.content[key];
    });
  }

  const rawPlans =
    Array.isArray(value.plans) && value.plans.length > 0 ? value.plans : fallback.plans;

  const plans = rawPlans.slice(0, 6).map((plan, index) => {
    const base =
      fallback.plans.find((item) => item.slug === plan?.slug) ||
      fallback.plans[index] ||
      fallback.plans[0];
    const features =
      Array.isArray(plan?.features) && plan.features.length > 0
        ? plan.features.map((feature) => String(feature || '').trim()).filter(Boolean)
        : base.features;
    const tiers =
      Array.isArray(plan?.tiers) && plan.tiers.length > 0
        ? plan.tiers.map((tier) => ({
            label: String(tier?.label || '').trim(),
            price: Math.max(0, Math.trunc(Number(tier?.price) || 0)),
          }))
        : base.tiers;
    return {
      ...base,
      name: String(plan?.name || base.name).trim() || base.name,
      latin: String(plan?.latin ?? base.latin).trim(),
      badge: String(plan?.badge ?? base.badge).trim(),
      tagline: String(plan?.tagline ?? base.tagline).trim(),
      features,
      tiers,
    };
  });

  return { content, plans };
};

export const getVpnSettings = () => {
  try {
    const row = getDb().prepare('SELECT value FROM settings WHERE key = ?').get(SETTINGS_KEY);
    if (!row) return defaultVpnSettings();
    return normalizeVpnSettings(JSON.parse(row.value));
  } catch (error) {
    console.error('Failed to load VPN settings:', error);
    return defaultVpnSettings();
  }
};

export const saveVpnSettings = (settings) => {
  const normalized = normalizeVpnSettings(settings);
  const now = new Date().toISOString();
  getDb()
    .prepare(
      `INSERT INTO settings (key, value, updated_at) VALUES (?, ?, ?)
       ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`,
    )
    .run(SETTINGS_KEY, JSON.stringify(normalized), now);
  return normalized;
};
