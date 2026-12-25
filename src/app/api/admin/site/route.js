import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import { getSiteInfo, normalizePhone, normalizeWhatsapp, saveSiteInfo } from '@/lib/server/siteInfo';
import { hasSiteInfoErrors, validateSiteInfo } from '@/lib/admin/siteInfoValidation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const FIELDS = [
  'name',
  'owner',
  'tagline',
  'description',
  'phone',
  'whatsapp',
  'rubikaHandle',
  'instagramHandle',
  'email',
  'address',
  'city',
  'province',
  'hours',
  'mapUrl',
];

const sanitizePayload = (payload) => {
  const values = {};
  FIELDS.forEach((key) => {
    values[key] = String(payload?.[key] ?? '').trim();
  });
  values.phone = normalizePhone(values.phone);
  values.whatsapp = normalizeWhatsapp(values.whatsapp);
  values.rubikaHandle = values.rubikaHandle.replace(/^@+/, '');
  values.instagramHandle = values.instagramHandle.replace(/^@+/, '');
  values.email = values.email.toLowerCase();
  return values;
};

export async function GET(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  return NextResponse.json({ ok: true, settings: getSiteInfo() });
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
  const errors = validateSiteInfo(values);
  if (hasSiteInfoErrors(errors)) {
    return jsonError('اطلاعات تماس کامل نیست.', 422, { errors });
  }

  const settings = saveSiteInfo(values);
  return NextResponse.json({ ok: true, settings });
}
