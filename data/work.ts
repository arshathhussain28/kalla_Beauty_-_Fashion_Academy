/**
 * The Work page content. Chapter lines and caption techniques come straight from the
 * curriculum in data/courses.ts — they name what each course teaches, not claims about any
 * individual student or result. Captions are the craft plus the technique shown; swap in
 * real ones when the photographs arrive (the slots live in data/images.ts).
 */
import type { CourseCategory } from "@/data/courses";
import { hasPhotos, type ImageSlotKey } from "@/data/images";

export const WORK_HERO = {
  eyebrow: "Made at KALA",
  title: "The Work",
  text: "Where practice becomes something you can be proud of.",
};

export type WorkLayout = "lead-left" | "lead-right" | "wide-top" | "staircase" | "centred";

export interface WorkFrame {
  slot: ImageSlotKey;
  caption: string;
}

export interface WorkChapterData {
  category: CourseCategory;
  courseSlug: string;
  line: string;
  layout: WorkLayout;
  frames: readonly [WorkFrame, WorkFrame, WorkFrame];
}

// Five chapters, five different compositions — the gallery never tiles the same way twice.
export const WORK_CHAPTERS: WorkChapterData[] = [
  {
    category: "makeup",
    courseSlug: "advanced-makeup-artist",
    line: "Skin preparation, HD and airbrush finishes, bridal and occasion looks.",
    layout: "lead-left",
    // Captions name what is in each frame, not what the course brochure says: two of these
    // three are the work being done, and only the square one is a finished result.
    frames: [
      { slot: "work-makeup-1", caption: "Occasion makeup, in progress" },
      { slot: "work-makeup-2", caption: "Bridal finish" },
      { slot: "work-makeup-3", caption: "Lip colour" },
    ],
  },
  {
    category: "beauty",
    courseSlug: "advanced-beautician",
    line: "Facials, threading, waxing, hair spa and colour — salon fundamentals for real client work.",
    layout: "lead-right",
    frames: [
      { slot: "work-beauty-1", caption: "Facial & skin care" },
      { slot: "work-beauty-2", caption: "Threading & brow shaping" },
      { slot: "work-beauty-3", caption: "Hair spa & colour" },
    ],
  },
  {
    category: "mehendi",
    courseSlug: "advanced-mehendi-artist",
    line: "From foundational strokes to full-hand bridal design.",
    // Staircase, not the wide lead this chapter used to have: every mehendi photograph the
    // academy supplied is vertical — a hand, a forearm, a practice sheet — and a 16:9 lead
    // would have cropped a band out of the middle of each and thrown the rest away.
    layout: "staircase",
    frames: [
      { slot: "work-mehendi-1", caption: "Full-hand bridal design" },
      { slot: "work-mehendi-2", caption: "Cone and line work" },
      { slot: "work-mehendi-3", caption: "Working from a design" },
    ],
  },
  {
    category: "saree",
    courseSlug: "advanced-saree-pleating-draping",
    line: "Pleating, draping and the finishing details of professional styling.",
    // Took the wide lead from mehendi above, so each chapter still composes differently.
    layout: "wide-top",
    frames: [
      { slot: "work-saree-1", caption: "Bridal saree draping" },
      { slot: "work-saree-2", caption: "Pleating" },
      { slot: "work-saree-3", caption: "Pinning & finishing" },
    ],
  },
  {
    category: "fashion",
    courseSlug: "advanced-tailoring-fashion-design",
    line: "Measurement, pattern making, and blouse and garment construction.",
    layout: "centred",
    frames: [
      { slot: "work-fashion-1", caption: "Blouse construction" },
      { slot: "work-fashion-2", caption: "Stitching detail" },
      { slot: "work-fashion-3", caption: "Pattern & cutting" },
    ],
  },
];

export const WORK_WIDE = {
  slot: "work-wide" as ImageSlotKey,
  label: "Student projects",
  caption: "Practice, made visible.",
};

/**
 * A chapter is composed around exactly three photographs, so it appears only when all three
 * exist. Until at least one chapter is ready the page shows a short "being prepared" note, the
 * site's navigation, footer and sitemap leave the page out, and it is not indexed. Registering
 * photographs in data/images.ts is all it takes to bring a chapter (and the page) to life.
 */
export const READY_WORK_CHAPTERS: WorkChapterData[] = WORK_CHAPTERS.filter((chapter) =>
  hasPhotos(...chapter.frames.map((frame) => frame.slot))
);

export const WORK_READY = READY_WORK_CHAPTERS.length > 0;

/** The full-bleed pause between chapters needs its own photograph. */
export const WORK_WIDE_READY = hasPhotos(WORK_WIDE.slot);
