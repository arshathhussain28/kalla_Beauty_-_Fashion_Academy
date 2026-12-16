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
 * /public/gallery entry from .gitignore, and commit the photographs.
 *
 * Before that, two frames need a redaction pass: `achievement-01` carries a handwritten
 * student name, and the six `batch-certificate-*` frames carry printed ones on the framed
 * certificates. The certificate artwork itself must be preserved, including the printed
 * institutional name — only the student's own name is masked.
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
 * inferred from a date, a room or who appears in the frame. A section with no tagged
 * photographs simply does not appear.
 *
 * The academy has identified one cohort so far: the training, bridal showcase and makeup /
 * beautician certificate frames below. Everything else stays untagged. Note what is still
 * absent, and stays absent until they state it: no dates, no student count, no completion
 * statistics. The story is told entirely in photographs.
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
 * Eight collections. The original five were supplied as PDF pages and have had the white
 * page margin and the phone's watermark removed; the three batch-one collections were
 * supplied as photographs and are cropped only to trim dead space — empty wall above a
 * subject, bare floor below one. Nothing is upscaled, stretched or recomposed, no frame is
 * cropped through a person or a certificate, and natural proportions are preserved
 * throughout: the layouts adapt to the photographs rather than the other way round.
 *
 * Deliberately excluded from this set:
 *  - a frame showing a child (no publication permission is sought for a minor);
 *  - Instagram screenshots carrying the app's own interface (likes, comments, repost);
 *  - a four-up collage, too low-resolution to show at size;
 *  - frames whose SUBJECT is AHILA MAKEOVER ARTISTRY, a separate business — its
 *    promotional artwork and service list are never used as KALA's own branding.
 *
 * That last rule is about what a photograph is of, not what happens to hang on the wall
 * behind it. The batch-one certificate frames were taken in a reception where both
 * businesses' banners hang: they are included because the subject of each is a KALA
 * certificate, legibly KALA-branded, held by the graduate who earned it.
 */
