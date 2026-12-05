"use client";

import { m, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useCallback, useMemo, useRef, useState } from "react";
import type { FirstBatchGroup, GalleryItem, GallerySection } from "@/data/gallery";
import { Lightbox, type LightboxItem } from "@/components/work/Lightbox";
import { balanceColumns } from "@/lib/masonry";
import { EASE_CINEMATIC, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The First Batch story: three movements down the page, joined by a line that draws as you
 * scroll — the same device the About page uses for Craft → Confidence → Career, because
 * this is the same kind of progression and should read as one.
 *
 * Each movement leads with one photograph and sets the rest around it at their own
 * proportions. Nothing is cropped to a grid.
 */
export function FirstBatchStory({
  sections,
}: {
  sections: GallerySection<FirstBatchGroup>[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });

  const items = useMemo<LightboxItem[]>(
    () =>
      sections.flatMap((section) =>
        section.photos.map((photo) => ({
          id: photo.src,
          src: photo.src,
          alt: photo.alt,
          label: section.label,
          caption: photo.caption,
        }))
      ),
    [sections]
  );

  const open = useCallback(
    (src: string) => {
      const index = items.findIndex((item) => item.id === src);
      if (index >= 0) setOpenIndex(index);
    },
    [items]
  );

  return (
    <>
      <ol ref={ref} className="relative mt-16 space-y-20 pl-8 lg:mt-24 lg:space-y-32 lg:pl-10">
        <span
          aria-hidden="true"
          className="absolute bottom-0 left-[7px] top-0 w-px bg-border"
        />
        <m.span
          data-reveal
          aria-hidden="true"
          style={{ scaleY: scrollYProgress }}
          className="absolute bottom-0 left-[7px] top-0 w-px origin-top bg-wine"
        />

        {sections.map((section, index) => (
          <Movement
            key={section.slug}
            section={section}
            number={String(index + 1).padStart(2, "0")}
            onOpen={open}
          />
        ))}
      </ol>

      <Lightbox
        items={items}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onIndexChange={setOpenIndex}
      />
    </>
  );
}

function Movement({
  section,
  number,
  onOpen,
}: {
  section: GallerySection<FirstBatchGroup>;
  number: string;
  onOpen: (src: string) => void;
}) {
  // The lead frame: the one the academy marked featured, else the widest — a group shot
  // carries a movement better than a tight portrait.
  const widest = section.photos.reduce((current, photo) =>
    photo.width / photo.height > current.width / current.height ? photo : current
  );
  const lead = section.photos.find((photo) => photo.featured) ?? widest;
  const rest = section.photos.filter((photo) => photo !== lead);

  // The lead's own shape decides the frame it gets. A portrait given seven columns is drawn
  // over a thousand pixels tall and swallows the movement; held narrower it leads without
  // dominating, and the rest get the room instead. Nothing is cropped either way.
  const tall = lead.height > lead.width;

  // Two shapes, chosen by how much there is to show. One or two supporting frames sit
  // beside the lead. Three or more get a run of their own underneath it, because a single
  // column of five portraits stacked beside one landscape frame is a column a metre tall —
  // and because nothing may be silently dropped to make a layout fit.
  const beside = rest.length > 0 && rest.length <= 2;
  const below = rest.length > 2;

  return (
    <li className="relative">
      <m.span
        data-reveal
        aria-hidden="true"
        initial={{ scale: 0.4, opacity: 0.3 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, margin: "0px 0px -40% 0px" }}
        transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
        className="absolute -left-8 top-2 h-[15px] w-[15px] rounded-full bg-wine lg:-left-10"
      />

      <m.div
        data-reveal
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.8, ease: EASE_CINEMATIC }}
      >
        <p className="flex items-center gap-4 text-eyebrow font-medium uppercase tracking-[0.24em]">
          <span className="text-rose-deep">{number}</span>
          <span aria-hidden="true" className="h-px w-10 bg-rose" />
        </p>
        <h3 className="mt-4 font-display text-[32px] font-semibold leading-[1.1] tracking-[0.01em] text-ink lg:text-h1">
          {section.label}
        </h3>
        {section.line && <p className="mt-3 text-body text-ink-muted">{section.line}</p>}
      </m.div>

      {below ? (
        <div className="mt-8">
          <LeadFrame
            photo={lead}
            className={tall ? "mx-auto w-full max-w-[560px]" : ""}
            sizes={tall ? "(min-width: 1024px) 560px, 100vw" : "(min-width: 1024px) 1160px, 100vw"}
            rounded={tall ? "lg:rounded-t-[140px]" : ""}
            onOpen={onOpen}
          />

          {/* Masonry, exactly as the homepage gallery does it: the supporting frames keep
              their own proportions and flow into whichever column has room. */}
          <div className="mt-6 gap-6 sm:columns-2 lg:mt-10 lg:columns-3 [&>*]:mb-6">
            {balanceColumns(rest, 3).map((photo, index) => (
              <Frame
                key={photo.src}
                photo={photo}
                delay={Math.min(index, 4) * 0.1}
                className="break-inside-avoid"
                sizes="(min-width: 1024px) 400px, (min-width: 640px) 46vw, 100vw"
                onOpen={onOpen}
              />
            ))}
          </div>
        </div>
      ) : (
        <div className={cn("mt-8 grid gap-6", beside && "lg:grid-cols-12 lg:items-start")}>
          <Frame
            photo={lead}
            className={cn(beside && (tall ? "lg:col-span-5" : "lg:col-span-7"))}
            sizes={
              !beside
                ? "(min-width: 1024px) 1100px, 100vw"
                : tall
                  ? "(min-width: 1024px) 480px, 100vw"
                  : "(min-width: 1024px) 680px, 100vw"
            }
            // The arch only where its dome sits in empty space above the subject; a wide
            // frame would lose picture to the curve, so it gets a soft corner instead.
            rounded={tall ? "lg:rounded-t-[120px]" : ""}
            onOpen={onOpen}
          />

          {beside && (
            <div
              className={cn(
                "grid gap-6 sm:grid-cols-2",
                tall
                  ? "lg:col-span-6 lg:col-start-7 lg:grid-cols-2"
                  : "lg:col-span-5 lg:grid-cols-1"
              )}
            >
              {rest.map((photo, index) => (
                <Frame
                  key={photo.src}
                  photo={photo}
                  delay={0.12 * (index + 1)}
                  sizes={
                    tall
                      ? "(min-width: 1024px) 300px, (min-width: 640px) 46vw, 100vw"
                      : "(min-width: 1024px) 480px, (min-width: 640px) 46vw, 100vw"
                  }
                  onOpen={onOpen}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </li>
  );
}

/**
 * The lead frame of a movement, with a gentle scroll-linked drift — of the whole frame, not
 * of the image inside it, which would crop it. Same device as the homepage gallery's
 * featured photograph, so the two sections move alike.
 */
function LeadFrame(props: Omit<FrameProps, "delay">) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["12px", "-12px"]);

  return (
    <m.div ref={ref} data-reveal style={{ y }}>
      <Frame {...props} />
    </m.div>
  );
}

interface FrameProps {
  photo: GalleryItem;
  sizes: string;
  delay?: number;
  rounded?: string;
  className?: string;
  onOpen: (src: string) => void;
}

function Frame({ photo, sizes, delay = 0, rounded = "", className, onOpen }: FrameProps) {
  return (
    <m.figure
      data-reveal
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.95, delay, ease: EASE_CINEMATIC }}
      className={cn("group", className)}
    >
      <button
        type="button"
        onClick={() => onOpen(photo.src)}
        aria-label={`View larger: ${photo.caption}`}
        className="block w-full cursor-zoom-in"
      >
        <m.div
          data-reveal
          initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
          whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 1.2, delay, ease: EASE_CINEMATIC }}
          className={cn(
            "overflow-hidden rounded-[10px] transition-shadow duration-700 lg:group-hover:shadow-[0_18px_48px_-24px_rgba(90,20,45,0.45)]",
            rounded
          )}
        >
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            sizes={sizes}
            // Never drawn wider than the file is: these came from phone cameras and one of
            // them is only 529 px across after its crop. Blowing a supplied photograph up
            // past its own resolution is the one thing that makes a real picture look worse
            // than no picture, so the frame gives way instead and the image sits centred.
            style={{ maxWidth: photo.width }}
            className="mx-auto h-auto w-full transition-transform duration-[1100ms] ease-out lg:group-hover:scale-[1.04]"
          />
        </m.div>
      </button>
      <figcaption className="mt-3 text-small text-ink-muted transition-colors duration-500 group-hover:text-wine">
        {photo.caption}
      </figcaption>
    </m.figure>
  );
}
