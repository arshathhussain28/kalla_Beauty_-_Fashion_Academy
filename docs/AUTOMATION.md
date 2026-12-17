# The enquiry automation

How an enquiry travels from the form to the people who need to see it, what is built, what is
not, and what to do when a piece of it fails.

Written 17 December 2026. Every claim here was verified against the running system on that date,
not copied from a plan.

---

## 1. The path an enquiry takes

```
  Visitor fills the form on kala-beauty-fashion-academy.vercel.app
        │
        │  POST /api/leads          (same-origin, JSON only)
        ▼
  app/api/leads/route.ts           rate limit · origin check · size cap · honeypot
        │                           Zod validation · server-generated lead id
        │                           HMAC-SHA256 signature over "<timestamp>.<body>"
        │
        │  POST https://hook.us2.make.com/…     X-KALA-Signature, X-KALA-Lead-Id
        ▼
  Make scenario "KALA — website enquiries"  (id 7476528)
        │
        ├── 1. Custom webhook                 receives and acknowledges
        ├── 6. Data store: does this lead id exist?
        └── 4. Data store: add record          ← only runs when it does not
                │
                ├── (not built yet) Google Sheets row
                ├── (not built yet) Gmail alert to the academy
                └── (not built yet) WhatsApp alert to the academy
```

**The data store is the system of record.** Sheets, Gmail and WhatsApp are downstream copies. This
ordering is deliberate and was learned the hard way: on 16 December an expired Google token took the
entire scenario down at initialisation — Make verifies *every* connection before *any* module runs,
so a dead Google token meant a dead webhook, and three enquiries sat queued. Keeping the durable
write first, and every third party after it, means no outside service can ever cost us an enquiry
again.

## 2. What is actually built, and what is not

| Stage | State | Verified how |
|---|---|---|
| Form validation, both sides | ✅ built | one Zod schema, shared by `LeadForm.tsx` and the API |
| Rate limiting | ⚠️ built, in-memory | 5 requests / 60s per IP; see the caveat in §7 |
| Honeypot, origin, content-type, size cap | ✅ built | `app/api/leads/route.ts` |
| Signed delivery | ✅ built | `X-KALA-Signature` observed on a real delivery |
| No false success | ✅ built | undelivered ⇒ HTTP 503 + WhatsApp fallback, never "Thank you" |
| Durable storage | ✅ built | Make data store 230124 |
| Idempotency | ✅ built & tested | same lead id three times ⇒ one record |
| Consent record | ✅ built | `consentVersion` on every lead |
| Google Sheets row | ✅ built & tested | live enquiry ⇒ row in `KALA enquiries`, all 11 columns |
| Gmail alert | ⛔ blocked | awaiting Google consent on connection 7036869 |
| WhatsApp alert | ⛔ blocked | no Meta WhatsApp Business account exists yet |
| Failure containment | ✅ built & drilled | forced a Google 404: run finished **success**, failure recorded |
| Retry / recovery flow | ⬜ not built | the sweep that re-sends `failed` records is still to come |
| Daily summary, follow-ups, routing | ⬜ not built | §9 of the brief; deliberately after the core |

**Nobody is notified of a new enquiry yet.** Enquiries are safe, not seen. Until Gmail or WhatsApp
is live, check the data store daily — §4 of `OPERATING-GUIDE.md` shows how.

## 3. Field mapping

The website sends this JSON body. Every field is generated or validated server-side; nothing a
visitor types reaches the store unvalidated, and the lead id is made by the server so a client
cannot choose or forge one.

