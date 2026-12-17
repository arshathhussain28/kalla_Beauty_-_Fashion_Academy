/**
 * What the visitor agreed to when they sent the enquiry form.
 *
 * The sentence below is rendered under the submit button *and* recorded against every lead, so
 * the two can never drift: if the wording changes, the version changes with it, and leads
 * captured before and after stay distinguishable.
 *
 * Only the VERSION travels with the lead, not the whole sentence. The text lives here, in git,
 * where every past wording is recoverable by commit — which is a better audit trail than copying
 * 120 characters into every row of a 1 MB data store.
 *
 * What this consent does and does not cover:
 *
 *   COVERED — contacting this person about THIS enquiry, on the number they gave, by phone or
 *   WhatsApp. The field is labelled "Phone / WhatsApp", so WhatsApp is named at the point of
 *   collection rather than assumed afterwards. An automated acknowledgement of their own enquiry
 *   is the same purpose they gave the number for.
 *
 *   NOT COVERED — marketing. Offers, new batch announcements, festival greetings, reminders about
 *   a course they didn't ask about. None of that is "about your enquiry", and submitting a phone
 *   number is not opt-in to a broadcast list. Marketing needs its own explicit opt-in, captured
 *   separately, with its own version recorded here.
 */
export const CONTACT_CONSENT = {
  /** Bump this whenever the sentence changes. Date-stamped so the order is obvious at a glance. */
  version: "enquiry-form-2026-12",
  text:
    "By sending this form you agree that KALA may contact you on this number about your enquiry.",
} as const;

export type ContactConsentVersion = typeof CONTACT_CONSENT.version;
