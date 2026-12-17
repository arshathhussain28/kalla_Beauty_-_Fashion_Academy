# Running the KALA enquiry automation

Written for someone who has never used Make.com. No jargon that is not explained the first time it
appears. If an instruction does not match what you see on screen, stop and ask — do not guess, and
do not click Delete on anything.

**The one thing to know before anything else:** every enquiry is saved in Make the moment it
arrives, before anything else is attempted. Nothing you do in this guide can lose an enquiry unless
you deliberately delete records.

---

## Vocabulary, once

| Word | What it actually means |
|---|---|
| **Scenario** | One automation. Ours is called *KALA — website enquiries*. |
| **Module** | One numbered step inside a scenario. Ours has three. |
| **Webhook** | The private web address the website posts each enquiry to. |
| **Data store** | Make's own small database. This is where enquiries are kept. |
| **Connection** | Make's saved permission to use another account — Google, Gmail, WhatsApp. |
| **Operation** | One module doing its job once. The free plan allows 1,000 a month. |
| **Execution / run** | One complete pass through the scenario. One enquiry = one run. |

---

## 1. Opening Make

1. Go to **make.com**
2. **Log in** — use the same Google account the account was created with
3. Top-left shows your organisation and team. Leave both alone.

## 2. Finding the scenario

1. Left sidebar → **Scenarios**
2. Open **KALA — website enquiries**

You will see three boxes joined by lines, left to right:

1. **Custom webhook** — "Enquiry from kala-beauty-fashion-academy.vercel.app"
2. **Data store** — "Have we already seen this lead?"
3. **Data store** — "Keep the enquiry safe in Make"

Box 3 has a small **funnel** icon on the line before it. That funnel is what stops the same enquiry
being saved twice. Do not remove it.

## 3. Checking the scenario is switched on

Bottom-left of the scenario screen is a toggle marked **ON / OFF**.

- **ON, blue** — working.
- **OFF, grey** — enquiries are *queuing*, not arriving. Switch it on and they will flow in.

Make switches a scenario off by itself if it fails repeatedly — almost always an expired connection
(§7). So if it is off and you did not switch it off, read §5 before switching it back on, or it will
simply fail again.

## 4. Reading the enquiries

1. Left sidebar → **Data stores**
2. Open **KALA enquiries**
3. Click **Browse**

One row per enquiry. The useful columns are **Customer name**, **Phone / WhatsApp**, **Interested
course** and **Created at**. Newest rows are at the bottom.

**Until the email and WhatsApp alerts are switched on, look here once a day.** A row sitting unread
for three days is a student who went somewhere else.

## 5. Checking for failures

1. Open the scenario
2. Right-hand panel → **History**

Each row is one enquiry.

- **Green tick** — fine.
- **Red cross** — click it. Make shows which numbered box failed and the exact message.

The two messages you are likely to meet:

| Message | What it means | Fix |
|---|---|---|
| `invalid_grant` or "Account error" | A Google/Gmail permission expired | §7 |
| "Duplicate key error" | The same enquiry arrived twice | Harmless. Should no longer happen. |

## 6. Re-running a failed enquiry

1. **History** → click the red run
2. Top right → **Run again** (sometimes **Replay**)

Make re-runs it with the original enquiry data through the *current* setup — so **fix the cause
first, then re-run**, or it fails again and you have spent two more operations.

Safe to re-run: this scenario will not create a second copy. The duplicate check in §2 catches it.

## 7. Re-authorising Google and Gmail

Google expires permissions that sit unused for months. This is the single most likely thing to break,
and it has already happened once.

1. Left sidebar → **Connections**
2. Find the one with a warning triangle
3. Click it → **Reauthorize**
4. Choose the correct Google account
5. **Allow** every permission it asks for — refusing one silently breaks the step that needed it
6. The warning disappears
7. Go back to the scenario and switch it **ON** (§3)
8. Submit a test enquiry (§15) and confirm it goes green

Gmail is a separate connection from Google Sheets. Fixing one does not fix the other.

## 8. The same, for Gmail specifically

Identical to §7, but choose the connection whose app is **Gmail**. If there are two, re-authorise the
one the scenario actually uses — open the Gmail box in the scenario and read the **Connection** field
at the top.

## 9. WhatsApp credentials

Not built yet. See `WHATSAPP-SETUP.md`. Once it is live, the credentials live in a Make
**connection** — never in the website, never in a spreadsheet, never in a message.

If a WhatsApp token is ever leaked, go to Meta Business Manager and revoke it immediately. A leaked
token lets a stranger send WhatsApp messages as the academy.

