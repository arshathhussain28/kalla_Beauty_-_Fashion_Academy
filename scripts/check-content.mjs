// Reports what content is still missing, so "is it ready?" has a factual answer.
//
//   npm run check:content            informational, always exits 0
//   npm run check:content -- --strict exits 1 if anything is unready (pre-launch gate)
//
// It reads the data files as text rather than importing them, so it works without a build
// and cannot be broken by a type change.
import { existsSync, readdirSync, readFileSync } from "node:fs";

const strict = process.argv.includes("--strict");
// Comments are stripped before anything is counted. Without this, a line of documentation
// such as "only then set `confirmed: true`" is counted as a confirmed trainer — which it was,
// and the report cheerfully said 1 when the real answer was 0. A readiness report that lies is
// worse than no report.
const stripComments = (src) =>
  src
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .split(/\r?\n/)
    .filter((line) => {
      const t = line.trim();
      return !t.startsWith("//") && !t.startsWith("*");
    })
    .join("\n");

const read = (p) => {
  try {
    return stripComments(readFileSync(p, "utf8"));
  } catch {
    return "";
  }
};

const rows = [];
const add = (area, ready, detail, blocking = true) =>
  rows.push({ area, ready, detail, blocking });

// ── Photographs ──────────────────────────────────────────────────────────────
{
  const src = read("data/images.ts");
  const re = /^\s*"?([a-z0-9-]+)"?:\s*\{([\s\S]*?)\n\s*\},?/gm;
  let m;
  const filled = [];
  const empty = [];
  while ((m = re.exec(src))) {
    if (!/label:/.test(m[2])) continue;
    (/src:\s*"/.test(m[2]) ? filled : empty).push(m[1]);
  }
  const total = filled.length + empty.length;
  add(
    "Photographs",
    empty.length === 0,
    `${filled.length}/${total} slots filled` +
      (empty.length ? ` — ${empty.length} empty (sections using them stay hidden)` : "")
  );

  // Every photo on the site today is an AI concept image; the brief says not to present
  // generated people as real.
  add(
    "Real photography",
    false,
    `${filled.length} images in use are AI-generated concepts — replace before launch (docs/IMAGE-BRIEF.md)`
  );
}

// ── Fees and durations ───────────────────────────────────────────────────────
{
  const src = read("data/courses.ts");
  const pending = (src.match(/pending\(\)/g) || []).length;
  const slugs = (src.match(/slug:\s*"/g) || []).length;
  add(
    "Fees & durations",
    pending === 0,
    pending === 0
      ? `all confirmed across ${slugs} courses`
      : `${pending} field(s) still pending across ${slugs} courses — pages show "Contact us for current fees"`
  );
}

// ── Trainers ─────────────────────────────────────────────────────────────────
{
  const src = read("data/trainers.ts");
  const unconfirmed = (src.match(/confirmed:\s*false/g) || []).length;
  const confirmed = (src.match(/confirmed:\s*true/g) || []).length;
  add(
    "Trainers",
    confirmed > 0,
    confirmed > 0
      ? `${confirmed} confirmed`
      : `0 confirmed (${unconfirmed} placeholder) — the people section stays hidden`
  );
}

// ── Legal ────────────────────────────────────────────────────────────────────
{
  const src = read("data/legal.ts");
  const approved = /LEGAL_STATUS:\s*LegalStatus\s*=\s*"approved"/.test(src);
  add(
    "Privacy & Terms",
    approved,
    approved ? "approved" : 'still "draft" — the pages show a visible draft notice'
  );
}

// ── Business facts ───────────────────────────────────────────────────────────
{
  const src = read("data/site.ts");
  const instagram = !/SITE_INSTAGRAM_URL:\s*string\s*\|\s*null\s*=\s*null/.test(src);
  add("Instagram link", instagram, instagram ? "set" : "not supplied — the footer link is hidden", false);

  const seo = read("lib/seo.ts");
  const hasStreet = /streetAddress/.test(seo);
  add(
    "Street address",
    hasStreet,
    hasStreet ? "present" : "only the town is known — no map pin, and no LocalBusiness data for local search"
  );
}

// ── Academy gallery (event photographs) ──────────────────────────────────────
// Separate from The Work: these are the academy's own event and certificate photographs,
// and they are blocked on a permission question rather than on a missing asset.
{
  const src = read("data/gallery.ts");
  const granted = /GALLERY_CONSENT: PublicationConsent = "granted"/.test(src);
  const held = existsSync("public/gallery")
    ? readdirSync("public/gallery").filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f)).length
    : 0;
  add(
    "Gallery consent",
    granted,
    granted
      ? `published — ${held} photograph(s)`
      : `${held} photograph(s) held locally, unpublished — the page 404s on the live site until ` +
        "the academy confirms written permission from the people in them"
  );
}

// ── Student work / The Work page ─────────────────────────────────────────────
{
  const src = read("data/images.ts");
  const workFilled = (src.match(/"work-[a-z]+-[123]":\s*\{[\s\S]*?src:\s*"/g) || []).length;
  add(
    "The Work page",
    workFilled > 0,
    workFilled > 0
      ? `${workFilled} work photos present`
      : "no work photographs — the page is a placeholder, noindex, and out of the nav"
  );
}

// ── Delivery of enquiries (runtime, not content, but it is the #1 gap) ───────
{
  const configured = !!process.env.LEADS_WEBHOOK_URL;
  add(
    "Enquiry destination",
    configured,
    configured
      ? "LEADS_WEBHOOK_URL is set in this environment"
      : "LEADS_WEBHOOK_URL not set here — check Vercel; without it the live form stores nothing"
  );
}

// ── Report ───────────────────────────────────────────────────────────────────
const pad = (s, n) => String(s).padEnd(n);
const ready = rows.filter((r) => r.ready).length;

console.log(`\nKALA content readiness — ${ready}/${rows.length} ready\n`);
for (const r of rows) {
  const mark = r.ready ? "✓" : r.blocking ? "✗" : "–";
  console.log(`  ${mark} ${pad(r.area, 22)} ${r.detail}`);
}

const blockers = rows.filter((r) => !r.ready && r.blocking);
if (blockers.length) {
  console.log(`\n  ${blockers.length} item(s) must be resolved before a public launch.`);
  console.log("  What to send the client: audit/WHAT_I_NEED_AND_NEXT_STEPS.md");
} else {
  console.log("\n  All launch-blocking content is in place.");
}
console.log("");

process.exit(strict && blockers.length ? 1 : 0);
