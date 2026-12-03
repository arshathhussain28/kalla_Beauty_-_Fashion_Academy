/**
 * Server-only: which gallery photographs actually exist on this machine.
 *
 * The photographs are not in git (this repository is public and the people in them have not
 * given publication permission — see data/gallery.ts), so a fresh clone has the gallery code
 * but none of the files. Rather than render broken frames, the page asks the filesystem and
 * shows only what is really there. This mirrors how data/images.ts gates the rest of the site.
 */
import fs from "node:fs";
import path from "node:path";
import { GALLERY_CATEGORIES, type GalleryCategoryData } from "@/data/gallery";

function photoExists(src: string): boolean {
  // `src` is a public path like "/gallery/inauguration-01.jpg".
  const file = path.join(process.cwd(), "public", src.replace(/^\//, ""));
  try {
    return fs.statSync(file).isFile();
  } catch {
    return false;
  }
}

/** Categories that have at least one photograph present, with the missing ones dropped. */
export function availableGalleryCategories(): GalleryCategoryData[] {
  return GALLERY_CATEGORIES.map((category) => ({
    ...category,
    photos: category.photos.filter((photo) => photoExists(photo.src)),
  })).filter((category) => category.photos.length > 0);
}