| Website field | Type | Data store field | Sheet column | Notes |
|---|---|---|---|---|
| `id` | uuid | `id` *(record key)* | J · Lead ID | server-generated; the idempotency key |
| `createdAt` | ISO 8601 | `createdAt` | A · Received at | also the consent timestamp |
| `name` | 2–120 chars | `name` | B · Name | |
| `phone` | `/^[+\d][\d\s-]{7,19}$/` | `phone` | C · Phone | accepts Indian and international formats — **see the warning below** |
| `interest` | enum ×5 | `interest` | D · Interest | makeup, beauty, mehendi, saree, fashion |
| `goal` | enum ×4 | `goal` | E · Goal | career, business, personal-skill, upskilling |
| `preferredContactTime` | enum ×4, optional | `preferredContactTime` | F · Preferred contact time | |
| `courseSlug` | ≤200, optional | `courseSlug` | G · Course page | which course page they came from |
| `source` | ≤200, optional | `source` | H · Source | |
| `campaign` | ≤200, optional | `campaign` | I · Campaign | |
| `consentVersion` | string | `consentVersion` | — | which wording they agreed to |
| `status` | `"new"` | `status` | K · Status | |
| — | — | `sheetsStatus` | — | pending / ok / failed |
| — | — | `gmailStatus` | — | pending / ok / failed |
| — | — | `whatsappStatus` | — | pending / ok / failed |
| — | — | `retryCount` | — | |
| — | — | `lastError` | — | |
| — | — | `lastProcessedAt` | — | |

The last six are written as `pending` / `0` / empty on arrival and are there for the retry work in
§6. They are populated but not yet *used*, because nothing downstream exists to set them.

**There is no email field.** The form asks for a name and a phone number and nothing else, which is
why it converts. The academy's customers reach them on WhatsApp, not by email. Adding an email field
is a change request, not an oversight — see `EXECUTION-PLAN-TO-DELIVERY.md`.

> **The sheet must stay on RAW, or phone numbers are destroyed.**
>
> Google Sheets treats a leading `+` as the start of a formula. The first live test wrote
> `+91 90000 09991` into column C and the cell came back `#ERROR!` — the single field the academy
> actually needs, silently ruined, while Make reported the run a success. The fix is on module 7:
> `insertUnformatted: true` and `valueInputOption: "RAW"`, which store the text literally instead
> of evaluating it. A later edit that flips either back to `USER_ENTERED` will break every phone
> number again and nothing will warn you. Verified afterwards with `+91 98765 43210`, which now
> lands intact.
>
> This is also the reason the data store is written *before* the sheet: the store keeps the real
> number whatever the sheet does to its copy.

## 4. Idempotency — how duplicates are stopped

Three layers, each catching what the one before it cannot:

1. **The browser.** The submit button disables itself while sending, and the form swaps to a success
   view afterwards, so the same submission cannot be clicked twice.
2. **The API.** 5 requests per IP per minute. A refresh-and-resubmit does produce a *new* lead id, so
   this layer stops flooding, not a determined double-enquiry — and a person who enquires twice in
   good faith is a lead, not a duplicate.
3. **Make.** The real guarantee. Module 6 asks the data store whether the lead id already exists;
   module 4 is filtered to run only when it does not.

Tested on 17 December: the same lead id delivered three times produced **one** record. The duplicate
runs finished green at 2 operations each, against 3 for a genuine new lead — a repeat costs less than
an original, which is the right way round.

An earlier design let the store reject the duplicate itself. It worked, but logged every duplicate as
a scenario *error*, and enough errors switch a Make scenario off. Asking first is a cleaner contract
and makes the scenario legible to someone who did not build it.

## 5. Operations budget

The Make account is on the **Free** plan: **1,000 operations a month**, 2 active scenarios, one data
store, 1 MB of storage. Verified against the live account, not assumed.

| Path | Ops | Enquiries/month within budget |
|---|---|---|
| Today — webhook + exists + store + sheet | 4 | ~250 |
| Duplicate (store and sheet both skipped) | 2 | — |
| A sheet write that fails | 5 | — |
| Planned — plus Gmail and WhatsApp | 6 | ~165 |

Status is deliberately written **only on failure**, never on success. Stamping `sheetsStatus: ok`
on every good run would cost a fifth of the budget to record something the sheet row already
proves. A row that is missing and a record that says `failed` carry the same information; one of
them is free.

165 enquiries a month is roughly five a day, every day. If the academy ever gets near that, the
₹800-ish paid tier is the least of the good problems they are having. Watch the counter monthly
anyway — §6 of `OPERATING-GUIDE.md`.

## 6. When a piece fails

