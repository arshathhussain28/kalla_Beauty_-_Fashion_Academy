# Changing the content

Every word, price, photograph and phone number on this site lives in one folder: **`data/`**.
Nothing here needs you to understand React. You edit a file, save, and push — the site rebuilds
itself in a couple of minutes.

**Before you start:** run `npm run check:content` to see exactly what is still missing.
Run it again afterwards to confirm you fixed what you meant to.

---

## The rule that governs this whole site

**Nothing unconfirmed is ever shown to a visitor.** A fee stays hidden until someone marks it
confirmed; a trainer stays hidden until someone vouches for them; a photo frame never appears
empty — the section leaves the page instead.

That is deliberate. It means you can never accidentally publish a guess. It also means
**adding real content is what makes sections appear** — if a section seems missing, it is
waiting for its content, not broken.

---

## Fees and durations — `data/courses.ts`

Each course has a `fee` and a `duration` that start as `pending()`:

```ts
duration: pending(),
fee: pending(),
```

To publish a confirmed figure, replace it:

```ts
duration: { value: "45 days", status: "confirmed" },
fee: { value: 35000, status: "confirmed" },
```

- `fee` is a **number**, no `₹` and no commas — the site formats it (35000 → ₹35,000)
- `duration` is free text — "45 days", "3 months", whatever the client actually says

Until both are confirmed the course page shows *"Contact us for current fees"*.

> **Do not guess.** The client's own course document and their poster disagree on pricing.
> Publishing the wrong fee is worse than publishing none.

**Changing course text** — name, tagline, description, modules, career directions — is in the
same file, and is plain text you can edit directly.

---

## Photographs — `data/images.ts`

There are 54 named slots. Each looks like this:

```ts
"work-makeup-1": {
  src: null,
  alt: "A finished bridal makeup look",
  label: "The Work · makeup — a finished bridal look (4:5)",
},
```

To add a photo:

1. Put the file in **`public/images/`** — e.g. `work-makeup-1.jpg`
2. Set `src: "/images/work-makeup-1.jpg"`
3. Write a real `alt` describing what is in the photo (this is what a blind visitor hears, and
   what Google reads)

That's it. The section appears by itself.

**`label` is the shot brief** — what to photograph. It is never shown to visitors. The sizes and
shapes needed are in `docs/IMAGE-BRIEF.md`.

**If a photo looks badly cropped**, add a `focus` point — it tells the browser which part to keep
when the frame is narrow:

```ts
focus: "70% 30%",   // 70% across, 30% down
```

**Sizes:** roughly 1600px on the long edge, JPEG, under ~300KB. The site generates smaller
versions automatically.

### Three course cards borrow a gallery photograph

"Find Your Craft" on the homepage, the course list and each course page all draw on the same
five `craft-*` slots. Two of them now point at the academy's own gallery photographs, because
those photographs genuinely show the craft being taught:

| Slot | File | What it shows | Retouched from |
| --- | --- | --- | --- |
| `craft-makeup` | `/gallery/craft-makeup.jpg` | Base makeup being applied at a mirror station | `training-04.jpg` |
| `craft-beauty` | `/gallery/craft-beauty.jpg` | A threading technique being demonstrated | `training-06.jpg` |
| `craft-mehendi` | `/gallery/craft-mehendi.jpg` | A cone being worked on a half-finished design | — (untouched) |

They go through `galleryPhoto()` in `data/images.ts`, which returns `null` in any production
build. So they appear in a local preview and **not on the live site** — the same promise the
gallery itself keeps, for the same reason: the people in them have not given publication
permission, and the files are not in git.

`craft-mehendi` is different from the other two: it is an **untouched** documentary frame, so
it carries none of the caveats below. Nothing in it has been regenerated.

**`craft-saree` and `craft-fashion` stay empty on purpose.** Nothing in the gallery shows a
saree being pleated or draped, or anything being cut or stitched. What exists for those two
courses is certificate presentations and group portraits, which show the occasion rather than
the craft — and reading a course off what somebody is wearing in a group photograph is exactly
the guess this site does not make. Those two keep their curriculum plates until the craft is
photographed.

