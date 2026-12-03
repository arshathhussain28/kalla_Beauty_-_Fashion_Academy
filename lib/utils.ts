import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The brand type scale, as declared in app/globals.css (§05/§37). These are font *sizes*,
 * named for the hierarchy rather than for a measurement.
 *
 * tailwind-merge has to be told about them. Out of the box it knows only Tailwind's own
 * `text-xs … text-9xl`, so it filed `text-h2` under the one other group a `text-*` class can
 * belong to — text colour. `cn("text-h2 …", "text-ink")` therefore looked like two colours in
 * conflict and the *size* was silently dropped from the markup. Every SectionHeading title on
 * the site rendered at the inherited 16px instead of 32px because of it, with no error
 * anywhere: the class simply never reached the DOM.
 *
 * Keep this list in step with the `--text-*` tokens in globals.css.
 */
const TYPE_SCALE = [
  "display",
  "h1",
  "h2",
  "h3",
  "quote",
  "body",
  "small",
  "eyebrow",
  "button",
  "descriptor",
] as const;

const twMerge = extendTailwindMerge({
  extend: { classGroups: { "font-size": [{ text: [...TYPE_SCALE] }] } },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
