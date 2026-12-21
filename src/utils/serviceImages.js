import fs from 'node:fs';
import path from 'node:path';

const servicesDir = path.join(process.cwd(), 'public', 'images', 'services');
const EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png', '.avif'];

/**
 * Returns the public URL of a service image if the file exists.
 * Tries the given filename first, then the same name with common extensions.
 * Server-only: reads the local public folder.
 */
export const resolveServiceImage = (image) => {
  if (!image) return '';
  const filename = path.basename(image);
  const base = filename.replace(/\.[^.]+$/, '');
  const candidates = [filename, ...EXTENSIONS.map((ext) => `${base}${ext}`)];

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(path.join(servicesDir, candidate))) {
        return `/images/services/${candidate}`;
      }
    } catch {
      // Ignore filesystem errors and fall back to the placeholder.
    }
  }
  return '';
};
