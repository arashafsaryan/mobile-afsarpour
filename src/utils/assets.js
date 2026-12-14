import fs from "node:fs";
import path from "node:path";

const ownerDir = path.join(process.cwd(), "public", "images", "owner");

const resolveOwnerImage = (filename) => {
  try {
    return fs.existsSync(path.join(ownerDir, filename))
      ? `/images/owner/${filename}`
      : "";
  } catch {
    return "";
  }
};

export const ownerImages = {
  hero: resolveOwnerImage("hero-portrait.webp"),
  repair: resolveOwnerImage("repair-work.webp"),
  portrait: resolveOwnerImage("owner-portrait.webp"),
  store: resolveOwnerImage("store.webp"),
};
