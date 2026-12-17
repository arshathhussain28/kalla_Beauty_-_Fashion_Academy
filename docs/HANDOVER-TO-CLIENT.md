# Handing the automation over to KALA

**Status: not started. Step 1 is blocked on the academy creating an email account.**

Right now every enquiry the website captures flows into a *personal* Make account and a *personal*
Google Drive belonging to the developer. This document moves it to where it belongs.

Do not treat this as optional polish. It is the difference between delivering a system and lending
one.

---

## 1. Why this has to happen, in one paragraph

The names and phone numbers of KALA's students are KALA's responsibility under India's DPDP Act,
but today KALA cannot reach, export or delete any of them without asking the developer. If the
developer's Google account were ever suspended the academy would lose every lead and be powerless
to recover it — and that is not hypothetical. One of the Gmail connections in this very project
died with the message *"Account has been deleted."* The failure mode has already been demonstrated
once; it simply happened to a connection nobody depended on.

## 2. Do it now, not after launch

**The data store is currently empty. There are zero real leads.**

| Migrating today | Migrating after launch |
|---|---|
| Nothing to export | Export and re-import live customer records |
| No enquiries in flight to drop | Enquiries can fall into the cutover gap |
| ~30 min developer, ~10 min client | Half a day, and it needs a quiet window |

This is the cheapest this job will ever be. Every real enquiry that arrives makes it dearer.

---

## 3. Step 1 — The academy creates a Google account  *(client's job)*

One free Google account covers everything needed: the Make login, the Drive that holds the
spreadsheet, and the mailbox that sends alerts. It costs nothing.

**It must be an academy account, not a person's.** If it is created as a staff member's personal
mailbox, the academy's customer data leaves with that staff member.

- [ ] Go to **accounts.google.com** → Create account → **For my business**
- [ ] Name it for the academy, not a person — e.g. `kalabeautyacademy@gmail.com`,
      `kalaacademyerode@gmail.com`. Try a few; plain ones are usually taken
- [ ] Display name: **KALA Beauty & Fashion Academy**
- [ ] Recovery phone: **the owner's** number
- [ ] Recovery email: a second person at the academy, so one lost phone is not a lockout
- [ ] Write the password down and keep it where the owner keeps business documents

> **The developer must never hold this password.** The whole point of the exercise is that the
> academy owns its own data. Help them create it, watch them type it, do not keep it.

### Why not a proper `info@kalaacademy.in` address?

Because that needs a domain and Google Workspace, both excluded from quotation AX-2026-03. A free
Gmail does everything required today. If the academy later buys a domain, the Make account itself
does not need rebuilding — only the Google connection is re-pointed and the spreadsheet moved. The
migration done here is not wasted.

## 4. Step 2 — The academy creates a Make account  *(client's job, 2 minutes)*

- [ ] Go to **make.com** → Sign up → **Continue with Google** → choose the new academy account
- [ ] Region: the same zone the developer will rebuild in
- [ ] Free plan. 1,000 operations a month, which is roughly 165 enquiries — see `AUTOMATION.md` §5
- [ ] Add the developer as a team member for the support window, or agree access in writing with an
      end date. **Verify whether the Free plan permits a second user before relying on this** —
      if it does not, agree a temporary arrangement and change the password afterwards

## 5. Step 3 — The developer rebuilds  *(~30 minutes)*

Rebuilt, not copied. Connections cannot be transferred between Make accounts, and a clean rebuild
leaves nothing of the academy's behind in a personal account.

- [ ] Data structure **KALA enquiry** — 18 fields, definition in `AUTOMATION.md` §3
- [ ] Data store **KALA enquiries**, 1 MB
- [ ] Spreadsheet **KALA enquiries** in the academy's Drive, headers A1:K1 exactly as §3 lists
- [ ] Scenario **KALA — website enquiries**: webhook → exists? → store → sheet row
- [ ] Sheet module **must** use `insertUnformatted: true` and `valueInputOption: "RAW"`.
      Anything else turns every phone number into `#ERROR!` — see the warning in `AUTOMATION.md` §3
- [ ] Error handler on the sheet write: record the failure, then Ignore, so a Google outage can
      never switch the scenario off
- [ ] Gmail alert module, authorised by the academy's account

## 6. Step 4 — Cutover  *(order matters; do not improvise)*

A new Make account means a **new webhook URL**. Done in this order nothing is ever dropped.

1. [ ] New scenario built and switched **on**
2. [ ] Send a test enquiry straight to the new webhook with `curl`. Confirm the row appears
3. [ ] Update `LEADS_WEBHOOK_URL` in Vercel → **Redeploy**. The variable is read at build time; an
       existing deployment will keep using the old value
4. [ ] Submit a real enquiry through the live website. Confirm the row and the email
5. [ ] Watch the **old** scenario for 24 hours. It should receive nothing
6. [ ] Only then switch the old scenario off and delete the old data store

> Never point both scenarios at the same spreadsheet "just in case". Two writers, duplicate rows,
> and no way to tell which run produced which.

## 7. Step 5 — Verify before declaring it done

- [ ] Enquiry from the live site arrives in the academy's spreadsheet, phone number **intact**
- [ ] Alert email arrives in the academy's inbox
- [ ] The academy can open the spreadsheet while signed in as themselves
- [ ] The developer's personal Drive no longer holds any customer data
- [ ] The developer's personal Make account's data store is deleted
- [ ] Owner has walked through `OPERATING-GUIDE.md` §1–§5 with their own hands

---

## 8. Two things that do not work the way people assume

**Email can only be sent as the account that authorised it.** Alerts *to* the academy are fine from
any mailbox. But a message a *student* receives must be authorised by the academy's own Google
account, or it arrives from a stranger's address and lands in spam.

**Registering a number with the WhatsApp Cloud API removes normal WhatsApp from that handset.**
Permanently. KALA must **never** register `99428 93601` — the number they actually talk to students
on. WhatsApp automation needs a **second, spare number**. This mistake is not reversible in an
afternoon and it takes away the thing the business runs on. See `WHATSAPP-SETUP.md`.

## 9. What this system does not do

It captures **enquiries**. It does not know who enrolled, who paid, or how much.

There is no sales tracking anywhere in it, and none was quoted in AX-2026-03. If the academy
expects to see revenue, conversion or enrolment status, that is a separate piece of work and
should be priced as one. Raise it before the handover meeting rather than during it.
