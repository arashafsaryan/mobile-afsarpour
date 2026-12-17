import { getSessionAdmin, SESSION_COOKIE } from '@/lib/server/auth';

export const getRequestAdmin = (request) =>
  getSessionAdmin(request.cookies.get(SESSION_COOKIE)?.value);

export const unauthorizedResponse = () =>
  Response.json(
    { ok: false, error: 'نشست شما معتبر نیست. لطفاً دوباره وارد شوید.' },
    { status: 401 },
  );

export const jsonError = (error, status = 400, extra = {}) =>
  Response.json({ ok: false, error, ...extra }, { status });