### The December intake — mehendi, practicals and a bridal result

Twelve more photographs, in three new collections. None is tagged to the first batch: the
academy has not said which cohort they are, and a room or a face is not evidence of one.

| Collection | Frames | What it shows |
| --- | --- | --- |
| Mehendi Training | 6 | Practice strokes on paper, the cone on skin, one finished full-hand bridal design |
| Makeup & Hair Practicals | 5 | Makeup at the mirror station, lip and eye work, hair curling |
| Bridal Makeover Results | 1 | The academy's own before-and-after panel |

**This is what brought `/the-work` to life.** That page composes each craft chapter around
exactly three photographs and shows nothing until all three exist. Mehendi and makeup now have
their three, so two chapters render, the craft filter appears, and the page leaves the
"being prepared" state — in the local preview. In production it is still the placeholder,
because these photographs are consent-gated like everything else.

The mehendi chapter also changed layout, from `wide-top` to `staircase`. Every mehendi
photograph is vertical — a hand, a forearm, a practice sheet — and a 16:9 lead frame would have
cropped a band out of the middle of each. Saree took the wide lead instead, so the five chapters
still compose differently from one another.

Two frames in this intake need a decision before anything is published:

- **The before-and-after** (`bridal-transformation-01.jpg`) shows one identifiable person
  bare-faced. That is a more personal thing to publish than a classroom photograph, and it
  needs *her own* permission, not only the academy's.
- **One supplied frame was left out entirely.** It was a near-duplicate of the finished bridal
  mehendi, with a student's first name burned into the picture as a caption. The rule here is
  that no student's name is published; a name baked into the pixels cannot be undone later, so
  the frame was dropped and the cleaner angle of the same design kept instead.

**Both are retouched frames, and the distinction matters.** The academy supplied them. In each
one the people, their poses and the work they are doing are the original's — they come from the
same two moments as `training-04.jpg` and `training-06.jpg` — but the rooms behind them have
been regenerated. The lit mirrors, the window, the plants, the brush sets and the salon chairs
are not the rooms these classes were held in.

So they are used where a course card sells the craft, and **only** there. The untouched
`training-04.jpg` and `training-06.jpg` stay in the gallery and in the First Batch story, which
are a record of what actually happened. Do not swap one for the other. If the academy would
rather not show rooms it does not have, point the two slots back at the originals — two lines in
`data/images.ts`, and the only cost is sharpness on the large desktop slide (`training-04.jpg`
is 720px wide, which is all it has).

Being retouched changes nothing about consent: the people are exactly as identifiable as they
were, so both files sit in the gated `/public/gallery/` with the rest.

---

## The academy gallery — `data/gallery.ts`

Photographs of real events at the academy: the opening day, certificate presentations and
batch portraits. This is a **different thing from The Work**, which is the finished-work
portfolio (makeup, beauty, mehendi, saree styling, stitching). A certificate photograph or a
group portrait is not a substitute for a finished-work photograph, and must not be filed
into those slots — the two galleries answer different questions a visitor has.

Five categories, in page order:

| Category | What belongs in it |
| --- | --- |
| Academy Inauguration | The opening day: the premises, guests, staff, kit presentations |
| Student Achievements | One student, one moment — receiving or holding a certificate |
| Tailoring Certificate Distribution | KALA Tailoring Institute certificate days |
| Saree Pre-Pleating Batches | Saree pre-pleating batches on their certificate day |
| Academy Group Photographs | Whole-batch portraits |

### Why the gallery is not live

Every one of these photographs shows identifiable people — students, guests, staff. None of
it is published until the academy confirms **in writing** that it holds permission from the
people in the frames to publish their photographs on a public website.

Two separate things enforce that, and both have to be undone deliberately:

