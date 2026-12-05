"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useCallback, useMemo, useRef, useState } from "react";
import type { GalleryCategory, GalleryItem, GallerySection } from "@/data/gallery";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Lightbox, type LightboxItem } from "@/components/work/Lightbox";
import { balanceColumns } from "@/lib/masonry";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The homepage gallery: a filter, one featured photograph, and the rest in masonry.
 *
 * These are supplied photographs, not commissioned ones — a 1:2.2 portrait and a 2.2:1
 * group shot can sit side by side — so nothing here crops to a grid. Every frame takes the
 * photograph's own proportions, and the layout adapts to them instead: the featured frame
 * is narrow for a portrait and wide for a landscape, and the rest flow in masonry columns.
 * Faces, certificates and hands are therefore never cut, and nothing is upscaled.
 */
/**
 * How many supporting frames the homepage shows behind the featured one. The homepage is a
 * taste of the gallery, not the archive: /gallery holds every frame and the link underneath
 * carries the full count. Past a run of about ten the section stops reading as a section
 * and starts reading as a scroll.
 */
const HOME_SUPPORTING = 9;

export function HomeGalleryBrowser({
  sections,
}: {
  sections: GallerySection<GalleryCategory>[];
}) {
  const [filter, setFilter] = useState<GalleryCategory | "all">("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const { featured, rest, items } = useMemo(() => {
    const pool =
      filter === "all"
        ? sections.flatMap((section) => section.photos)
        : (sections.find((section) => section.slug === filter)?.photos ?? []);

    // The lead frame for the current selection: the one marked featured, else the first.
    const lead = pool.find((photo) => photo.featured) ?? pool[0];
    const supporting = balanceColumns(
      pool.filter((photo) => photo !== lead).slice(0, HOME_SUPPORTING),
      3
    );

    // The lightbox browses exactly what is on screen, so prev/next never walks off into
    // photographs the visitor has no way to see.
    const shown = lead ? [lead, ...supporting] : [];
    const lightbox: LightboxItem[] = shown.map((photo) => ({
      id: photo.src,
      src: photo.src,
      alt: photo.alt,
      label: photo.collection,
      caption: photo.caption,
    }));

    return { featured: lead, rest: supporting, items: lightbox };
  }, [sections, filter]);

  const open = useCallback(
    (src: string) => {
      const index = items.findIndex((item) => item.id === src);
      if (index >= 0) setOpenIndex(index);
    },
    [items]
  );

  // "All Moments" first, then only the categories that have photographs.
  const options: { value: GalleryCategory | "all"; label: string }[] = [
    { value: "all", label: "All Moments" },
    ...sections.map((section) => ({ value: section.slug, label: section.label })),
  ];

  if (!featured) return null;

  return (
    <div>
      {sections.length > 1 && (
        <div
          role="group"
          aria-label="Filter the gallery"
          className="mt-10 flex flex-wrap gap-x-2 gap-y-2"
        >
          {options.map((option, index) => {
            const active = filter === option.value;
            return (
              <m.button
                key={option.value}
                data-reveal
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(option.value)}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.5, delay: index * 0.05, ease: EASE_CINEMATIC }}
                className={cn(
                  "rounded-full border px-5 py-2.5 text-descriptor uppercase tracking-[0.2em] transition-colors duration-500",
                  active
                    ? "border-wine bg-wine text-cream"
                    : "border-border text-ink-muted hover:border-wine/40 hover:text-wine"
                )}
              >
                {option.label}
              </m.button>
            );
          })}
        </div>
      )}

      {/* Re-keyed on the filter so the entrance plays again for the new selection — that
          replay is the filter transition, rather than a separate animation on top of it. */}
      <div key={filter} className="mt-12 lg:mt-16">
        <Featured photo={featured} onOpen={open} />

        {rest.length > 0 && (
          <div className="mt-6 gap-6 sm:columns-2 lg:mt-10 lg:columns-3 [&>*]:mb-6">
            {rest.map((photo, index) => (
              <Supporting
                key={photo.src}
                photo={photo}
                delay={Math.min(index, 4) * 0.1}
                onOpen={open}
              />
            ))}
          </div>
        )}
      </div>

      <Lightbox
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </div>
  );
}

/** A caption, in the site's voice: the collection, then what the frame shows. */
function Caption({ photo, className }: { photo: GalleryItem; className?: string }) {
  return (
    <figcaption className={cn("flex items-baseline justify-between gap-4", className)}>
      <span className="text-descriptor uppercase tracking-[0.3em] text-rose-deep">
        {photo.collection}
      </span>
      <span className="text-small text-ink-muted transition-colors duration-500 group-hover:text-wine">
        {photo.caption}
      </span>
    </figcaption>
  );
}

