import fs from 'node:fs';
import path from 'node:path';

/**
 * Resolves owner photographs at render time.
 * If a photo is not in /public/images/owner yet, the site shows the designed
 * fallback plate instead of requesting a missing file.
 */
const ownerDir = path.join(process.cwd(), 'public', 'images', 'owner');

const resolveOwnerImage = (filename) => {
  try {
    return fs.existsSync(path.join(ownerDir, filename)) ? `/images/owner/${filename}` : '';
  } catch (error) {
    return '';
  }
};

export const ownerImages = {
  hero: resolveOwnerImage('hero-portrait.png'),
  repair: resolveOwnerImage('repair-work.jpg'),
  portrait: resolveOwnerImage('owner-portrait.jpg'),
  store: resolveOwnerImage('store.jpg'),
};
