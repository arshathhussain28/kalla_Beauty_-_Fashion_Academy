"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { GalleryCategoryData, GalleryPhoto } from "@/data/gallery";
import { ClipReveal } from "@/components/editorial/ClipReveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Lightbox, type LightboxItem } from "@/components/work/Lightbox";
import { cn } from "@/lib/utils";

/**
 * The academy gallery: a sticky category filter, one section per category, and the shared
 * full-screen viewer.
 *
 * Unlike The Work — where every frame is composed to a fixed aspect ratio — these are
 * supplied photographs in whatever shape the phone took them, from a 1:2.2 portrait to a
 * 2.2:1 landscape. They are therefore laid out in masonry columns and rendered at their
 * natural proportions: nothing is cropped to fit a grid, stretched or upscaled.
 */
export function GalleryBrowser({ categories }: { categories: GalleryCategoryData[] }) {
  const [filter, setFilter] = useState<string>("all");
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const topRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  // Both true until measured, which is the "it all fits" state — so a row that does fit never
  // flashes a fade on first paint.
  const [railEdges, setRailEdges] = useState({ start: true, end: true });

  const measureRail = useCallback(() => {
    const el = railRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setRailEdges({ start: el.scrollLeft <= 1, end: el.scrollLeft >= max - 1 });
  }, []);

  // Measured after layout, and again whenever the window changes width: how much of the row
  // is off-screen is a question only the browser can answer.
  useEffect(() => {
    measureRail();
    window.addEventListener("resize", measureRail);
    return () => window.removeEventListener("resize", measureRail);
  }, [measureRail]);

  const visible = useMemo(
    () => categories.filter((category) => filter === "all" || category.slug === filter),
    [categories, filter]
  );

  // Everything currently on screen, in reading order — what the viewer steps through.
  const items = useMemo<LightboxItem[]>(
    () =>
      visible.flatMap((category) =>
        category.photos.map((photo) => ({
          id: photo.src,
          src: photo.src,
          alt: photo.alt,
          label: category.label,
          caption: photo.caption,
        }))
      ),
    [visible]
  );

  const open = useCallback(
    (src: string) => {
      const index = items.findIndex((item) => item.id === src);
      if (index >= 0) setOpenIndex(index);
    },
    [items]
  );

  function chooseFilter(next: string) {
    setFilter(next);
    // Don't strand the reader below the end of a shorter selection.
    const top = topRef.current;
    if (top) {
      const target = top.getBoundingClientRect().top + window.scrollY - 72;
      if (window.scrollY > target) window.scrollTo({ top: target, behavior: "auto" });
    }
  }

  const options = [
    { value: "all", label: "All" },
    ...categories.map((category) => ({ value: category.slug, label: category.label })),
  ];

  return (
    <div ref={topRef}>
      {categories.length > 1 && (
        <div className="sticky top-[72px] z-30 border-y border-border bg-cream/90 backdrop-blur-md">
          {/* The academy keeps adding collections, and past about eight the row is wider than
              the screen. It has always scrolled; what it lacked was any sign that it does. A
              fade on whichever side still has labels behind it says so without a scrollbar,
              and both fades disappear when the whole row fits. */}
          <div className="relative mx-auto max-w-[1200px]">
            <div
              ref={railRef}
              onScroll={measureRail}
              className="rail flex items-center gap-6 overflow-x-auto px-6 lg:px-12"
            >
            <p className="hidden shrink-0 text-descriptor uppercase tracking-[0.3em] text-rose-deep sm:block">
              Browse
            </p>
            <div role="group" aria-label="Filter the gallery" className="flex">
              {options.map((option) => {
                const active = filter === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => chooseFilter(option.value)}
                    className={cn(
                      "relative h-12 shrink-0 px-4 text-[13px] font-medium uppercase tracking-[0.16em] transition-colors",
                      active ? "text-wine" : "text-ink-muted hover:text-ink"
                    )}
                  >
                    {option.label}
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute inset-x-4 bottom-0 h-px origin-left bg-wine transition-transform duration-500 ease-out",
                        active ? "scale-x-100" : "scale-x-0"
                      )}
                    />
                  </button>
                );
              })}
            </div>
            </div>
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-cream to-transparent transition-opacity duration-300",
                railEdges.start ? "opacity-0" : "opacity-100"
              )}
            />
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-cream to-transparent transition-opacity duration-300",
                railEdges.end ? "opacity-0" : "opacity-100"
              )}
            />
          </div>
        </div>
      )}

      <div key={filter}>
        {visible.map((category, position) => (
          <GallerySection
            key={category.slug}
            category={category}
            index={categories.indexOf(category)}
            tone={position % 2 === 0 ? "white" : "cream"}
            onOpen={open}
          />
        ))}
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