**Principle: an accepted enquiry is never deleted because a downstream service failed.** The store
write happens before any third party is contacted, so a Sheets, Gmail or WhatsApp failure can lose a
*notification* but never the *lead*.

| What failed | What happens now | What to do |
|---|---|---|
| Google Sheets | Lead is already stored. The record gets `sheetsStatus: failed` and the real error in `lastError`. **The run still finishes green** | Fix the cause, then copy the row across by hand — the record has every field |
| Gmail | Not built yet | — |
| WhatsApp | Not built yet | — |
| Data store write | Run shows red in Make; lead is in the webhook queue | Re-run from Make's history |
| The whole scenario is off | Deliveries **queue**, up to 50 | Fix, switch on, the queue drains |
| A connection expires | Scenario fails at start-up, before any module | Re-authorise; §7 of `OPERATING-GUIDE.md` |
| The site cannot reach Make | Visitor gets 503 and the WhatsApp fallback — **never a false thank-you** | Check `/api/health` |

The queue is the safety net and it is shallow: **50 deliveries, then overflow.** A scenario left
broken over a weekend is a scenario losing enquiries on Monday.

### Why the sheet failure is made to look like a success

This is the counter-intuitive part, and it is deliberate. Make switches a scenario **off** after
repeated failures, and this project has already lost a scenario that way twice. A scenario that is
off does not fail loudly — it stops accepting, the queue fills to 50, and then enquiries are gone
for good. Google being briefly unreachable must not be allowed to take the whole front door down
with it.

So module 7 carries an error handler: write the failure onto the lead's own record, then `Ignore`,
which lets the run end green. Make sees a healthy scenario, the webhook keeps accepting, and the
evidence of what broke sits on the record where the sweep will find it.

Drilled on 17 December by pointing module 7 at a spreadsheet id that does not exist. A real
enquiry went through: the visitor got a normal confirmation, the lead was stored complete with the
phone number, the record read `sheetsStatus: failed` / `lastError: "[404] Requested entity was not
found."`, and the run was logged **success**. The real spreadsheet was restored and re-verified
immediately afterwards.

**Still to build:** a scheduled sweep that picks up records sitting at `failed` and re-sends them,
a retry limit so nothing loops forever, and an alert when a record exhausts it. The hard part —
knowing *which* records need attention — is now in place.

## 7. Known limits — read before relying on them

- **The rate limit is per serverless instance and resets on redeploy.** Vercel may run several
  instances, so the real-world limit is looser than 5/minute. It stops casual abuse, not a
  determined attacker. A durable store (Upstash Redis) is the fix if it ever matters.
- **`alerting: not_configured`.** `ALERT_WEBHOOK_URL` is unset, so when the site *cannot* deliver a
  lead, it logs loudly and tells the visitor — but nothing pages anyone. Worth setting.
- **The Make account is personal.** The academy's customers' names and phone numbers sit in an
  account belonging to the developer, and the Google Sheet is in a personal Drive. Fine while
  testing; not fine at handover. Transfer is on the handover checklist for exactly this reason.
- **Make's zone is `us2`.** Enquiries from Indian visitors are processed in the United States. That
  is a disclosable fact about where personal data goes; the privacy policy should say so, and moving
  zone means a new account, not a setting.
- **Webhook log retention is 3 days** on the free plan. Make's own history is not a backup; the data
  store is.

## 8. Secrets

| Secret | Lives in | Never in |
|---|---|---|
| `LEADS_WEBHOOK_URL` | Vercel, type `sensitive` | the repo, client JS |
| `LEADS_WEBHOOK_SECRET` | Vercel, type `sensitive` | the repo, client JS |
| Google / Gmail / WhatsApp tokens | Make connections only | anywhere else |

`audit/` is excluded from git in `.git/info/exclude` and holds the generated values. Verified on
17 December: no page served by the live site contains the webhook host, the secret, or either
variable name. The form posts to `/api/leads` on its own origin; the webhook URL exists only
server-side.

**Anyone who learns the webhook URL can post a fake enquiry.** That is why the site signs every
delivery. Verifying that signature inside Make is not yet built — worth doing when the scenario is
next opened.
