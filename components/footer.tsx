import Link from "next/link"
import { NewsletterSignup } from "@/components/newsletter-signup"
import { STRIPE_DONATE_URL } from "@/lib/giving"

const linkClass = "text-sm text-foreground/70 hover:text-foreground"

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted">
      <div className="container mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="text-lg font-bold text-at-dark-green">Adventure Therapy</div>
            <p className="mt-2 text-sm leading-relaxed text-foreground/70">
              Healing through nature, guided by professionals.
            </p>
            <div className="mt-6">
              <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">Follow the adventure</h3>
              <p className="mt-2 mb-3 text-sm text-foreground/70">Trip stories and scholarship updates, a few times a year.</p>
              <NewsletterSignup id="footer-newsletter-email" />
            </div>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">
              <Link href="/#programs" className="hover:text-foreground">
                Programs
              </Link>
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/#programs" className={linkClass}>
                  Heroes
                </Link>
              </li>
              <li>
                <Link href="/#programs" className={linkClass}>
                  Recovery
                </Link>
              </li>
              <li>
                <Link href="/#programs" className={linkClass}>
                  Couples
                </Link>
              </li>
              <li>
                <Link href="/#programs" className={linkClass}>
                  Survivors
                </Link>
              </li>
              <li>
                <Link href="/apply" className={linkClass}>
                  Apply
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">Give</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/scholarshipfoundation" className={linkClass}>
                  Scholarship Foundation
                </Link>
              </li>
              <li>
                <a href={STRIPE_DONATE_URL} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Donate
                </a>
              </li>
              <li>
                <Link href="/privacy" className={linkClass}>
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-foreground">Contact</h3>
            <ul className="mt-4 space-y-2">
              <li>
                <a href="mailto:jessy@adventuretherapy.co" className={`${linkClass} break-all sm:break-normal`}>
                  jessy@adventuretherapy.co
                </a>
              </li>
              <li>
                <a href="tel:+14796444069" className={linkClass}>
                  (479) 644-4069
                </a>
              </li>
              <li className="text-sm text-foreground/70">Founded in Arkansas… Adventuring Everywhere</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-foreground/60">
          <p>
            © 2026 Adventure Therapy, LLC and Adventure Therapy Scholarship Foundation, a 501(c)(3) nonprofit. All
            rights reserved. ·{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-foreground">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
