import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import { createCategoryRecord, listCategories } from '@/lib/server/categories';
import { validateCategoryForm } from '@/lib/admin/validation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  return NextResponse.json({ ok: true, categories: listCategories() });
}

export async function POST(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  const existing = listCategories();
  const values = {
    title: String(payload?.title || '').trim(),
    slug: String(payload?.slug || '').trim().toLowerCase(),
    subtitle: String(payload?.subtitle || '').trim(),
    description: String(payload?.description || '').trim(),
    icon: String(payload?.icon || 'Layers'),
    art: String(payload?.art || 'phone'),
  };

  const errors = validateCategoryForm(values, { existing });
  if (Object.keys(errors).length > 0) {
    return jsonError('اطلاعات دسته‌بندی کامل نیست.', 422, { errors });
  }

  const category = createCategoryRecord(values);
  return NextResponse.json({ ok: true, category }, { status: 201 });
}
