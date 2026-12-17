# WhatsApp notifications — what it takes

Make has the **WhatsApp Business Cloud** app installed and available. It is Meta's official
integration, which is the right one: the alternatives in Make's catalogue that promise to drive
"WhatsApp Messenger" are unofficial bridges that automate a personal account, and they get numbers
banned. We will not use those.

**Current state, verified 17 December 2026: no WhatsApp connection exists.** Make's connection list
for this app is empty. Nothing can be built until the Meta side exists, and none of that can be done
from here — it needs a business identity, a phone number and a human accepting Meta's terms.

---

## Read this before doing any of it

WhatsApp Business API is heavier than it sounds, and for a small academy it may not be worth it.
Honest comparison:

| | Effort | Cost | Time to live |
|---|---|---|---|
| **Email alert** (already designed, waiting on one click) | one reauthorisation | free | minutes |
| **WhatsApp Cloud API** | business verification, number registration, template approval | per-message fees after the free allowance | days to weeks |

The academy already has WhatsApp on a phone, and the website already puts a **WhatsApp Us** button
on every page that opens a chat with them directly. So the question is narrower than it first looks:

> Is "the academy gets a WhatsApp message when an enquiry arrives" worth business verification and
> template approval, when "the academy gets an email, and taps the number to WhatsApp the student
> back" needs neither?

For an academy taking a handful of enquiries a day, **email first is the better engineering
decision.** Do WhatsApp if the academy genuinely does not read email — which is common and is a
perfectly good reason. Just make it a decision rather than a default.

If you only want the academy *alerted*, and the student contacted by a human afterwards, you do not
need the Cloud API at all.

---

## What has to exist

Nothing can be invented here. Every one of these is issued by Meta.

| Thing | Where it comes from | Have it? |
|---|---|---|
| Meta Business Manager account | business.facebook.com | ⬜ |
| Business verification | Business Manager → Security Centre | ⬜ |
| WhatsApp Business Account (WABA) | created inside Business Manager | ⬜ |
| A phone number **not already on WhatsApp** | the academy's — see the warning below | ⬜ |
| Meta developer app with WhatsApp added | developers.facebook.com | ⬜ |
| Phone Number ID | WhatsApp → API Setup | ⬜ |
| WhatsApp Business Account ID | same screen | ⬜ |
| **Permanent** system-user token | Business Settings → System Users | ⬜ |
| Approved message templates | WhatsApp Manager → Message Templates | ⬜ |

> **The number warning.** A phone number registered to the Cloud API **stops working as a normal
> WhatsApp app on a phone.** If the academy uses `99428 93601` on their handset every day — and the
> website publishes it — do **not** register that number. Use a second SIM. Getting this wrong takes
> the academy's working WhatsApp away, and it is not quickly undone.

> **The token warning.** The token shown on the API Setup screen expires in **24 hours**. It is for
> testing. A system-user token is the one that lasts. Wire the temporary one into Make and the
> automation dies tomorrow, silently, with no obvious cause.

---

## Steps

**1 — Business Manager.** business.facebook.com → create a business for the academy. Use the
academy's legal name and real details. Submit verification early; it takes days and gates everything.

**2 — WhatsApp Business Account.** Business Settings → Accounts → WhatsApp Accounts → Add.

**3 — Developer app.** developers.facebook.com → My Apps → Create App → type **Business** → add the
**WhatsApp** product → link it to the WABA from step 2.

**4 — The sending number.** WhatsApp → API Setup → Add phone number. Verify by SMS or call. Note
the **Phone Number ID** and the **WhatsApp Business Account ID** — Make asks for both.

**5 — A permanent token.** Business Settings → Users → System Users → Add → *Admin*. Assign the app.
**Generate New Token** → select the app → tick `whatsapp_business_messaging` and
`whatsapp_business_management` → set expiry **Never**. Copy it once; Meta will not show it again.

**6 — Templates.** Any message a business sends *first* — outside a 24-hour window opened by the
customer messaging you — must use a template Meta approved in advance. **This applies to the alert to
the academy too,** not only to the student. Two are needed:

*Alert to the academy* — category **Utility**:

```
New website enquiry — KALA Academy

Name: {{1}}
Phone: {{2}}
Course: {{3}}
Received: {{4}}

Please contact the student and update the lead status.
```

*Acknowledgement to the student* — category **Utility**:

```
Hello {{1}}! Thank you for contacting KALA Beauty & Fashion Academy.

We have received your enquiry about {{2}}. Our team will contact you shortly with course details,
training information and admission guidance.

Thank you for your interest in KALA!
```

Approval usually takes minutes to a day. Templates are rejected for promotional wording in a Utility
category, for placeholders at the very start or end of the message, and for unexplained variables —
keep both as plain and factual as above.

**7 — Connect Make.** Make → Connections → Add → WhatsApp Business Cloud → paste the permanent token
and the IDs from steps 4 and 5. Then tell the developer, and the two modules get added to the
scenario in the correct place: **after** the data store write, never before it.

---

## The rules the messages must follow

These are Meta's, not ours, and breaking them costs the number.

1. **A business-initiated message needs an approved template.** Free text only works inside the
   24-hour window after the customer messages you first.
2. **Consent.** The form records which wording each person agreed to (`consentVersion`). The current
   wording covers *contacting them about their own enquiry* on the number they gave, on a field
   labelled "Phone / WhatsApp". An acknowledgement of their own enquiry is within that. **Offers,
   new-batch announcements and festival greetings are not** — marketing needs its own explicit
   opt-in, captured separately, with its own version recorded.
3. **One acknowledgement per enquiry.** The duplicate check already guarantees this; see
   `AUTOMATION.md` §4.
4. **Honour opt-outs immediately,** including someone simply replying "stop". Record it against the
   lead and never message that number again.
5. **Keep the two message types apart.** The academy's alert and the student's acknowledgement are
   different audiences with different rules. Never one template for both.
6. **Never message a number that did not come from the form.** No imported lists, no numbers copied
   from Instagram comments. That is what gets a WhatsApp Business account shut down.

## Where it plugs in

```
webhook → exists? → store the lead ─┬─ Google Sheets row
                                    ├─ Gmail alert to the academy
                                    ├─ WhatsApp alert to the academy      (template 1)
                                    └─ WhatsApp acknowledgement to student (template 2, consent-gated)
```

Everything hangs off the store write, never before it. A WhatsApp outage, an expired token or a
rejected template must never be able to cost an enquiry — and with this shape, it cannot.

**Do not switch on the student acknowledgement without the academy's approval.** It is the first
thing the business ever says to that person, automatically, in the academy's name. They should read
it and agree to it first.
