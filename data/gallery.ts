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

export interface GalleryPhoto {
  /** Path under /public. */
  src: string;
  /** What the photograph shows. Never a student's name — see the consent note above. */
  alt: string;
  caption: string;
  width: number;
  height: number;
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
      },
      {
        src: "/gallery/inauguration-02.jpg",
        alt: "A student being handed a course kit by an invited guest in the tailoring room, in front of the KALA Beauty & Fashion Academy banner.",
        caption: "In the tailoring room",
        width: 722,
        height: 1147,
      },
      {
        src: "/gallery/inauguration-03.jpg",
        alt: "A student receiving a course kit beside the KALA Beauty & Fashion Academy banner listing the beauty and fashion courses.",
        caption: "Welcoming the first batch",
        width: 722,
        height: 1357,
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
      },
      {
        src: "/gallery/tailoring-certificates-02.jpg",
        alt: "Four students of a tailoring batch holding their KALA Tailoring Institute Certificates of Learning.",
        caption: "Certificates in hand",
        width: 529,
        height: 561,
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
      },
      {
        src: "/gallery/saree-batch-02.jpg",
        alt: "A larger saree pre-pleating batch with their course certificates at the academy.",
        caption: "A full batch",
        width: 1210,
        height: 491,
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
      },
    ],
  },
];
