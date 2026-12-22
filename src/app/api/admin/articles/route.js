import { NextResponse } from 'next/server';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';
import { createArticleRecord, listAllArticles } from '@/lib/server/articles';
import { validateArticlePayload } from '@/lib/server/articleValidation';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();
  return NextResponse.json({ ok: true, articles: listAllArticles() });
}

export async function POST(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();

  let payload;
  try {
    payload = await request.json();
  } catch {
    return jsonError('درخواست نامعتبر است.', 400);
  }

  const existing = listAllArticles();
  const result = validateArticlePayload(payload, { articles: existing, mode: 'create' });
  if (result.formError) return jsonError(result.formError, 400);
  if (result.errors) {
    return jsonError('اطلاعات مقاله کامل نیست.', 422, { errors: result.errors });
  }

  const created = createArticleRecord(result.values);
  return NextResponse.json({ ok: true, article: created }, { status: 201 });
}