1. **`GALLERY_CONSENT` in `data/gallery.ts`** is `"pending"`. While it is, `/gallery` exists
   only when the site is run locally with `npm run dev`. A production build returns 404, the
   page is `noindex`, it is absent from the sitemap, and nothing links to it.
2. **The photograph files are not in git.** `/public/gallery/` is in `.gitignore`. This
   repository is public, so a committed photograph would be published on GitHub the moment it
   was pushed — and would stay in the history even if deleted later. `npm run check:photos`
   fails the build if one is ever staged while consent is pending; it runs in CI.

### To publish the gallery, once permission is held

1. Redact the student names on the certificates that show them, and only the names —
   the certificate artwork and its printed institutional name stay as they are:
   - `achievement-01.jpg` — a handwritten name, legible at full size.
   - `batch-certificate-02.jpg` through `batch-certificate-06.jpg` — printed names on the
     framed certificates, legible at full size. (`batch-certificate-01.jpg`, the group
     photograph, is far enough back that no name can be read.)
2. Remove the `/public/gallery/` entry from `.gitignore`.
3. Set `GALLERY_CONSENT` to `"granted"` in `data/gallery.ts`.
4. Rewrite `tests/gallery.spec.ts`: it currently asserts the page is *unreachable*, which is
   the promise being kept. Replace those assertions with the opposite — do not delete the
   file, or nothing checks the gallery at all.
5. Commit the photographs and push.

Note that step 3 also turns on the two borrowed course-card photographs described under
**Photographs** above — `craft-makeup` and `craft-beauty` go live at the same moment. If that
is not wanted, set those two slots back to `src: null` in `data/images.ts` before publishing.

### The same photographs on the homepage

The homepage section **"Real Learning. Real Skills. Real Achievements."** shows the same
photographs under a second, simpler set of headings. The groups above are *collections* —
which course, which event, kept separate because the saree and tailoring batches are
different courses. The homepage filters are *what the photograph shows*. One photograph has
both, so nothing is duplicated or re-filed.

| Homepage filter | `category` | Photographs today |
| --- | --- | --- |
| All Moments | — (everything) | 23 |
| Training Sessions | `training` | 6 |
| Student Achievements | `achievements` | 3 |
| Certificate Distribution | `certificates` | 12 |
| Academy Events | `events` | 3 |

A filter with no photographs behind it is **not shown** — never shown empty. That rule still
applies if a category ever loses its last frame.

The homepage shows the lead photograph plus nine more per filter, then links to `/gallery`
for the rest (`HOME_SUPPORTING` in `components/sections/HomeGalleryBrowser.tsx`). The
homepage is a taste; `/gallery` is the archive.

### The First Batch section

**"Our First Batch. Our First Milestone."** tells the first cohort's story in three
movements: First Batch Training → First Batch Group Moments → First Batch Certificate
Distribution.

The academy has identified one cohort so far: 14 photographs are tagged — 6 training, 2
group moments, 6 certificate presentations. Which batch was first is the academy's fact to
state, never something inferred from a date or a room, so a photograph joins only when they
confirm it:

```ts
firstBatchGroup: "training",      // or "moments", or "certificates"
```

A movement with nothing tagged to it does not render, and the whole section disappears again
if the tags do. It will never print a date, a student count or a completion statistic — if
the academy wants those stated, they have to be added as copy and checked first.

### Adding or removing a photograph

Put the file in `public/gallery/` and add an entry to the right collection in
`data/gallery.ts`, with:

- its real pixel `width` and `height` — these stop the page jumping as images load, let Next
  serve a correctly sized file, and cap the frame so a photograph is **never drawn larger
  than it really is**;
- `alt`, describing what the photograph shows — **never a student's name**;
- `category`, one of `training` / `achievements` / `certificates` / `events`;
- optionally `featured: true`, to make it the lead frame for its category on the homepage.
  Do not feature a photograph with a legible name or document in it: the lead frame is the
  largest the picture is ever drawn outside the viewer.

