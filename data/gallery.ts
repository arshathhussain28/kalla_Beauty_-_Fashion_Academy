/**
 * The academy's own photographs: real events at KALA — an opening day, certificate
 * presentations, batch portraits.
 *
 * This is deliberately NOT the student-work portfolio. /the-work is the finished-work
 * gallery (makeup, beauty, mehendi, saree styling, stitching) and it stays empty until
 * craft photography exists; a certificate or a group portrait is not a substitute for a
 * finished-work photograph and must never be filed into those slots.
 *
 * ── Publication consent ──────────────────────────────────────────────────────────────
 * Every photograph here shows identifiable people. None of it is published until the
 * academy confirms, in writing, that it holds publication permission from the people in
 * the frames. Two independent gates enforce that:
 *
 *   1. `GALLERY_CONSENT` below. While it is "pending" the page exists only in a local
 *      development preview and 404s in a production build.
 *   2. The image files themselves are NOT in git (see .gitignore). This repository is
 *      public, so a committed photograph would be published on GitHub the moment it was
 *      pushed — regardless of anything this file says. The files live only on the
 *      machine running the preview.
 *
 * To publish once permission is held: set `GALLERY_CONSENT` to "granted", remove the
 * /public/gallery entry from .gitignore, commit the photographs, and redact the
 * handwritten student name on `achievement-01` first (see its note below).
 */

export type PublicationConsent = "pending" | "granted";

/** Written publication permission from the academy. Do not change without it. */
export const GALLERY_CONSENT: PublicationConsent = "pending";

// Via a function on purpose: TypeScript narrows a `const` to its literal type, so comparing
// GALLERY_CONSENT directly would be flagged as a dead comparison and would stop compiling the
// moment the value above is changed.
function consentGranted(consent: PublicationConsent): boolean {
  return consent === "granted";
}

export const GALLERY_PUBLISHED: boolean = consentGranted(GALLERY_CONSENT);

/**
 * Without consent the gallery is a development-preview only. `NODE_ENV` is "production"
 * for `next build`, so this is false in every deployed build and in `next start`.
 */
export const GALLERY_PREVIEW_ONLY = !GALLERY_PUBLISHED && process.env.NODE_ENV !== "production";

/** Whether the page renders at all. */
export const GALLERY_VISIBLE = GALLERY_PUBLISHED || GALLERY_PREVIEW_ONLY;

/**
 * The homepage gallery's filters, in the academy's own wording. This is a second axis over
 * the same photographs: the /gallery page groups them by COLLECTION (which course, which
 * event — the academy asked that the saree and tailoring batches never be merged), while
 * the homepage groups them by WHAT THEY SHOW. One photograph has both.
 */
export type GalleryCategory = "training" | "achievements" | "certificates" | "events";

export const GALLERY_FILTERS: { slug: GalleryCategory; label: string }[] = [
  { slug: "training", label: "Training Sessions" },
  { slug: "achievements", label: "Student Achievements" },
  { slug: "certificates", label: "Certificate Distribution" },
  { slug: "events", label: "Academy Events" },
];

/**
 * The three movements of the First Batch story: learning, being a batch, finishing.
 *
 * A photograph is only part of this story when the academy has said it is — nothing here is
 * inferred from a date, a room or who appears in the frame. Until they tag them, the section
 * does not appear. Which batch was first, when it ran and how many were in it are the
 * academy's facts to state, not this file's to guess.
 */
export type FirstBatchGroup = "training" | "moments" | "certificates";

export const FIRST_BATCH_GROUPS: { slug: FirstBatchGroup; label: string; line: string }[] = [
  {
    slug: "training",
    label: "First Batch Training",
    line: "Learning the craft, hands on.",
  },
  {
    slug: "moments",
    label: "First Batch Group Moments",
    line: "The batch, together.",
  },
  {
    slug: "certificates",
    label: "First Batch Certificate Distribution",
    line: "The day the course was completed.",
  },
];

export interface GalleryPhoto {
  /** Path under /public. */
  src: string;
  /** What the photograph shows. Never a student's name — see the consent note above. */
  alt: string;
  caption: string;
  width: number;
  height: number;
  /** What the photograph shows — the homepage filter it answers to. */
  category: GalleryCategory;
  /**
   * Set ONLY where the academy has confirmed the frame is from the first batch, and which
   * part of that story it belongs to. Never inferred.
   */
  firstBatchGroup?: FirstBatchGroup;
  /** Lead frame for its category in the homepage's editorial layout. */
  featured?: boolean;
}

export interface GalleryCategoryData {
  slug: string;
  label: string;
  /** One line of context, stated only as far as the photographs themselves show. */
  line: string;
  photos: GalleryPhoto[];
}

/**
 * Five categories, as specified by the academy. Each photograph was supplied as a PDF page
 * and has had the white page margin and the phone's watermark removed; nothing is upscaled,
 * stretched or recomposed, and natural proportions are preserved throughout.
 *
 * Deliberately excluded from this set:
 *  - a frame showing a child (no publication permission is sought for a minor);
 *  - Instagram screenshots carrying the app's own interface (likes, comments, repost);
 *  - a four-up collage, too low-resolution to show at size;
 *  - frames whose dominant branding is AHILA MAKEOVER ARTISTRY, a separate business.
 *    KALA's own banner appears in the inauguration photographs that are included.
 */
