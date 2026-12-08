import Link from "next/link"
import { Button } from "@/components/ui/button"
import { NewsletterSignup, PrivacyNote } from "@/components/newsletter-signup"
import { STRIPE_DONATE_URL } from "@/lib/giving"

export function SupportFoundation() {
  return (
    <section id="give" className="bg-at-dark-green py-16 text-white sm:py-20">
      <div className="container mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-at-light-green">
            Adventure Therapy Scholarship Foundation
          </p>
          <h2 className="mt-3 text-balance text-white text-3xl font-bold tracking-tight sm:text-4xl">
            Send someone on the adventure that changes everything.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-white/85">
            Our 501(c)(3) Foundation funds full scholarships for veterans, first responders, people in recovery,
            couples, and survivors of domestic violence. Gifts are tax-deductible to the extent allowed by law.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={STRIPE_DONATE_URL} target="_blank" rel="noopener noreferrer">
              <Button
                size="lg"
                className="bg-at-orange text-at-dark-green hover:bg-at-orange/90 border-2 border-at-orange font-bold px-8"
              >
                Donate
              </Button>
            </a>
            <Link
              href="/scholarshipfoundation"
              className="text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80"
            >
              Learn about the Foundation
            </Link>
          </div>
          <PrivacyNote className="mt-4 text-white/80" />
        </div>
        <div className="rounded-lg bg-white/10 p-6 sm:p-8">
          <h3 className="text-2xl font-bold text-white">Follow the adventure</h3>
          <p className="mt-2 mb-5 text-white/85">Trip stories, scholarship updates, and race news, a few times a year.</p>
          <NewsletterSignup id="home-newsletter-email" tone="dark" showPrivacyNote={false} />
        </div>
      </div>
    </section>
  )
}
