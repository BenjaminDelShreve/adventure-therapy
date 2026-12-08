import Link from "next/link"
import { MAILCHIMP_LIST_ID, MAILCHIMP_SUBSCRIBE_URL, MAILCHIMP_U } from "@/lib/giving"

type Props = {
  id?: string
  /** "light" for light backgrounds, "dark" for dark backgrounds. */
  tone?: "light" | "dark"
  showPrivacyNote?: boolean
}

/**
 * Sends the visitor's email to the Mailchimp hosted signup form in a new tab, pre-filled.
 * Mailchimp then handles spam protection and double opt-in.
 */
export function NewsletterSignup({ id = "newsletter-email", tone = "light", showPrivacyNote = true }: Props) {
  const dark = tone === "dark"
  return (
    <div>
      <form
        action={MAILCHIMP_SUBSCRIBE_URL}
        method="get"
        target="_blank"
        rel="noopener"
        className="flex flex-wrap gap-2"
      >
        <input type="hidden" name="u" value={MAILCHIMP_U} />
        <input type="hidden" name="id" value={MAILCHIMP_LIST_ID} />
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <input
          id={id}
          name="EMAIL"
          type="email"
          required
          autoComplete="email"
          placeholder="you@email.com"
          className="h-11 min-w-0 flex-1 basis-48 rounded-md border-2 border-at-dark-green bg-white px-4 text-base text-at-dark-green placeholder:text-at-dark-green/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-at-orange"
        />
        <button
          type="submit"
          className={`h-11 rounded-md px-6 text-sm font-bold uppercase tracking-wide transition-colors ${
            dark
              ? "bg-at-orange text-at-dark-green hover:bg-at-orange/90"
              : "bg-at-dark-green text-white hover:bg-at-dark-green/90"
          }`}
        >
          Subscribe
        </button>
      </form>
      {showPrivacyNote && <PrivacyNote className={`mt-3 ${dark ? "text-white/80" : "text-foreground/70"}`} />}
    </div>
  )
}

export function PrivacyNote({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed ${className}`}>
      We never sell or share donor information.{" "}
      <Link href="/privacy" className="font-semibold underline underline-offset-2 hover:opacity-80">
        Privacy Policy
      </Link>
    </p>
  )
}
