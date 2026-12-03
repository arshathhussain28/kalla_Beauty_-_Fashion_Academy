import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { GALLERY_PREVIEW_ONLY, GALLERY_PUBLISHED, GALLERY_VISIBLE } from "@/data/gallery";
import { availableGalleryCategories } from "@/lib/gallery-files";
import { GalleryBrowser } from "@/components/gallery/GalleryBrowser";
import { PreviewNotice } from "@/components/gallery/PreviewNotice";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { PageHeading } from "@/components/ui/PageHeading";
import { Reveal } from "@/components/ui/Reveal";

export const metadata = buildMetadata({
  title: "Gallery",
  description:
    "Photographs from KALA Beauty & Fashion Academy — the academy's opening, certificate presentations and batch portraits.",
  path: "/gallery",
  // Never indexable until the academy confirms publication permission.
  noIndex: !GALLERY_PUBLISHED,
});

/**
 * The academy's own photographs — events, certificates and batch portraits.
 *
 * This is NOT the student-work portfolio: /the-work holds finished craft work and stays
 * empty until that photography exists. A certificate or a group portrait is not a stand-in
 * for a makeup, mehendi or stitching photograph and is never filed into those sections.
 *
 * Until the academy confirms written publication permission the page is a local preview:
 * `GALLERY_VISIBLE` is false in any production build, so the route 404s on the live site.
 */
export default function GalleryPage() {
  if (!GALLERY_VISIBLE) notFound();

  // Only what is actually on disk — the photographs are not in git, so a fresh clone has
  // the page but no files, and empty frames are worse than an honest note.
  const categories = availableGalleryCategories();

  return (
    <main className="flex-1">
      {GALLERY_PREVIEW_ONLY && <PreviewNotice />}

      <section className="bg-cream px-6 pb-14 pt-14 lg:px-12 lg:pb-20 lg:pt-24">
        <div className="mx-auto max-w-[1200px]">
          <PageHeading
            eyebrow="At the academy"
            title="Gallery"
            titleClassName="text-[56px] sm:text-[72px] lg:text-[96px] leading-[0.98]"
          >
            <p className="mt-8 max-w-md text-h3 text-ink-muted">
              Opening day, certificates earned, and the batches who earned them.
            </p>
          </PageHeading>
        </div>
      </section>

      {categories.length > 0 ? (
        <GalleryBrowser categories={categories} />
      ) : (
        <section className="bg-white px-6 py-20 lg:px-12 lg:py-32">
          <div className="mx-auto max-w-[1200px]">
            <Reveal>
              <h2 className="max-w-2xl text-[40px] font-display font-semibold leading-[1.05] tracking-[0.01em] text-ink lg:text-h1">
                The photographs are not on this machine.
              </h2>
              <p className="mt-5 max-w-md text-body text-ink-muted">
                The gallery is built and ready, but the image files are kept out of the
                repository while publication permission is pending. Add them to
                <code className="mx-1 text-ink">public/gallery/</code> to see the page.
              </p>
              <div className="mt-8">
                <ArrowLink href="/courses">Explore the Courses</ArrowLink>
              </div>
            </Reveal>
          </div>
        </section>
      )}

      <FinalCTA />
    </main>
  );
}
