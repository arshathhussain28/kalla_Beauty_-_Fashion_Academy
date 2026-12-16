/**
 * Photography registry — the single place to wire a real photograph into the site.
 *
 * Almost no real KALA photography exists yet, and the brand system is explicit that stock
 * imagery must not stand in for it. Nearly every slot therefore ships with `src: null`,
 * which renders a clearly labelled placeholder (see components/ui/ImageSlot.tsx).
 *
 * ── Two slots are borrowed, not filled ───────────────────────────────────────────────
 * `craft-makeup` and `craft-beauty` point at photographs from the academy's own gallery,
 * through `galleryPhoto()` below: they show those two crafts actually being taught, so
 * they are honest stand-ins. They are consent-gated and appear only in a local preview.
 * The other three craft slots stay empty on purpose — see the note beside them.
 *
 * ── One slot is filled and live: `journey-closing` ───────────────────────────────────
 * A supplied flat lay of the five crafts' tools. Objects only, nobody in it, so there is
 * no permission to wait for: it sits in /public/images, is committed, and ships. It backs
 * the whole KALA Journey stage (components/sections/KalaJourneyPinned.tsx).
 *
 * ── One exception: `hero-founder` ────────────────────────────────────────────────────
 * The site was built out with AI-generated concept images in every slot. They have all
 * been removed — generated people must not be presented as the academy's students and
 * trainers — with the single exception of the hero photograph, which the academy asked
 * to keep in place until a real founder portrait is shot. It is the only `src` here that
 * is not a real photograph, and it is the next shot to commission.
 *
 * Sections whose photographs are gone fall back to text rather than to an empty frame:
 * see `hasPhotos()` below and components/sections/CraftPlate.tsx.
 *
 * To go live with a photo: drop the file in /public/images/, set `src` here, and
 * rewrite `alt` to describe what the photograph actually shows. Nothing else changes —
 * every section reads from this registry, and `object-cover` handles any aspect ratio.
 *
 * `label` doubles as the shot brief for the photographer: what this slot needs.
 */
import { GALLERY_VISIBLE } from "@/data/gallery";
import type { CourseCategory } from "@/data/courses";

export type ImageSlotKey =
  | "hero-founder"
  | "journey-intro"
  | "journey-craft"
  | "journey-confidence"
  | "journey-career"
  | "journey-closing"
  | `craft-${CourseCategory}`
  | "story-classroom"
  | "made-makeup"
  | "made-beauty"
  | "made-mehendi"
  | "made-saree"
  | "made-fashion"
  | "made-student"
  | "trainer-1"
  | "trainer-2"
  | "trainer-3"
  | "why-hero"
  | "why-craft"
  | "why-watch"
  | "why-practice"
  | "why-create"
  | "why-refine"
  | "why-present"
  | "why-career"
  | "why-making-1"
  | "why-making-2"
  | "why-making-3"
  | "why-making-4"
  | "people-founder"
  | "people-trainer"
  | "people-student"
  | "people-class"
  | "about-academy"
  | "work-wide"
  | WorkSlotKey;

/** Three frames per craft on The Work page: a lead, a detail and a process shot. */
export type WorkSlotKey = `work-${CourseCategory}-${1 | 2 | 3}`;

export interface ImageSlotDef {
  src: string | null;
  alt: string;
  label: string;
  /**
   * CSS object-position for the photograph (e.g. "74% 10%"): where the subject sits, so a
   * narrow crop on a phone keeps her in frame instead of cutting to the centre of the file.
   * Omit for centred.
   */
  focus?: string;
}

