import {
  firstBatchSections,
  flattenGallery,
  GALLERY_VISIBLE,
  type FirstBatchGroup,
  type GallerySection,
} from "@/data/gallery";
import { availableGalleryCategories } from "@/lib/gallery-files";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FirstBatchStory } from "@/components/sections/FirstBatchStory";

/**
 * "Our First Batch. Our First Milestone." — the first cohort told as a story in three
 * movements: training, the batch together, and the certificates at the end.
 *
 * Deliberately not another row of the gallery. The three movements run in sequence down
 * the page, numbered, so the reader moves through the batch's year rather than scanning a
 * grid of similar photographs.
 *
 * ── What this section will not say ───────────────────────────────────────────────────
 * No dates, no student counts, no completion statistics. A photograph joins this story
 * only when the academy tags it (`firstBatchGroup` in data/gallery.ts) — never because of
 * when a file was added, what room it was taken in, or who is in it. The academy has
 * identified one cohort; a movement with nothing tagged to it still does not render, and
 * the section as a whole disappears again if the tags do.
 */
export function FirstBatch() {
  if (!GALLERY_VISIBLE) return null;

  const sections = firstBatchSections(flattenGallery(availableGalleryCategories()));
  if (sections.length === 0) return null;

  return (
    <section className="bg-white px-6 py-20 lg:px-12 lg:py-32">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow="A milestone"
          title="Our First Batch. Our First Milestone."
          description="The students who started with us — from their first practical sessions to the day they held their certificates."
        />

        <FirstBatchStory sections={sections} />
      </div>
    </section>
  );
}

/** Whether the section will render, so the page can keep its cream/white rhythm. */
export function firstBatchReady(): boolean {
  if (!GALLERY_VISIBLE) return false;
  return firstBatchSections(flattenGallery(availableGalleryCategories())).length > 0;
}

export type { FirstBatchGroup, GallerySection };
