import { NextResponse } from 'next/server';
import {
  SESSION_COOKIE,
  authenticateAdmin,
  createSession,
  getRequestIp,
  isLoginBlocked,
  isSecureRequest,
  recordLoginAttempt,
} from '@/lib/server/auth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'درخواست نامعتبر است.' }, { status: 400 });
  }

  const username = String(body?.username || '').trim();
  const password = String(body?.password || '');
  const remember = Boolean(body?.remember);

  if (username.length < 3 || password.length < 4) {
    return NextResponse.json(
      { ok: false, error: 'نام کاربری یا رمز عبور را کامل وارد کنید.' },
      { status: 422 },
    );
  }

  const ip = getRequestIp(request);
  if (isLoginBlocked(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'تعداد تلاش‌های ناموفق زیاد بود. لطفاً ۱۵ دقیقه دیگر دوباره تلاش کنید.',
      },
      { status: 429 },
    );
  }

  const admin = authenticateAdmin(username, password);
  if (!admin) {
    recordLoginAttempt(ip, false);
    return NextResponse.json(
      { ok: false, error: 'نام کاربری یا رمز عبور نادرست است.' },
      { status: 401 },
    );
  }

  recordLoginAttempt(ip, true);
  const session = createSession(admin.id, remember);

  const response = NextResponse.json({ ok: true, user: { username: admin.username } });
  response.cookies.set(SESSION_COOKIE, session.token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isSecureRequest(request),
    path: '/',
    maxAge: session.maxAgeSeconds,
  });
  return response;
}