function GallerySection({
  category,
  index,
  tone,
  onOpen,
}: {
  category: GalleryCategoryData;
  index: number;
  tone: "cream" | "white";
  onOpen: (src: string) => void;
}) {
  const count = category.photos.length;
  // Masonry, so a tall portrait and a wide group shot can sit side by side without either
  // being cropped. A lone photograph gets a frame instead of a one-item column.
  const columns = count === 1 ? "" : count === 2 ? "sm:columns-2" : "sm:columns-2 lg:columns-3";

  return (
    <section
      id={category.slug}
      className={cn(
        "scroll-mt-24 px-6 py-16 lg:px-12 lg:py-24",
        tone === "cream" ? "bg-cream" : "bg-white"
      )}
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          eyebrow={String(index + 1).padStart(2, "0")}
          title={category.label}
          description={category.line}
        />

        <div className={cn("mt-12", columns, "gap-6 [&>*]:mb-6")}>
          {category.photos.map((photo, i) => (
            <PhotoFrame
              key={photo.src}
              photo={photo}
              label={category.label}
              count={count}
              delay={Math.min(i, 2) * 0.12}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * What the frame is actually rendered at, so `next/image` can pick a source that is at
 * least that wide. Getting this wrong is invisible in code review and very visible on the
 * page: with a flat "380px" every frame was served a 380px file and then stretched — the
 * lone landscape to 900px — which is exactly the softness these photographs cannot afford,
 * having come from phone cameras to begin with. The widths below track the 1200px container:
 * three masonry columns ≈ 384px, two ≈ 588px, a lone landscape up to 900px.
 */
function sizesFor(count: number, portrait: boolean): string {
  if (count === 1) {
    return portrait ? "(min-width: 640px) 440px, 100vw" : "(min-width: 1024px) 920px, 100vw";
  }
  if (count === 2) return "(min-width: 640px) 600px, 100vw";
  return "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw";
}

function PhotoFrame({
  photo,
  label,
  count,
  delay,
  onOpen,
}: {
  photo: GalleryPhoto;
  label: string;
  count: number;
  delay: number;
  onOpen: (src: string) => void;
}) {
  const portrait = photo.height > photo.width;
  const alone = count === 1;

  return (
    <figure
      className={cn(
        "group break-inside-avoid",
        // One photograph on its own would stretch the full column width; a portrait is
        // held to a readable size instead of towering down the page.
        alone && (portrait ? "mx-auto max-w-[420px]" : "mx-auto max-w-[900px]")
      )}
    >
      <button
        type="button"
        onClick={() => onOpen(photo.src)}
        aria-label={`View larger: ${photo.caption}`}
        className="block w-full cursor-zoom-in"
      >
        <ClipReveal delay={delay}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizesFor(count, portrait)}
          // Never drawn wider than the file is: these came from phone cameras and one of
          // them is only 529 px across after its crop. Blowing a supplied photograph up
          // past its own resolution is the one thing that makes a real picture look worse
          // than no picture, so the frame gives way instead and the image sits centred.
            style={{ maxWidth: photo.width }}
            className="mx-auto h-auto w-full transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
          />
        </ClipReveal>
      </button>
      <figcaption className="mt-3 flex items-baseline justify-between gap-4 px-0.5">
        <span className="text-descriptor uppercase tracking-[0.3em] text-rose-deep">{label}</span>
        <span className="text-small text-ink-muted transition-colors duration-500 group-hover:text-wine">
          {photo.caption}
        </span>
      </figcaption>
    </figure>
  );
}