/**
 * A photograph borrowed from the academy's own gallery (/public/gallery) because it genuinely
 * shows this craft being taught — not one shot for this slot.
 *
 * Those files are git-ignored and the people in them have not given publication permission, so
 * they behave exactly as the gallery page does: present in a local preview, absent from every
 * production build. Returning null in production is not a nicety — the files are not in the
 * repository, so a deployed build has nothing to serve, and every consumer of a craft slot
 * already falls back to a <TypePlate> when `src` is null.
 *
 * The gate is NODE_ENV only, with no filesystem check, because this module is imported by
 * client components and so cannot touch `fs` (lib/gallery-files.ts does that for the gallery,
 * which is server-rendered throughout). A clone without the photographs shows two broken frames
 * in `npm run dev`; `npm run check:photos` reports what is missing.
 *
 * Each slot's `label` — the shot brief — is deliberately left in place. A documentary frame of
 * a class is not the close-up craft photography the brand system asks for here, so these slots
 * are borrowed from, not filled.
 */
function galleryPhoto(src: string): string | null {
  return GALLERY_VISIBLE ? src : null;
}

export const imageSlots: Record<ImageSlotKey, ImageSlotDef> = {
  "hero-founder": {
    src: "/images/hero-founder.jpg",
    alt: "The founder of KALA Beauty & Fashion Academy seated at her makeup vanity",
    label: "Hero — founder portrait, dark neutral background, negative space left",
    // She sits at ~76% across this 2.4:1 image. On a phone the frame is a narrow slice of it,
    // so anchor there (87% puts her face about 60% across the slice, clear of the edge); the
    // small y keeps the top of her hair in frame on desktop.
    focus: "87% 10%",
  },
  "journey-intro": {
    src: null,
    alt: "A KALA student practising at the academy",
    label: "Journey · intro — a student practising, natural light, cinematic and unposed",
  },
  "journey-craft": {
    src: null,
    alt: "Hands at work on a KALA craft",
    label: "Journey · Craft — hands at work: brush, needle, cone or pleats, tight crop",
  },
  "journey-confidence": {
    src: null,
    alt: "A KALA trainer guiding a student through a technique",
    label: "Journey · Confidence — trainer and student together, guidance in progress",
  },
  "journey-career": {
    src: null,
    alt: "Finished work presented by a KALA student",
    label: "Journey · Career — a finished look, garment or drape, presented with pride",
  },
  "journey-closing": {
    // Supplied by the academy, and the one image here with no people in it: a styled flat lay of
    // the five crafts' tools — brushes and a palette, a comb and towels, mehendi cones and henna,
    // silk and a border, thread, tape and shears — with the middle left plain for the words.
    //
    // No people means no publication permission to wait for, so unlike the two craft frames this
    // one lives in /public/images, is committed, and goes live. It is arranged studio artwork
    // rather than a photograph of the academy's own kit; it stands for the crafts, and claims
    // nothing about the rooms or the equipment, which is why it is safe where they were not.
    src: "/images/journey-closing.jpg",
    // Decorative. It carries nothing the words do not, and the backdrop is hidden from assistive
    // technology — an empty alt is the right value here, not a missing one.
    alt: "",
    label: "Journey · Closing — flat lay of the five crafts' tools, objects at the edges, calm centre",
  },
  "craft-makeup": {
    // A RETOUCHED frame, supplied by the academy — not a documentary photograph.
    //
    // It derives from the same moment as /gallery/training-04.jpg (the trainer, the student,
    // her pose, the sponge at the cheek and both faces are the original's), but the room behind
    // them has been regenerated: the mirror, the lighting, the brush sets, the window and the
    // chair are not the room the class was held in. Keep that distinction. This file belongs in
    // a course card, which sells the craft; the untouched training-04.jpg stays in the gallery
    // and the First Batch story, which record what actually happened, and must not be swapped
    // for this one.
    //
    // Still consent-gated: the two people are as identifiable as they were before, and the
    // permission that is pending is theirs, not the room's.
    src: galleryPhoto("/gallery/craft-makeup.jpg"),
    alt: "A trainer applying base makeup to a seated student at a mirror station",
    label: "Makeup — trainer or student at work, close and natural",
    // Cropped to 0.624, so a 4:5 arch still drops a fifth of the height and the wide desktop
    // slide nearly half. The heads sit high in the frame; anchoring above centre keeps the
    // trainer's crown in on the card and both faces centred on the slide.
    focus: "50% 20%",
  },
  "craft-beauty": {
    // A RETOUCHED frame, supplied by the academy — not a documentary photograph, exactly as
    // craft-makeup above. Same threading moment as /gallery/training-06.jpg (the trainer, the
    // thread, the client lying back and the student assisting are the original's), with the
    // room behind them regenerated: the window, the lit mirror, the plants and the salon chairs
    // are not the room the class was held in. The untouched training-06.jpg stays in the
    // gallery and the First Batch story and must not be swapped for this one.
    src: galleryPhoto("/gallery/craft-beauty.jpg"),
    alt: "A trainer demonstrating a threading technique while a student assists",
    label: "Beauty — facial, threading or hair care in progress",
    // Cropped to 0.910 — wider than the 4:5 arch, so the card keeps the full height and trims
    // the sides instead. The wide desktop slide still takes a band: anchoring at 25% keeps both
    // standing heads in and the thread near the middle of it.
    focus: "50% 25%",
  },
  "craft-mehendi": {
    // A documentary frame, untouched — a mehendi class in progress, the cone in one hand and
    // a half-finished band of henna on the forearm being worked on. Nothing is staged and
    // nothing behind it has been altered, which is why this one needs no caveat of the kind
    // the two frames above carry.
    src: galleryPhoto("/gallery/craft-mehendi.jpg"),
    alt: "A student applying henna from a cone to a partly finished design on another student's forearm",
    label: "Mehendi — hands, cone work, an intricate bridal design",
    // Cropped to 0.72. The arch keeps nearly the whole height; the wide desktop slide takes a
    // band out of the middle, and anchoring high puts that band on the cone and the henna
    // rather than on the floor.
    focus: "50% 30%",
  },
  // The two crafts below still have no photograph. Nothing shows a saree being pleated or
  // draped, or anything being cut or stitched; what exists for those courses is certificate
  // presentations and group portraits, which show the occasion rather than the craft. Reading
  // a course off what someone is wearing in a group photograph is exactly the inference this
  // project does not make, so these two keep their curriculum plates until the craft is
  // photographed.
  "craft-saree": {
    src: null,
    alt: "Saree draping and pre-pleating training in progress at KALA",
    label: "Saree — hands arranging pleats, bridal draping",
  },
  "craft-fashion": {
    src: null,
    alt: "Tailoring and fashion training in progress at KALA",
    label: "Fashion — measuring, cutting, sewing a blouse",
  },
  "story-classroom": {
    src: null,
    alt: "A KALA trainer correcting a student's technique",
    label: "Method — trainer correcting a student, hands in frame",
  },
  "made-makeup": {
    src: null,
    alt: "Finished makeup by a KALA student",
    label: "Made at KALA — a finished makeup look (large)",
  },
  "made-beauty": {
    src: null,
    alt: "Beauty work by a KALA student",
    label: "Made at KALA — skin or hair work (detail)",
  },
  "made-mehendi": {
    src: null,
    alt: "Mehendi by a KALA student",
    label: "Made at KALA — finished mehendi hand (detail)",
  },
  "made-saree": {
    src: null,
    alt: "A saree draped by a KALA student",
    label: "Made at KALA — a finished saree drape (large)",
  },
  "made-fashion": {
    src: null,
    alt: "A garment stitched by a KALA student",
    label: "Made at KALA — a finished garment (detail)",
  },
  "made-student": {
    src: null,
    alt: "A KALA student with her finished work",
    label: "Made at KALA — a student with her work (detail)",
  },
  "trainer-1": {
    src: null,
    alt: "A KALA trainer",
    label: "Trainer portrait — environmental, in the academy",
  },
  "trainer-2": {
    src: null,
    alt: "A KALA trainer",
    label: "Trainer portrait — environmental, in the academy",
  },
  "trainer-3": {
    src: null,
    alt: "A KALA trainer",
    label: "Trainer portrait — environmental, in the academy",
  },

  // ── Why KALA ───────────────────────────────────────────────────────────────
  "why-hero": {
    src: null,
    alt: "A KALA student mid-technique",
    label: "Why KALA — a student mid-technique, natural light, editorial crop (4:5)",
  },
  "why-craft": {
    src: null,
    alt: "Close-up of hands working at KALA",
    label: "Craft — close-up of hands working: brush, needle, cone or pleats (4:5)",
  },
  "why-watch": {
    src: null,
    alt: "A KALA trainer demonstrating a technique",
    label: "Watch — a trainer demonstrating a technique to the class",
  },
  "why-practice": {
    src: null,
    alt: "A KALA student practising a technique",
    label: "Practice — a student repeating the technique, trainer nearby",
  },
  "why-create": {
    src: null,
    alt: "A KALA student building a complete piece",
    label: "Create — a student building a complete look, drape or garment",
  },
  "why-refine": {
    src: null,
    alt: "Finishing detail work by a KALA student",
    label: "Refine — detail work: finishing, fitting, correcting",
  },
  "why-present": {
    src: null,
    alt: "A KALA student presenting finished work",
    label: "Present — a finished piece, shown with pride",
  },
  "why-career": {
    src: null,
    alt: "Finished work by a KALA student",
    label: "Career — finished student work, composed like a portfolio piece (wide)",
  },
  "why-making-1": {
    src: null,
    alt: "Hands styling hair or applying makeup",
    label: "Making — hands styling hair or applying makeup (4:5)",
  },
  "why-making-2": {
    src: null,
    alt: "Fabric, needle and thread",
    label: "Making — fabric, needle and thread, tight detail (1:1)",
  },
  "why-making-3": {
    src: null,
    alt: "A KALA student working beside a trainer",
    label: "Making — a student working beside a trainer (3:2)",
  },
  "why-making-4": {
    src: null,
    alt: "Tools of the craft laid out",
    label: "Making — tools laid out: brushes, cones, pins (1:1 detail)",
  },

  // ── People (Why KALA + About) ──────────────────────────────────────────────
  "people-founder": {
    src: null,
    alt: "Portrait of the founder of KALA Beauty & Fashion Academy",
    label: "The founder — environmental portrait in the academy (3:4)",
  },
  "people-trainer": {
    src: null,
    alt: "A KALA trainer guiding a student",
    label: "A trainer guiding a student — hands in frame (4:5)",
  },
  "people-student": {
    src: null,
    alt: "A KALA student concentrating on her work",
    label: "A student concentrating on the work (1:1)",
  },
  "people-class": {
    src: null,
    alt: "A KALA class working together",
    label: "The class together — a small group at work (4:3)",
  },

  // ── About ──────────────────────────────────────────────────────────────────
  "about-academy": {
    src: null,
    alt: "The KALA academy",
    label: "The academy — the learning space in natural light, composed and calm (4:5)",
  },

  // ── The Work ───────────────────────────────────────────────────────────────
  "work-wide": {
    src: null,
    alt: "Finished student projects together",
    label: "Student projects — a wide, composed shot of finished work together (21:9)",
  },
  // Three per craft — lead, detail, process. Subjects stay inside what each course
  // actually teaches (see data/courses.ts).
  // Three frames the academy supplied, all consent-gated like the gallery. The captions in
  // data/work.ts name what is actually in each one — the briefs below describe what would
  // replace them in a commissioned shoot, and are left in place for that reason.
  "work-makeup-1": {
    src: galleryPhoto("/gallery/work-makeup-1.jpg"),
    alt: "A trainer working on a seated student's face at the mirror station while another student works behind them",
    label: "The Work · makeup — a finished bridal makeup look, face and shoulders (4:5)",
    focus: "50% 35%",
  },
  "work-makeup-2": {
    // Cut from the middle panel of the academy's own before/after — the finished look only.
    // The "before" half of that composition is never used here: this page is about the work,
    // and a bare-faced frame of a named person needs her own permission, not the academy's.
    src: galleryPhoto("/gallery/work-makeup-2.jpg"),
    alt: "A finished bridal makeup look with jewellery, photographed against a flower arch",
    label: "The Work · makeup — eye and lash detail on a finished look (1:1)",
  },
  "work-makeup-3": {
    src: galleryPhoto("/gallery/work-makeup-3.jpg"),
    alt: "Lip colour being applied with a brush at a makeup station, the palette open beside them",
    label: "The Work · makeup — makeup in progress, brush in frame (3:2)",
  },
  "work-beauty-1": {
    src: null,
    alt: "A finished facial or skin-care result",
    label: "The Work · beauty — a finished facial or skin-care result, calm and natural (4:5)",
  },
  "work-beauty-2": {
    src: null,
    alt: "Threading or brow-shaping detail",
    label: "The Work · beauty — threading or brow-shaping detail (1:1)",
  },
  "work-beauty-3": {
    src: null,
    alt: "Hair spa or colour work in progress",
    label: "The Work · beauty — hair spa or colour work in progress (3:2)",
  },
  // The best student work in the whole set, and the only craft with a start-to-finish arc:
  // practice strokes, the cone in hand, and a completed full-hand bridal design. All three
  // are untouched documentary frames.
  "work-mehendi-1": {
    src: galleryPhoto("/gallery/work-mehendi-1.jpg"),
    alt: "A completed full-hand bridal mehendi design — elephants, mandala and floral bands from fingertips to forearm",
    label: "The Work · mehendi — a finished bridal mehendi hand, full design (3:4)",
  },
  "work-mehendi-2": {
    src: galleryPhoto("/gallery/work-mehendi-2.jpg"),
    alt: "A henna cone held against a partly finished band of mehendi on a forearm",
    label: "The Work · mehendi — close detail of floral or mandala linework (1:1)",
  },
  "work-mehendi-3": {
    src: galleryPhoto("/gallery/work-mehendi-3.jpg"),
    alt: "A student applying mehendi to another student's arm, working from a design held up on a phone",
    label: "The Work · mehendi — cone work in progress, steady hands (3:2)",
  },
  "work-saree-1": {
    src: null,
    alt: "A finished bridal saree drape",
    label: "The Work · saree — a finished bridal saree drape, full length (3:4)",
  },
  "work-saree-2": {
    src: null,
    alt: "Saree pleats arranged by hand",
    label: "The Work · saree — pleats arranged by hand, close crop (1:1)",
  },
  "work-saree-3": {
    src: null,
    alt: "Saree pinning and finishing in progress",
    label: "The Work · saree — pinning and finishing in progress (3:2)",
  },
  "work-fashion-1": {
    src: null,
    alt: "A finished blouse stitched by a KALA student",
    label: "The Work · fashion — a finished blouse or garment, styled simply (4:5)",
  },
  "work-fashion-2": {
    src: null,
    alt: "Stitching and seam detail",
    label: "The Work · fashion — stitching and seam detail (1:1)",
  },
  "work-fashion-3": {
    src: null,
    alt: "Measuring and cutting in progress",
    label: "The Work · fashion — measuring, pattern or cutting in progress (3:2)",
  },
};

export function craftSlot(category: CourseCategory): ImageSlotKey {
  return `craft-${category}`;
}

/**
 * True when every given slot has a photograph. Sections built around photography use this to
 * fall back to a text-only layout, or to leave the page altogether, instead of showing empty
 * frames — and they come back by themselves once the photographs are registered above.
 */
export function hasPhotos(...slots: ImageSlotKey[]): boolean {
  return slots.every((slot) => imageSlots[slot].src !== null);
}
