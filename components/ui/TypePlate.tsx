import { cn } from "@/lib/utils";

/**
 * A typographic plate: what fills a photograph's frame while there is no photograph.
 *
 * The site was built with AI-generated concept images, which have been removed — generated
 * people must not stand in for the academy's real students and trainers. But several
 * compositions are built around the shape of an image: the arch in the craft section, the
 * stage frames in the KALA Journey. Leaving those empty would either break the layout or
 * show a blank block that reads as unfinished.
 *
 * So the frame keeps its shape and is filled with real content instead — the craft's
 * curriculum, the stage's method — set as an editorial plate. It is deliberately NOT a
 * placeholder: no "coming soon", no watermark, nothing a visitor would read as missing.
 * When the photograph is registered in data/images.ts the plate disappears on its own.
 */
export interface TypePlateProps {
  eyebrow?: string;
  /** Omit to let the index lead — the plate then reads as a contents page. */
  title?: string;
  lead?: string;
  /** A short ruled index under the title — e.g. the course's modules, the stage's method. */
  index?: string[];
  tone?: "wine" | "cream";
  /** "lead" for a large frame (the arch, a stage); "support" for a card-sized one. */
  size?: "lead" | "support";
  className?: string;
}

// A woven motif — thread on fabric, at the edge of visibility. Pure CSS, so it costs
// nothing to load and never looks like an image that failed.
const WEAVE =
  "bg-[repeating-linear-gradient(45deg,currentColor_0_1px,transparent_1px_7px)] opacity-[0.07]";

export function TypePlate({
  eyebrow,
  title,
  lead,
  index,
  tone = "cream",
  size = "lead",
  className,
}: TypePlateProps) {
  const dark = tone === "wine";

  return (
    <div
      className={cn(
        "relative isolate flex flex-col justify-end overflow-hidden",
        dark ? "bg-wine text-cream" : "bg-cream-deep text-ink",
        size === "lead" ? "p-8 sm:p-10 lg:p-14" : "p-6",
        className
      )}
    >
      <div aria-hidden="true" className={cn("absolute inset-0 -z-10", WEAVE)} />
      {/* A light that falls from the top, so the plate has the same depth as a photograph
          and does not read as a flat swatch. */}
      <div
        aria-hidden="true"
        className={cn(
          "absolute inset-0 -z-10 bg-gradient-to-b",
          dark ? "from-wine-soft/70 via-wine/40 to-wine-deep/80" : "from-white/70 via-transparent to-rose-light/40"
        )}
      />
      {eyebrow && (
        <p
          className={cn(
            "text-descriptor uppercase tracking-[0.3em]",
            dark ? "text-rose-light" : "text-rose-deep"
          )}
        >
          {eyebrow}
        </p>
      )}

      {title && (
        <p
          className={cn(
            "mt-3 font-display font-semibold leading-[1.05] tracking-[0.01em]",
            size === "lead" ? "text-h1 lg:text-display" : "text-h2"
          )}
        >
          {title}
        </p>
      )}

      <span
        aria-hidden="true"
        className={cn("mt-6 block h-px w-16", dark ? "bg-rose-light/60" : "bg-rose")}
      />

      {lead && (
        <p
          className={cn(
            "mt-6 max-w-sm text-body",
            dark ? "text-cream/80" : "text-ink-muted"
          )}
        >
          {lead}
        </p>
      )}

      {index && index.length > 0 && (
        <ul
          className={cn(
            "mt-6 space-y-0",
            size === "lead" ? "max-w-sm" : "max-w-none"
          )}
        >
          {index.map((entry) => (
            <li
              key={entry}
              className={cn(
                "border-t py-2.5",
                dark ? "border-cream/15 text-cream/85" : "border-border text-ink",
                size === "support"
                  ? "py-2 text-descriptor uppercase tracking-[0.18em]"
                  : // With no title the index IS the heading, so it carries the weight.
                    title
                    ? "text-small"
                    : "font-display text-h3 leading-snug"
              )}
            >
              {entry}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