/**
 * The lead photograph. Its column follows its shape, in three steps rather than two: a tall
 * portrait is held narrow so it does not tower down the page; a squarish one needs more
 * width, because at five columns it is too short for its row and leaves the band beside it
 * reading as a gap rather than as space; a landscape runs wide. The arch is the brand's one
 * soft shape, and its radius eases off as the frame squares up so the dome never eats
 * picture. Nothing is cropped to fit any of this — only the column changes.
 */
const SHAPES = {
  tall: {
    frame: "lg:col-span-5",
    text: "lg:col-start-7",
    sizes: "(min-width: 1024px) 480px, 100vw",
    rounded: "rounded-t-[140px] lg:rounded-t-[180px]",
  },
  square: {
    frame: "lg:col-span-6",
    text: "lg:col-start-8",
    sizes: "(min-width: 1024px) 600px, 100vw",
    rounded: "rounded-t-[110px] lg:rounded-t-[140px]",
  },
  wide: {
    frame: "lg:col-span-8",
    text: "lg:col-start-10",
    sizes: "(min-width: 1024px) 800px, 100vw",
    rounded: "rounded-[12px]",
  },
} as const;

function Featured({ photo, onOpen }: { photo: GalleryItem; onOpen: (src: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  // Gentle drift of the whole frame — not of the image inside it, which would crop it.
  const y = useTransform(scrollYProgress, [0, 1], ["14px", "-14px"]);

  const ratio = photo.width / photo.height;
  const shape = SHAPES[ratio >= 1 ? "wide" : ratio >= 0.72 ? "square" : "tall"];

  return (
    <div
      ref={ref}
      className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10"
    >
      <m.figure
        data-reveal
        style={{ y }}
        className={cn("group", shape.frame)}
      >
        <button
          type="button"
          onClick={() => onOpen(photo.src)}
          aria-label={`View larger: ${photo.caption}`}
          className="block w-full cursor-zoom-in"
        >
          <m.div
            data-reveal
            initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
            whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 1.4, ease: EASE_CINEMATIC }}
            className={cn("overflow-hidden", shape.rounded)}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              sizes={shape.sizes}
          // Never drawn wider than the file is: these came from phone cameras and one of
          // them is only 529 px across after its crop. Blowing a supplied photograph up
          // past its own resolution is the one thing that makes a real picture look worse
          // than no picture, so the frame gives way instead and the image sits centred.
              style={{ maxWidth: photo.width }}
              className="mx-auto h-auto w-full transition-transform duration-[1100ms] ease-out lg:group-hover:scale-[1.03]"
            />
          </m.div>
        </button>
        <Caption photo={photo} className="mt-4 px-0.5" />
      </m.figure>

      <m.div
        data-reveal
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.9, delay: 0.3, ease: EASE_CINEMATIC }}
        className={cn("lg:col-span-3", shape.text)}
      >
        <p className="font-display text-h2 font-medium leading-snug tracking-[0.01em] text-wine">
          {photo.caption}
        </p>
        <span aria-hidden="true" className="mt-5 block h-px w-14 bg-rose" />
        <p className="mt-5 text-small text-ink-muted">{photo.collection}</p>
      </m.div>
    </div>
  );
}

/** A supporting frame in the masonry: natural proportions, nothing cropped. */
function Supporting({
  photo,
  delay,
  onOpen,
}: {
  photo: GalleryItem;
  delay: number;
  onOpen: (src: string) => void;
}) {
  return (
    <m.figure
      data-reveal
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.9, delay, ease: EASE_CINEMATIC }}
      className="group break-inside-avoid"
    >
      <button
        type="button"
        onClick={() => onOpen(photo.src)}
        aria-label={`View larger: ${photo.caption}`}
        className="block w-full cursor-zoom-in"
      >
        <div className="overflow-hidden rounded-[10px] transition-shadow duration-700 lg:group-hover:shadow-[0_18px_48px_-24px_rgba(90,20,45,0.45)]">
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes="(min-width: 1024px) 400px, (min-width: 640px) 48vw, 100vw"
            style={{ maxWidth: photo.width }}
            className="mx-auto h-auto w-full transition-transform duration-[1100ms] ease-out lg:group-hover:scale-[1.04]"
          />
        </div>
      </button>
      <Caption photo={photo} className="mt-3 px-0.5" />
    </m.figure>
  );
}

/** The link out to the full gallery, kept here so the section's client code owns its motion. */
export function GalleryLink({ count }: { count: number }) {
  return (
    <m.div
      data-reveal
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.7, ease: EASE_CINEMATIC }}
      className="mt-12 flex items-baseline gap-6"
    >
      <ArrowLink href="/gallery">See the full gallery</ArrowLink>
      <span className="text-descriptor uppercase tracking-[0.3em] text-ink-muted">
        {count} photograph{count === 1 ? "" : "s"}
      </span>
    </m.div>
  );
}
