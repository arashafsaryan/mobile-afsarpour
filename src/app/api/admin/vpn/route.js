import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import { getVpnSettings, saveVpnSettings } from '@/lib/server/vpn';
import { hasVpnErrors, validateVpnSettings } from '@/lib/admin/vpnValidation';
import { parseAmount } from '@/utils/admin/formatPrice';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const sanitizePayload = (payload) => {
  const content = payload?.content && typeof payload.content === 'object' ? payload.content : {};
  const plans = Array.isArray(payload?.plans) ? payload.plans : [];
  return {
    content: {
      eyebrow: String(content.eyebrow || '').trim(),
      heading: String(content.heading || '').trim(),
      lead: String(content.lead || '').trim(),
      note: String(content.note || '').trim(),
    },
    plans: plans.map((plan) => ({
      slug: String(plan?.slug || ''),
      name: String(plan?.name || '').trim(),
      latin: String(plan?.latin || '').trim(),
      badge: String(plan?.badge || '').trim(),
      tagline: String(plan?.tagline || '').trim(),
      features: (Array.isArray(plan?.features) ? plan.features : [])
        .map((feature) => String(feature || '').trim())
        .filter(Boolean),
      tiers: (Array.isArray(plan?.tiers) ? plan.tiers : []).map((tier) => ({
        label: String(tier?.label || '').trim(),
        price: parseAmount(tier?.price) ?? 0,
      })),
    })),
  };
};

export async function GET(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  return NextResponse.json({ ok: true, settings: getVpnSettings() });
}

export async function PUT(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  const values = sanitizePayload(payload);
  const errors = validateVpnSettings(values);
  if (hasVpnErrors(errors)) {
    return jsonError('اطلاعات صفحه فیلترشکن کامل نیست.', 422, { errors });
  }

  const settings = saveVpnSettings(values);
  return NextResponse.json({ ok: true, settings });
}
