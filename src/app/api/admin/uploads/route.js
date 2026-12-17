import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { NextResponse } from 'next/server';
import { getUploadDir } from '@/lib/server/db';
import { getRequestAdmin, jsonError, unauthorizedResponse } from '@/lib/server/requestAuth';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_BYTES = 5 * 1024 * 1024;
const ACCEPTED = {
  'image/jpeg': { ext: 'jpg', matches: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  'image/png': {
    ext: 'png',
    matches: (b) =>
      b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 && b[4] === 0x0d && b[5] === 0x0a,
  },
  'image/webp': {
    ext: 'webp',
    matches: (b) =>
      b[0] === 0x52 &&
      b[1] === 0x49 &&
      b[2] === 0x46 &&
      b[3] === 0x46 &&
      b[8] === 0x57 &&
      b[9] === 0x45 &&
      b[10] === 0x42 &&
      b[11] === 0x50,
  },
};

export async function POST(request) {
  if (!getRequestAdmin(request)) return unauthorizedResponse();

  let formData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError('ارسال فایل نامعتبر است.', 400);
  }

  const file = formData.get('file');
  if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') {
    return jsonError('فایلی انتخاب نشده است.', 400);
  }

  if (file.size > MAX_BYTES) {
    return jsonError('حجم تصویر باید حداکثر ۵ مگابایت باشد.', 413);
  }
  if (file.size === 0) {
    return jsonError('فایل انتخاب‌شده خالی است.', 400);
  }

  const type = String(file.type || '');
  const spec = ACCEPTED[type];
  if (!spec) {
    return jsonError('فقط تصاویر JPG، PNG و WebP پذیرفته می‌شوند.', 415);
  }

  let buffer;
  try {
    buffer = Buffer.from(await file.arrayBuffer());
  } catch {
    return jsonError('خواندن فایل ممکن نشد.', 400);
  }

  if (buffer.length > MAX_BYTES || !spec.matches(buffer)) {
    return jsonError('محتوای فایل با تصویر معتبر مطابقت ندارد.', 415);
  }

  const filename = `${Date.now().toString(36)}-${crypto.randomBytes(6).toString('hex')}.${spec.ext}`;
  const dir = getUploadDir();
  fs.writeFileSync(path.join(dir, filename), buffer);

  const originalName = String(file.name || 'image').slice(0, 160);
  return NextResponse.json(
    {
      ok: true,
      image: {
        id: `img-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`,
        url: `/api/uploads/${filename}`,
        name: originalName,
        size: buffer.length,
        type,
      },
    },
    { status: 201 },
  );
}
