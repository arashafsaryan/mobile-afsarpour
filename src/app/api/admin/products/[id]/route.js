import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import {
  cleanupUnusedImages,
  deleteProductRecord,
  findProductById,
  listAllProducts,
  updateProductRecord,
} from '@/lib/server/products';
import { validateProductPayload } from '@/lib/server/productValidation';
import { listCategories } from '@/lib/server/categories';
import { HOMEPAGE_FEATURED_SLUGS } from '@/config/homepage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function readId(context) {
  const params = await context.params;
  return String(params?.id || '');
}

export async function GET(request, context) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  const id = await readId(context);
  const product = findProductById(id);
  if (!product) return jsonError('محصول پیدا نشد.', 404);
  return NextResponse.json({ ok: true, product });
}

export async function PATCH(request, context) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  const id = await readId(context);
  const current = findProductById(id);
  if (!current) return jsonError('محصول پیدا نشد.', 404);

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  const keys = Object.keys(payload);
  if (keys.length === 1 && keys[0] === 'archived') {
    const updated = updateProductRecord(id, { archived: Boolean(payload.archived) });
    return NextResponse.json({ ok: true, product: updated });
  }

  const merged = { ...current, ...payload, archived: payload.archived ?? current.archived };
  const result = validateProductPayload(merged, {
    products: listAllProducts(),
    id,
    mode: 'edit',
    categories: listCategories(),
  });
  if (result.formError) return jsonError(result.formError, 400);
  if (result.errors) {
    return jsonError('اطلاعات محصول کامل نیست.', 422, { errors: result.errors });
  }

  const updated = updateProductRecord(id, result.values);
  const removedImages = current.images
    .map((image) => image?.url)
    .filter((url) => !result.values.images.some((image) => image.url === url));
  if (removedImages.length > 0) cleanupUnusedImages(removedImages);

  return NextResponse.json({ ok: true, product: updated });
}

export async function DELETE(request, context) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  const id = await readId(context);
  const current = findProductById(id);
  if (!current) return jsonError('محصول پیدا نشد.', 404);

  if (HOMEPAGE_FEATURED_SLUGS.includes(current.slug)) {
    return jsonError(
      'این محصول در صفحه اصلی استفاده می‌شود و قابل حذف نیست. می‌توانید آن را بایگانی کنید.',
      409,
    );
  }

  deleteProductRecord(id);
  cleanupUnusedImages(current.images.map((image) => image?.url));
  return NextResponse.json({ ok: true, id });
}