export const GALLERY_CATEGORIES: GalleryCategoryData[] = [
  {
    slug: "inauguration",
    label: "Academy Inauguration",
    line: "The day KALA Beauty & Fashion Academy opened, with staff, students and invited guests.",
    photos: [
      {
        src: "/gallery/inauguration-01.jpg",
        alt: "Academy staff in KALA uniform and invited guests standing together beneath the KALA Beauty & Fashion Academy banner on opening day.",
        caption: "Opening day",
        width: 721,
        height: 1066,
        category: "events",
        featured: true,
      },
      {
        src: "/gallery/inauguration-02.jpg",
        alt: "A student being handed a course kit by an invited guest in the tailoring room, in front of the KALA Beauty & Fashion Academy banner.",
        caption: "In the tailoring room",
        width: 722,
        height: 1147,
        category: "events",
      },
      {
        src: "/gallery/inauguration-03.jpg",
        alt: "A student receiving a course kit beside the KALA Beauty & Fashion Academy banner listing the beauty and fashion courses.",
        caption: "Welcoming the first batch",
        width: 722,
        height: 1357,
        category: "events",
      },
    ],
  },
  {
    slug: "achievements",
    label: "Student Achievements",
    line: "Completing a course, and the certificate that says so.",
    photos: [
      {
        // NOTE: the certificate in this frame is legible, including a handwritten student
        // name. Redact the name before this is ever published.
        src: "/gallery/achievement-01.jpg",
        alt: "Two students at a certificate presentation, one holding her KALA Tailoring Institute Certificate of Learning.",
        caption: "Certificate of Learning",
        width: 771,
        height: 1294,
        category: "achievements",
      },
    ],
  },
  {
    slug: "tailoring-certificates",
    label: "Tailoring Certificate Distribution",
    line: "Certificates of Learning presented to the tailoring batches by KALA Tailoring Institute.",
    photos: [
      {
        src: "/gallery/tailoring-certificates-01.jpg",
        alt: "A tailoring batch holding their KALA Tailoring Institute Certificates of Learning at the certificate presentation.",
        caption: "A batch completes",
        width: 1210,
        height: 540,
        category: "certificates",
        featured: true,
      },
      {
        src: "/gallery/tailoring-certificates-02.jpg",
        alt: "Four students of a tailoring batch holding their KALA Tailoring Institute Certificates of Learning.",
        caption: "Certificates in hand",
        width: 529,
        height: 561,
        category: "certificates",
      },
    ],
  },
  {
    slug: "saree-batches",
    label: "Saree Pre-Pleating Batches",
    line: "Batches who completed the saree pre-pleating course, on their certificate day.",
    photos: [
      {
        src: "/gallery/saree-batch-01.jpg",
        alt: "Students of a saree pre-pleating batch holding their course certificates.",
        caption: "Pre-pleating batch",
        width: 1210,
        height: 856,
        category: "certificates",
      },
      {
        src: "/gallery/saree-batch-02.jpg",
        alt: "A larger saree pre-pleating batch with their course certificates at the academy.",
        caption: "A full batch",
        width: 1210,
        height: 491,
        category: "certificates",
      },
    ],
  },
  {
    slug: "group",
    label: "Academy Group Photographs",
    line: "The whole batch, together.",
    photos: [
      {
        src: "/gallery/group-01.jpg",
        alt: "A full batch of students photographed together, holding their KALA Tailoring Institute certificates.",
        caption: "The whole batch",
        width: 1211,
        height: 546,
        category: "certificates",
      },
    ],
  },
];

// ── Derived views ────────────────────────────────────────────────────────────────────
// The arrays above are the single source of truth. Everything the homepage shows is
// computed from them, so a photograph is never listed twice and a section can never
// appear with nothing in it.

/** A photograph with the collection it came from, which is how it is captioned. */
export interface GalleryItem extends GalleryPhoto {
  /** e.g. "Saree Pre-Pleating Batches" — the course or event, kept distinct by the academy. */
  collection: string;
}

export interface GallerySection<Slug extends string> {
  slug: Slug;
  label: string;
  line?: string;
  photos: GalleryItem[];
}

/** Every photograph in reading order, each tagged with its collection. */
export function flattenGallery(collections: GalleryCategoryData[]): GalleryItem[] {
  return collections.flatMap((collection) =>
    collection.photos.map((photo) => ({ ...photo, collection: collection.label }))
  );
}

/**
 * The homepage's category sections — only those that actually have photographs. The brief
 * names six filters; a filter with nothing behind it is not shown rather than shown empty.
 */
export function homeGallerySections(items: GalleryItem[]): GallerySection<GalleryCategory>[] {
  return GALLERY_FILTERS.map(({ slug, label }) => ({
    slug,
    label,
    photos: items.filter((item) => item.category === slug),
  })).filter((section) => section.photos.length > 0);
}

/** Photographs the academy has confirmed are from the first batch. */
export function firstBatchItems(items: GalleryItem[]): GalleryItem[] {
  return items.filter((item) => item.firstBatchGroup !== undefined);
}

/** The First Batch story, in three movements — again, only the ones with photographs. */
export function firstBatchSections(items: GalleryItem[]): GallerySection<FirstBatchGroup>[] {
  return FIRST_BATCH_GROUPS.map(({ slug, label, line }) => ({
    slug,
    label,
    line,
    photos: items.filter((item) => item.firstBatchGroup === slug),
  })).filter((section) => section.photos.length > 0);
}
