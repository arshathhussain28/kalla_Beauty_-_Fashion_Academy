import {
  flattenGallery,
  homeGallerySections,
  GALLERY_VISIBLE,
} from "@/data/gallery";
import { availableGalleryCategories } from "@/lib/gallery-files";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GalleryLink, HomeGalleryBrowser } from "@/components/sections/HomeGalleryBrowser";

/**
 * "Real Learning. Real Skills. Real Achievements." — the academy's own photographs on the
 * homepage.
 *
 * Three gates have to pass before anything renders, and all three are deliberate:
 *
 *  1. `GALLERY_VISIBLE` — every frame shows identifiable students, and none of it is
 *     published until the academy confirms, in writing, that it holds publication
 *     permission from the people in them. Until then this is a local preview and the
 *     section is absent from every production build. See data/gallery.ts.
 *  2. The files must exist on disk. They are not in git (the repository is public), so a
 *     fresh clone has the code and no photographs.
 *  3. A category must have photographs to appear. The brief names six filters; one with
 *     nothing behind it is left out rather than shown empty — which is why "Training
 *     Sessions" is not there today: no training photography has been supplied.
 *
 * Server component: the filesystem check (2) cannot run in the browser.
 */
export function HomeGallery() {
  if (!GALLERY_VISIBLE) return null;

  const photos = flattenGallery(availableGalleryCategories());
  const sections = homeGallerySections(photos);
  if (sections.length === 0) return null;

  return (
    <section className="bg-cream px-6 py-20 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="At the academy"
          title="Real Learning. Real Skills. Real Achievements."
          description="Explore the learning journey at KALA Beauty & Fashion Academy — from hands-on training and student batches to certificates and memorable achievements."
        />

        <HomeGalleryBrowser sections={sections} />
        <GalleryLink count={photos.length} />
      </div>
    </section>
  );
}

/** Whether the homepage gallery will render, so the page can keep its cream/white rhythm. */
export function homeGalleryReady(): boolean {
  if (!GALLERY_VISIBLE) return false;
  return homeGallerySections(flattenGallery(availableGalleryCategories())).length > 0;
}
