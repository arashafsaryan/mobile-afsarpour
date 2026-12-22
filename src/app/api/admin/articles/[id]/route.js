import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import {
  cleanupUnusedArticleCovers,
  deleteArticleRecord,
  findArticleById,
  listAllArticles,
  updateArticleRecord,
} from '@/lib/server/articles';
import { validateArticlePayload } from '@/lib/server/articleValidation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

async function readId(context) {
  const params = await context.params;
  return String(params?.id || '');
}

export async function GET(request, context) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  const id = await readId(context);
  const article = findArticleById(id);
  if (!article) return jsonError('مقاله پیدا نشد.', 404);
  return NextResponse.json({ ok: true, article });
}

export async function PATCH(request, context) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  const id = await readId(context);
  const current = findArticleById(id);
  if (!current) return jsonError('مقاله پیدا نشد.', 404);

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  const merged = {
    ...current,
    ...payload,
    id: current.id,
    slug: current.slug,
    cover: payload.cover === undefined ? current.cover : payload.cover,
    published: payload.published === undefined ? current.published : payload.published,
  };

  const result = validateArticlePayload(merged, {
    articles: listAllArticles(),
    id,
    mode: 'edit',
    currentSlug: current.slug,
  });
  if (result.formError) return jsonError(result.formError, 400);
  if (result.errors) {
    return jsonError('اطلاعات مقاله کامل نیست.', 422, { errors: result.errors });
  }

  const updated = updateArticleRecord(id, result.values);
  const previousCover = current.cover?.url;
  const nextCover = result.values.cover?.url;
  if (previousCover && previousCover !== nextCover) {
    cleanupUnusedArticleCovers([previousCover]);
  }

  return NextResponse.json({ ok: true, article: updated });
}

export async function DELETE(request, context) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  const id = await readId(context);
  const current = findArticleById(id);
  if (!current) return jsonError('مقاله پیدا نشد.', 404);

  deleteArticleRecord(id);
  if (current.cover?.url) cleanupUnusedArticleCovers([current.cover.url]);
  return NextResponse.json({ ok: true, id });
}
