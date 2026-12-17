import fs from 'node:fs';
import path from 'node:path';
import { getUploadDir } from '@/lib/server/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const CONTENT_TYPES = {
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

export async function GET(_request, context) {
  const params = await context.params;
  const name = String(params?.name || '');
  const match = /^[a-z0-9-]+\.(jpg|png|webp)$/.exec(name);
  if (!match) {
    return new Response('Not found', { status: 404 });
  }

  const filePath = path.join(getUploadDir(), name);
  try {
    const data = fs.readFileSync(filePath);
    return new Response(data, {
      status: 200,
      headers: {
        'Content-Type': CONTENT_TYPES[match[1]],
        'Content-Length': String(data.length),
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    });
  } catch {
    return new Response('Not found', { status: 404 });
  }
}
