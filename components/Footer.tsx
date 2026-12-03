import Image from "next/image";
import Link from "next/link";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText } from "@/components/ui/RevealText";
import { generalEnquiryWhatsAppLink } from "@/lib/whatsapp";
import {
  SITE_INSTAGRAM_URL,
  SITE_LOCATION,
  SITE_PHONE_DISPLAY,
  SITE_PHONE_TEL,
} from "@/data/site";
import { GALLERY_VISIBLE } from "@/data/gallery";
import { WORK_READY } from "@/data/work";

// §16 Website System: Deep Wine ground, cream type, rose-gold hairline above, three
// columns, monogram bottom-left. The closing statement and CTA sit above the columns, so
// the last thing a reader meets on any page is the idea and a way to act on it.
const EXPLORE_LINKS = [
  { href: "/courses", label: "Courses" },
  { href: "/why-kala", label: "Why KALA" },
  ...(WORK_READY ? [{ href: "/the-work", label: "The Work" }] : []),
  ...(GALLERY_VISIBLE ? [{ href: "/gallery", label: "Gallery" }] : []),
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="border-t border-rose bg-wine-deep text-cream">
      <div className="mx-auto max-w-[1200px] px-6 py-16 lg:px-12 lg:py-20">
        <div className="grid gap-10 border-b border-cream/15 pb-14 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pb-16">
          <RevealText
            as="p"
            text="Craft. Confidence. Career."
            stagger={0.09}
            className="font-display text-[40px] font-semibold leading-[1.05] tracking-[0.01em] lg:col-span-7 lg:text-display"
          />
          <Reveal delay={0.3} className="lg:col-span-5 lg:justify-self-end">
            <p className="text-eyebrow font-medium uppercase tracking-[0.24em] text-rose-light">
              Ready to craft your future?
            </p>
            {/* Two quiet links, not a button: several pages end on a wine CTA band right
                above this, and a second filled button would just repeat it. */}
            <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-4">
              <ArrowLink
                href={generalEnquiryWhatsAppLink({ source: "footer" })}
                tone="cream"
                external
              >
                Talk to KALA
              </ArrowLink>
              <ArrowLink href="/courses" tone="cream">
                Explore Courses
              </ArrowLink>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-12 sm:grid-cols-3">
          <div className="flex flex-col items-start gap-4">
            {/* items-start matters here: a flex-col container defaults to
                align-items: stretch, which was forcing this image to the column's
                full width and squashing/stretching it despite w-auto. */}
            {/* Stacked, not side-by-side — this column is too narrow at sm/md for the
                tracked descriptor to sit next to the icon without wrapping mid-word. */}
            {/* alt="" — decorative right above the "KALA" text. */}
            <Image
              src="/brand/kala-icon.jpg?v=3"
              alt=""
              width={944}
              height={944}
              sizes="48px"
              className="h-12 w-auto rounded-sm"
            />
            <span className="flex flex-col">
              <span className="font-display text-2xl font-semibold leading-none tracking-[0.01em] text-cream">
                KALA
              </span>
              <span className="mt-1.5 text-descriptor font-sans uppercase tracking-[0.2em] text-rose-light">
                Beauty &amp; Fashion Academy
              </span>
            </span>
            <p className="max-w-[26ch] text-small text-cream/75">
              We teach the craft. You keep the confidence.
            </p>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-eyebrow font-medium uppercase tracking-[0.24em] text-rose-light">
              Explore
            </p>
            {/* gap-2 + py-1 rather than gap-3: the links keep the same rhythm, but each one is
                tall enough to be a comfortable tap target (WCAG 2.2 target size, 24px). */}
            <nav className="flex flex-col gap-2">
              {EXPLORE_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-block py-1 text-small text-cream/85 transition-colors hover:text-rose-light"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4">
            <p className="text-eyebrow font-medium uppercase tracking-[0.24em] text-rose-light">
              Get in Touch
            </p>
            <div className="flex flex-col gap-2 text-small text-cream/85">
              <a
                href={generalEnquiryWhatsAppLink({ source: "footer-link" })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 transition-colors hover:text-rose-light"
              >
                WhatsApp Us
              </a>
              <a
                href={`tel:${SITE_PHONE_TEL}`}
                className="inline-block py-1 transition-colors hover:text-rose-light"
              >
                Call {SITE_PHONE_DISPLAY}
              </a>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(`KALA Beauty and Fashion Academy, ${SITE_LOCATION}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block py-1 transition-colors hover:text-rose-light"
              >
                {SITE_LOCATION} — Find Us on Google Maps
              </a>
              {SITE_INSTAGRAM_URL && (
                <a
                  href={SITE_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block py-1 transition-colors hover:text-rose-light"
                >
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-cream/15 pt-8 text-descriptor uppercase tracking-[0.3em] text-cream/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} KALA Beauty and Fashion Academy</p>
          <div className="-my-1.5 flex gap-6">
            <Link href="/privacy" className="inline-block py-1.5 hover:text-rose-light">
              Privacy Policy
            </Link>
            <Link href="/terms" className="inline-block py-1.5 hover:text-rose-light">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
