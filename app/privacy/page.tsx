import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Privacy Policy | Adventure Therapy",
  description:
    "How the Adventure Therapy Scholarship Foundation and Adventure Therapy, LLC collect, use, and protect your information. We do not sell, rent, or trade your personal information.",
  alternates: { canonical: "/privacy" },
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border pt-10">
      <h2 className="text-2xl font-bold tracking-tight text-at-dark-green sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4 text-base leading-relaxed text-foreground/80">{children}</div>
    </section>
  )
}

const collected = [
  {
    who: "Donors and sponsors",
    what: "Name, email, billing address, gift amount and date, company name for sponsorships",
    how: "You give it when you donate or pay an invoice",
  },
  {
    who: "Program applicants",
    what: "Name, preferred name, email, phone, city and state, age or date of birth, gender (optional), the program you apply for, your answers about goals, physical readiness, emotional readiness, support you receive, dietary and accessibility needs, and whether you need a scholarship",
    how: "You give it on our application and in follow-up screening",
  },
  {
    who: "Website visitors",
    what: "Device and browser type, pages viewed, approximate location from your IP address",
    how: "Collected automatically by our website host",
  },
  {
    who: "Anyone who contacts us",
    what: "Name, contact details, and what you tell us",
    how: "You email, call, or message us",
  },
]

