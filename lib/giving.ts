/** Stripe Payment Link for the Adventure Therapy Scholarship Foundation ("customer chooses what to pay"). */
export const STRIPE_DONATE_URL = "https://donate.stripe.com/00w9AUeyka301uh8EwaZi00"

/**
 * Optional monthly (recurring) Stripe Payment Links, keyed by amount.
 * The One-time/Monthly toggle on /scholarshipfoundation stays hidden until at least one is filled in.
 */
export const STRIPE_MONTHLY_URLS: Record<number, string> = {
  50: "",
  100: "",
  250: "",
  500: "",
  1000: "",
  2000: "",
}

/** Mailchimp hosted signup form (Adventure Therapy audience). */
export const MAILCHIMP_SUBSCRIBE_URL = "https://adventuretherapy.us18.list-manage.com/subscribe"
export const MAILCHIMP_U = "3e38a842d8a5582a8108b386e"
export const MAILCHIMP_LIST_ID = "7152fd07c2"

export const FOUNDATION_EIN = "42-4495101"

/**
 * Mailing address for checks to the Foundation, shown on /scholarshipfoundation.
 * Currently a home address: swap in the PO box here once it exists (one place, both spots update).
 */
export const FOUNDATION_MAILING_ADDRESS = {
  street: "848 Lynn Drive",
  cityStateZip: "Pea Ridge, AR 72751",
}
