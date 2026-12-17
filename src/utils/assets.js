import fs from "node:fs";
import path from "node:path";

const ownerDir = path.join(process.cwd(), "public", "images", "owner");

const exists = (filename) => {
  try {
    return fs.existsSync(path.join(ownerDir, filename));
  } catch {
    return false;
  }
};

const resolveOwnerImage = (filename) =>
  exists(filename) ? `/images/owner/${filename}` : "";

const resolveFirstOwnerImage = (filenames) => {
  for (const filename of filenames) {
    if (exists(filename)) return `/images/owner/${filename}`;
  }
  return "";
};

export const ownerImages = {
  hero: resolveOwnerImage("hero-portrait.webp"),
  repair: resolveOwnerImage("repair-work.webp"),
  portrait: resolveOwnerImage("owner-portrait.webp"),
  store: resolveOwnerImage("store.webp"),
  // Drop the shop logo in this folder as logo.png, logo.webp, logo.jpg or logo.svg.
  logo: resolveFirstOwnerImage([
    "logo.webp",
    "logo.png",
    "logo.jpg",
    "logo.jpeg",
    "logo.avif",
    "logo.svg",
  ]),
};