## 10. Changing the academy's WhatsApp number

Open the scenario → click the **WhatsApp** box → the **To** field. Replace the number, including the
country code (`+91…`). Click **OK**, then **Save** (the floppy-disk icon, bottom left).

Changing the number the academy *sends from* is a different and much bigger job — it is registered
with Meta, not typed into Make.

## 11. Changing the notification email

Open the scenario → click the **Gmail** box → the **To** field → replace the address → **OK** →
**Save**.

This is on the handover checklist. Until it is changed, new-enquiry emails go to the developer, not
the academy.

## 12. Changing course names or routing

The five courses are set in the **website**, not in Make: `data/courses.ts`. Make only records
whichever value arrives. Renaming a course is a website change, so ask the developer — renaming it in
Make alone would make the records disagree with the site.

Routing different courses to different staff is Automation 6 in the plan. It is not built, and it
needs the academy to say who handles what first.

## 13. Watching the monthly operations counter

1. Left sidebar → **Organisation** → **Usage** (or the dashboard tile)
2. Read operations used against **1,000**

Today each enquiry costs **3 operations**; with the email and WhatsApp alerts added it will be
about **6**. So:

| Operations used | Roughly |
|---|---|
| 300 | 50 enquiries |
| 600 | 100 enquiries |
| 900 | **upgrade this month** |

The counter resets monthly. Running out means enquiries **stop being processed** — so check it on
the 1st and the 15th, not on the 30th.

## 14. Avoiding duplicate messages

Already handled, and worth understanding so nobody "fixes" it:

- The website disables the button while sending.
- Make checks whether the lead id already exists before saving.
- Everything that notifies anyone sits *after* that check, so one enquiry can only ever produce one
  email and one WhatsApp message.

**The funnel icon before box 3 is what guarantees this.** If someone deletes it, the academy starts
getting double alerts.

## 15. Sending a test enquiry

The honest test, end to end, exactly what a student does:

1. Open **kala-beauty-fashion-academy.vercel.app**
2. Fill the enquiry form. Put **TEST** in the name so it is unmistakable.
3. Use **your own** phone number — never a customer's.
4. Send it.

Then check, in order:

1. The page says thank you — the website accepted it
2. Make → History → a green run — the automation ran
3. Data store → Browse → your row — it is saved
4. Your inbox — the email alert (once §7 is done)
5. Your WhatsApp — the alert (once WhatsApp is live)

Afterwards, delete the test row: Data store → Browse → tick it → **Delete**.

**Delete only rows you can see are tests.** A real enquiry deleted is gone — there is no undo and no
backup.

---

## Recovering from a bad day

Work down this list. Stop at the first thing that is wrong.

1. **Is the website up?** Open `/api/health`. You want `"status":"ok"` and
   `"leadDelivery":"configured"`. If it says `not_configured`, the environment variable is missing —
   developer job.
2. **Is the scenario ON?** §3.
3. **Any red runs?** §5. Read the message.
4. **Any connection warning?** §7.
5. **Operations exhausted?** §13.
6. **Enquiries queued?** Open the webhook box; Make shows how many are waiting. They drain by
   themselves once the scenario is healthy.
7. **Still stuck?** Enquiries are still being accepted and queued. Nothing is burning. Call the
   developer — and meanwhile the WhatsApp and Call buttons on the site work regardless of any of
   this, because they are plain links.

---

## Ownership and handover checklist

Everything below currently belongs to the **developer**, not the academy. Every line is a thing the
academy cannot do for themselves until it moves.

```
[ ] Make account — transfer, or create an academy-owned one and move the scenario
[ ] Data store — moves with the account; it holds customers' names and phone numbers
[ ] Google Sheet "KALA enquiries" — transfer ownership in Google Drive
[ ] Gmail alert — point at the academy's address, not the developer's
[ ] WhatsApp Business account — must be the academy's business, under their Meta Business Manager
[ ] Vercel project — transfer or add the academy as a member
[ ] GitHub repository — transfer or add as owner
[ ] LEADS_WEBHOOK_SECRET — rotate after handover, so the old value stops working
[ ] This guide, printed or shared, with someone at the academy named as responsible
[ ] Agreed retention: how long enquiries are kept before deletion
```

The third and fifth lines are the ones that matter legally. **This is the academy's customers'
personal data, not the developer's and not the academy's to leave in someone else's account.**
Until the transfer happens, the developer is holding personal data on the academy's behalf without
a written arrangement, which is a thing to fix before it is a thing to explain.