export const GALLERY_CATEGORIES: GalleryCategoryData[] = [
  {
    slug: "batch-one-training",
    label: "Beauty & Makeup Training",
    line: "Hair, skin and makeup practicals in the academy's training room.",
    photos: [
      {
        src: "/gallery/training-01.jpg",
        alt: "A trainer demonstrating a cut on a practice mannequin head while a student watches closely in the academy's training room.",
        caption: "Cutting practice",
        width: 1080,
        height: 1248,
        category: "training",
        firstBatchGroup: "training",
        featured: true,
      },
      {
        src: "/gallery/training-02.jpg",
        alt: "A trainer sectioning and combing a seated student's hair during a practical class, with the rest of the batch working behind them.",
        caption: "Sectioning and combing",
        width: 1200,
        height: 1450,
        category: "training",
        firstBatchGroup: "training",
      },
      {
        src: "/gallery/training-03.jpg",
        alt: "A student seated at the mirror station having her hair worked on by a trainer, mid-treatment, during a practical session.",
        caption: "Before the styling",
        width: 720,
        height: 1219,
        category: "training",
        firstBatchGroup: "training",
      },
      {
        src: "/gallery/training-04.jpg",
        alt: "A trainer working on a seated student's face at the mirror station, the pair reflected in the mirrors behind them.",
        caption: "At the mirror",
        width: 720,
        height: 1270,
        category: "training",
        firstBatchGroup: "training",
      },
      {
        src: "/gallery/training-05.jpg",
        alt: "A trainer demonstrating a blow-dry with a round brush while two students watch the technique from either side.",
        caption: "Blow-dry, step by step",
        width: 1080,
        height: 612,
        category: "training",
        firstBatchGroup: "training",
      },
      {
        src: "/gallery/training-06.jpg",
        alt: "A threading technique being demonstrated at close quarters while a student follows the hand position.",
        caption: "Threading practice",
        width: 1033,
        height: 1220,
        category: "training",
        firstBatchGroup: "training",
      },
    ],
  },
  {
    // Supplied later than the first-batch set and NOT tagged to it: the academy has not said
    // which cohort these are, and a room or a face is not evidence of a batch. They are the
    // first photographs of mehendi being taught, which is why three craft slots that had
    // nothing now have something — see data/images.ts.
    slug: "mehendi-training",
    label: "Mehendi Training",
    line: "Strokes practised on paper first, then the cone on skin.",
    photos: [
      {
        src: "/gallery/mehendi-practice-01.jpg",
        alt: "A student practising mehendi motifs on paper, drawing rows of dots, petals and bands from a cone.",
        caption: "Practising the strokes",
        width: 855,
        height: 1600,
        category: "training",
      },
      {
        src: "/gallery/mehendi-practice-02.jpg",
        alt: "A student filling a practice sheet with rows of mehendi dots, teardrops and banded patterns.",
        caption: "Dots, teardrops, bands",
        width: 899,
        height: 1599,
        category: "training",
      },
      {
        src: "/gallery/mehendi-practice-03.jpg",
        alt: "A student working through a page of mehendi practice rows, pencil in hand beside the finished henna strokes.",
        caption: "Building the pattern library",
        width: 892,
        height: 1600,
        category: "training",
      },
      {
        src: "/gallery/mehendi-application-01.jpg",
        alt: "A student applying henna from a cone to a partly finished design on another student's forearm.",
        caption: "Cone work, on skin",
        width: 892,
        height: 1600,
        category: "training",
      },
      {
        src: "/gallery/mehendi-application-02.jpg",
        alt: "Two students at work on a mehendi band, the design they are following held up on a phone beside them.",
        caption: "Working from a design",
        width: 953,
        height: 1599,
        category: "training",
      },
      {
        src: "/gallery/mehendi-finished-01.jpg",
        alt: "A completed full-hand bridal mehendi design, elephants and mandala work running from the fingertips to the forearm.",
        caption: "A full-hand bridal design",
        width: 722,
        height: 1284,
        category: "training",
      },
    ],
  },
  {
    // Also untagged, for the same reason. Hair and makeup practicals in a different room from
    // the first-batch set — note the panelled wall, which that set does not have.
    slug: "makeup-practicals",
    label: "Makeup & Hair Practicals",
    line: "Working on each other, at the mirror and the station.",
    photos: [
      {
        src: "/gallery/practical-makeup-01.jpg",
        alt: "A trainer working on a seated student's face at the mirror station while another student works behind them.",
        caption: "At the mirror station",
        width: 1033,
        height: 1600,
        category: "training",
      },
      {
        src: "/gallery/practical-makeup-02.jpg",
        alt: "Lip colour being applied with a brush at a makeup station, an open palette and brushes beside them.",
        caption: "Lip colour",
        width: 1080,
        height: 1584,
        category: "training",
      },
      {
        src: "/gallery/practical-makeup-03.jpg",
        alt: "Eye makeup being applied at close quarters while a second pair of students work behind.",
        caption: "Eye work, close up",
        width: 1023,
        height: 1600,
        category: "training",
      },
      {
        src: "/gallery/practical-makeup-04.jpg",
        alt: "Students working on each other's eye makeup in the training room, several pairs at once.",
        caption: "The room, mid-practical",
        width: 1080,
        height: 940,
        category: "training",
      },
      {
        src: "/gallery/practical-hair-01.jpg",
        alt: "A trainer curling a seated client's sectioned hair with a styling tong during a hair practical.",
        caption: "Curling and setting",
        width: 1080,
        height: 1484,
        category: "training",
      },
    ],
  },
  {
    slug: "bridal-showcase",
    label: "Bridal Showcase",
    line: "The batch together, in full bridal makeup and draped silk, beneath the academy's banner.",
    photos: [
      {
        src: "/gallery/batch-showcase-01.jpg",
        alt: "Five bridal looks in silk sarees and gold jewellery, with the rest of the batch standing behind them beneath the KALA Beauty & Fashion Academy banner.",
        caption: "Bridal looks, finished",
        width: 900,
        height: 807,
        category: "achievements",
        firstBatchGroup: "moments",
        featured: true,
      },
      {
        src: "/gallery/batch-showcase-02.jpg",
        alt: "The whole batch photographed on the academy stage, bridal models in draped silk at the front and the rest of the students behind.",
        caption: "The batch, on the day",
        width: 900,
        height: 1250,
        category: "achievements",
        firstBatchGroup: "moments",
      },
    ],
  },
  {
    slug: "batch-one-certificates",
    label: "Makeup & Beautician Certificate Distribution",
    // The course names below are read off the certificates in the frames, which are legible.
    // Nothing here is inferred from what anyone is wearing or from who appears beside whom.
    line: "Certificates presented on completion of the Makeup Artist and Advanced Beautician and Makeup Artist courses.",
    photos: [
      {
        src: "/gallery/batch-certificate-01.jpg",
        alt: "Five graduates holding their framed KALA Beauty & Fashion Academy course completion certificates, standing with the academy's founder beneath the KALA banner.",
        caption: "The batch, certified",
        width: 1600,
        height: 900,
        category: "certificates",
        firstBatchGroup: "certificates",
        featured: true,
      },
      {
        src: "/gallery/batch-certificate-02.jpg",
        alt: "A graduate receiving her framed Makeup Artist Course completion certificate from the academy's founder at the certificate presentation.",
        caption: "Makeup Artist Course",
        width: 900,
        height: 1126,
        category: "certificates",
        firstBatchGroup: "certificates",
      },
      {
        src: "/gallery/batch-certificate-03.jpg",
        alt: "A graduate receiving her framed Advanced Beautician and Makeup Artist Course completion certificate from the academy's founder.",
        caption: "Advanced Beautician & Makeup Artist",
        width: 900,
        height: 1126,
        category: "certificates",
        firstBatchGroup: "certificates",
      },
      {
        src: "/gallery/batch-certificate-04.jpg",
        alt: "A graduate holding her framed Advanced Beautician and Makeup Artist Course completion certificate beside the academy's founder.",
        caption: "Advanced Beautician & Makeup Artist",
        width: 900,
        height: 1126,
        category: "certificates",
        firstBatchGroup: "certificates",
      },
      {
        src: "/gallery/batch-certificate-05.jpg",
        alt: "A graduate holding her framed Makeup Artist Course completion certificate beside the academy's founder at the presentation.",
        caption: "Makeup Artist Course",
        width: 900,
        height: 1126,
        category: "certificates",
        firstBatchGroup: "certificates",
      },
      {
        src: "/gallery/batch-certificate-06.jpg",
        alt: "A graduate holding her framed Advanced Beautician and Makeup Artist Course completion certificate beside the academy's founder.",
        caption: "Advanced Beautician & Makeup Artist",
        width: 900,
        height: 1126,
        category: "certificates",
        firstBatchGroup: "certificates",
      },
    ],
  },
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
    slug: "bridal-results",
    label: "Bridal Makeover Results",
    line: "A finished bridal look, as the academy presents it.",
    photos: [
      {
        // NOTE: a before-and-after. The academy composed this panel itself, but the left
        // frame shows one identifiable person bare-faced, which is a different and more
        // personal thing to publish than a classroom photograph. Her OWN permission is
        // needed for this one, not only the academy's — see the consent note at the top.
        src: "/gallery/bridal-transformation-01.jpg",
        alt: "A three-panel bridal makeover: the same person before, then in finished bridal makeup with jewellery and a draped saree.",
        caption: "Before and after",
        width: 1599,
        height: 1599,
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