export default function PrivacyPage() {
  return (
    <div className="py-16 sm:py-20 lg:py-24">
      <div className="container mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <header>
          <p className="text-sm font-bold uppercase tracking-widest text-at-blue">Privacy Policy</p>
          <h1 className="mt-3 text-balance text-4xl font-bold tracking-tight text-at-dark-green sm:text-5xl">
            Your information, protected
          </h1>
          <p className="mt-4 text-sm font-semibold text-foreground/70">Effective date: August 17, 2026</p>
          <div className="mt-8 rounded-lg border-l-4 border-at-orange bg-muted p-6">
            <p className="text-lg font-semibold leading-relaxed text-at-dark-green">
              We do not sell, rent, or trade your personal information, and we never share donor or applicant lists
              with other organizations.
            </p>
          </div>
        </header>

        <div className="mt-12 space-y-12">
          <Section id="who-we-are" title="Who we are">
            <p>This policy explains how two related organizations collect, use, and protect your information:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Adventure Therapy Scholarship Foundation</strong> (&ldquo;the Foundation&rdquo;), an Arkansas
                nonprofit and 501(c)(3) public charity that accepts donations and sponsorships and funds participant
                scholarships.
              </li>
              <li>
                <strong>Adventure Therapy, LLC</strong> (&ldquo;Adventure Therapy&rdquo;), which designs and leads the
                outdoor adventure programs.
              </li>
            </ul>
            <p>
              &ldquo;We,&rdquo; &ldquo;us,&rdquo; and &ldquo;our&rdquo; mean both organizations. This policy covers
              adventuretherapy.co, our program application, donations and payments, email, and any other way you
              contact us.
            </p>
            <p>
              Questions? Email{" "}
              <a href="mailto:jessy@adventuretherapy.co" className="font-semibold text-at-blue underline underline-offset-2">
                jessy@adventuretherapy.co
              </a>{" "}
              or call{" "}
              <a href="tel:+14796444069" className="font-semibold text-at-blue underline underline-offset-2">
                (479) 644-4069
              </a>
              .
            </p>
          </Section>

          <Section id="information-we-collect" title="Information we collect">
            <p>We collect only what we need to run our programs, process gifts, and keep in touch with you.</p>
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-at-dark-green text-white">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">Who you are</th>
                    <th scope="col" className="px-4 py-3 font-semibold">What we collect</th>
                    <th scope="col" className="px-4 py-3 font-semibold">How we get it</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-card">
                  {collected.map((row) => (
                    <tr key={row.who} className="align-top">
                      <th scope="row" className="px-4 py-3 font-semibold text-at-dark-green">{row.who}</th>
                      <td className="px-4 py-3">{row.what}</td>
                      <td className="px-4 py-3">{row.how}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              <strong>Payment card details.</strong> Donations and payments are processed by Stripe. Your full card or
              bank account number goes directly to Stripe and is never stored by us. We receive only the last four
              digits, card type, and payment status.
            </p>
            <p>
              <strong>Sensitive information.</strong> Our programs serve veterans and first responders, people in
              recovery, couples, and survivors of domestic violence. Applying may reveal health, recovery, or personal
              safety information. We treat everything you share on an application as confidential, use it only to
              evaluate and support your participation, and limit access to the staff who review applications.
            </p>
          </Section>

          <Section id="how-we-use-it" title="How we use your information">
            <ul className="list-disc space-y-2 pl-6">
              <li>Process donations, sponsorships, and payments, and send receipts and tax acknowledgments.</li>
              <li>
                Review applications, decide on program placement and scholarships, and plan safe trips (dietary needs,
                accessibility, emergency planning).
              </li>
              <li>
                Thank donors and send updates about our programs and impact. You can opt out of updates at any time.
              </li>
              <li>Answer your questions and keep required financial, tax, and nonprofit records.</li>
              <li>Keep our website working, secure, and useful.</li>
            </ul>
            <p>
              We will ask your permission before using your name, photo, or story in any public material, such as
              testimonials, social media, or our newsletter.
            </p>
          </Section>

          <Section id="who-we-share-it-with" title="Who we share it with">
            <p>We share information only in these cases:</p>
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Between the Foundation and Adventure Therapy.</strong> If you receive a scholarship, the
                Foundation and Adventure Therapy share the information needed to place you in a program and pay for it.
              </li>
              <li>
                <strong>Service providers</strong> who work for us under confidentiality obligations: Stripe (payments
                and receipts), our website host, MailChimp, and lodging, transportation, and outfitter partners for the
                trip you join (only the details they need, such as your name and dietary or accessibility needs).
              </li>
              <li>
                <strong>Safety.</strong> In an emergency during a program, we share necessary information with medical
                or emergency responders.
              </li>
              <li>
                <strong>Legal reasons.</strong> When the law requires it, such as a valid subpoena, or to protect
                someone&rsquo;s safety.
              </li>
            </ul>
            <p>
              We do not publish donor names or gift amounts without permission. If you would like your gift to be
              anonymous, tell us and we will keep it that way.
            </p>
          </Section>

          <Section id="how-we-protect-it" title="How we protect it">
            <p>
              We limit access to the people who need it, use password-protected accounts, and rely on Stripe&rsquo;s
              secure systems for payments. No system is perfectly secure. If a breach affects your personal
              information, we will notify you as required by Arkansas law.
            </p>
          </Section>

          <Section id="how-long-we-keep-it" title="How long we keep it">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Donation and payment records:</strong> 7 years, for tax and audit purposes.
              </li>
              <li>
                <strong>Applications:</strong> for 3 years after your application or program ends, then deleted, unless
                you ask us to delete them sooner.
              </li>
              <li>
                <strong>Email list:</strong> until you unsubscribe.
              </li>
            </ul>
          </Section>

          <Section id="your-choices" title="Your choices">
            <ul className="list-disc space-y-2 pl-6">
              <li>
                <strong>Stop emails:</strong> use the unsubscribe link in any email, or contact us.
              </li>
              <li>
                <strong>See, correct, or delete your information:</strong> email us and we will respond within 30 days.
                We may keep records the law requires us to keep, such as donation receipts.
              </li>
              <li>
                <strong>Give anonymously:</strong> tell us, and we will not list your name publicly.
              </li>
            </ul>
          </Section>

          <Section id="children" title="Children">
            <p>
              Our programs and website are for adults 18 and older. We do not knowingly collect information from
              children under 13. If you believe a child has sent us information, contact us and we will delete it.
            </p>
          </Section>

          <Section id="changes" title="Changes to this policy">
            <p>
              If we update this policy, we will post the new version on this page with a new effective date. For
              significant changes, we will also notify people on our email list.
            </p>
          </Section>

          <Section id="contact" title="Contact us">
            <p className="font-semibold text-at-dark-green">
              Adventure Therapy Scholarship Foundation and Adventure Therapy, LLC
            </p>
            <p>
              <a href="mailto:jessy@adventuretherapy.co" className="font-semibold text-at-blue underline underline-offset-2">
                jessy@adventuretherapy.co
              </a>{" "}
              ·{" "}
              <a href="tel:+14796444069" className="font-semibold text-at-blue underline underline-offset-2">
                (479) 644-4069
              </a>
            </p>
          </Section>
        </div>
      </div>
    </div>
  )
}