A photograph listed in `data/gallery.ts` but missing from disk is skipped rather than shown
broken, and a collection or filter with no photographs left does not render at all.

### What is still needed from the academy

1. **Written publication permission** from the people in the photographs (see above).
2. **Training photographs** — makeup, beauty, mehendi, saree draping and stitching *in
   progress*. Nothing supplied so far shows the actual teaching: every frame is a
   certificate, a group or an event. This is also what `/the-work` is waiting for.
3. **Which photographs are the first batch**, and which part of its story each belongs to.

## Trainers — `data/trainers.ts`

Each trainer has a `confirmed` flag. **While it is `false`, that trainer does not exist as far
as the site is concerned.** Replace the placeholder name, role, bio and credentials with the
real ones, check every claim with the client, then set:

```ts
confirmed: true,
```

Only then do they appear.

---

## Privacy Policy and Terms — `data/legal.ts`

The text is in this file and is currently marked as a draft, which is why both pages show a
"Draft for review" notice.

Once the client (or their adviser) has read and accepted the wording:

```ts
export const LEGAL_STATUS: LegalStatus = "approved";
```

The notice disappears. **Also update `LEGAL_UPDATED`** to the date it was approved.

> One line in the Terms says some images are "illustrative, including computer-generated
> concept images". Delete that sentence once real photographs have replaced the AI ones.

---

## Contact details — `data/site.ts`

```ts
export const SITE_PHONE_DISPLAY = "99428 93601";   // shown to visitors
export const SITE_PHONE_TEL = "+919942893601";     // what the Call button dials
export const SITE_LOCATION = "Thiyagadurugam";
export const SITE_INSTAGRAM_URL: string | null = null;
```

- Change both phone values together, or Call and WhatsApp will disagree
- Setting `SITE_INSTAGRAM_URL` to a real profile URL makes the footer link appear

**WhatsApp** uses `SITE_PHONE_TEL` unless `NEXT_PUBLIC_WHATSAPP_NUMBER` is set in Vercel.

---

## Page text

| Page | File |
|---|---|
| Home — the Craft/Confidence/Career journey | `data/journey.ts` |
| Why KALA | `data/why-kala.ts` |
| About | `data/about.ts` |
| The Work — chapter lines and captions | `data/work.ts` |
| FAQs | `data/faqs.ts` |

All plain text. Keep the tone as it is: say what the academy does, never promise a job or an
income.

---

## What is NOT in `data/`

| Thing | Where | Note |
|---|---|---|
| Colours, fonts, sizes | `app/globals.css` | Brand tokens — change only with the client's agreement |
| Section layout and order | `app/*/page.tsx` | Needs a developer |
| Where enquiries go | Vercel environment variables | See `docs/OPERATIONS.md` |
| Search indexing | `NEXT_PUBLIC_ALLOW_INDEXING` in Vercel | Set to `true` only at launch |

---

## Making a change safely

```bash
npm run check:content     # what is still missing
npm run dev               # see your change at http://localhost:3000

# before pushing:
npm run lint
npm run build
npm test                  # the browser suite
```

Then commit and push. Pushing to `main` deploys automatically; it takes a couple of minutes.

**If something looks wrong after deploying,** use Vercel → Deployments → the last good one →
**Instant Rollback**, then fix it properly in the code.

---

## Quick reference

| I want to… | File |
|---|---|
| Publish a fee or duration | `data/courses.ts` |
| Add a photograph | `public/images/` + `data/images.ts` |
| Add a real trainer | `data/trainers.ts` (set `confirmed: true`) |
| Approve the legal pages | `data/legal.ts` (`LEGAL_STATUS`) |
| Change the phone or location | `data/site.ts` |
| Add the Instagram link | `data/site.ts` |
| Edit page wording | `data/journey.ts`, `why-kala.ts`, `about.ts`, `work.ts`, `faqs.ts` |
| See what is still missing | `npm run check:content` |
