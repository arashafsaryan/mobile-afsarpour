import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import { createProductRecord, listAllProducts } from '@/lib/server/products';
import { validateProductPayload } from '@/lib/server/productValidation';
import { listCategories } from '@/lib/server/categories';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  return NextResponse.json({ ok: true, products: listAllProducts() });
}

export async function POST(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  const existing = listAllProducts();
  const result = validateProductPayload(payload, {
    products: existing,
    mode: 'create',
    categories: listCategories(),
  });
  if (result.formError) return jsonError(result.formError, 400);
  if (result.errors) {
    return jsonError('اطلاعات محصول کامل نیست.', 422, { errors: result.errors });
  }

  const created = createProductRecord(result.values);
  return NextResponse.json({ ok: true, product: created }, { status: 201 });
}
