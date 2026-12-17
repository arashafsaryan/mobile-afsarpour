import { NextResponse } from 'next/server';
import { getRequestAdmin } from '@/lib/server/requestAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const admin = getRequestAdmin(request);
  if (!admin) {
    return NextResponse.json({ ok: true, authed: false });
  }
  return NextResponse.json({ ok: true, authed: true, user: { username: admin.username } });
}
