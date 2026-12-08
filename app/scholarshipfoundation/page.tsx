import type React from "react"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { NewsletterSignup, PrivacyNote } from "@/components/newsletter-signup"
import { FOUNDATION_EIN } from "@/lib/giving"
import { DonateWidget } from "./donate-widget"

export const metadata: Metadata = {
  title: "Adventure Therapy Scholarship Foundation | Adventure Therapy",
  description:
    "The Adventure Therapy Scholarship Foundation is a 501(c)(3) nonprofit funding full scholarships so veterans, first responders, people in recovery, couples and survivors of domestic violence can experience coach-led adventure therapy at no cost.",
  alternates: { canonical: "/scholarshipfoundation" },
  openGraph: {
    title: "Adventure Therapy Scholarship Foundation",
    description: "Healing shouldn't depend on who can afford the trip. Give a scholarship today.",
    url: "/scholarshipfoundation",
    images: [{ url: "/images/scholarshipfoundation/pikes-peak-summit.jpg", width: 2000, height: 1500 }],
  },
}

/* ---------- Content (edit here) ---------- */

const SAGE = "#90B29A"

const pillars = [
  { title: "Wilderness", body: "Restores a mind worn down by stress and noise." },
  { title: "Physical Challenge", body: "Builds the self-belief that comes from doing hard things." },
  { title: "Social Connection", body: "Rewires isolation into belonging." },
]

const covers = [
  "Certified adventure coaches at a 4–5 to 1 ratio, with a licensed counselor embedded on every trip",
  "Lodging, chef-prepared meals and all gear",
  "Water, e-bike, yoga and summit days designed to build strength step by step",
  "Pre-trip training plans and group calls, plus support coming home",
]

const cohorts = [
  { name: "Heroes", body: "Veterans and first responders carrying the weight of service." },
  { name: "Recovery", body: "Men and women six months or more into sobriety, building a life worth staying sober for." },
  { name: "Couples", body: "Partners in crisis, finding their way back to each other through shared challenge." },
  { name: "Survivors", body: "Women rebuilding strength and confidence after domestic violence." },
]

/** Update `raised` as money comes in; the bar width is calculated from it. */
const campaign = [
  { name: "Recovery Cohort", raised: 0, goal: 20000, color: "bg-at-blue" },
  { name: "Survivors Cohort", raised: 0, goal: 20000, color: "bg-[#ec6c31]" },
]

const waysToGive = [
  {
    title: "Sponsor a Cohort",
    body: "Underwrite an entire trip of about ten participants. Sponsors are recognized on participant gear, in trip content and on this page.",
    cta: { label: "Talk with us about sponsorship →", href: "mailto:jessy@adventuretherapy.co?subject=Sponsor%20a%20Cohort" },
  },
  {
    title: "Become a Founding Partner",
    body: "Businesses, churches and community organizations who stand with us in our first years and help build a lasting scholarship fund.",
    cta: { label: "Become a partner →", href: "mailto:jessy@adventuretherapy.co?subject=Founding%20Partner" },
  },
  {
    title: "Give through a fund or employer",
    body: `Recommend a grant from your donor-advised fund, ask about employer matching, or give appreciated stock. Our EIN is ${FOUNDATION_EIN}.`,
    cta: { label: "Get giving details →", href: "mailto:jessy@adventuretherapy.co?subject=Planned%20Gift" },
  },
  {
    title: "Give by check",
    body: "Payable to Adventure Therapy Scholarship Foundation.\n848 Lynn Drive\nPea Ridge, AR 72751",
  },
  {
    title: "Give in honor or memory",
    body: "Dedicate your scholarship gift to someone who served, someone in recovery, or someone who showed you what courage looks like.",
  },
  {
    title: "Run, ride or fundraise",
    body: "Join our 2027 fundraising race or start your own campaign. Details coming soon!",
  },
]

/** PLACEHOLDER: replace with partner logos when available. */
const partnerLogos = ["[Partner logo]", "[Partner logo]", "[Partner logo]", "[Partner logo]"]

const testimonials = [
  { quote: "I saw determination, love, compassion, and pure grit. That was something my heart truly needed.", by: "Cass K., Heroes Cohort" },
  { quote: "Everyone was willing to help carry each other's weight, both literally and emotionally.", by: "Daniel M., Heroes Cohort" },
  { quote: "Every step challenged us, but we accomplished it as a team.", by: "Mike M., Heroes Cohort" },
]

/**
 * PLACEHOLDERS: fill in names and bios. To add a headshot, put the photo in
 * /public/images/scholarshipfoundation/ and set `photo` to its path.
 */
const board: { name: string; role: string; bio: string; photo?: string }[] = [
  { name: "[Name]", role: "President", bio: "[1–2 sentence bio]" },
  { name: "Stu Rowland", role: "Vice President", bio: "[1–2 sentence bio]" },
  { name: "Stefanie Rowland", role: "Secretary", bio: "[1–2 sentence bio]" },
  { name: "[Name]", role: "Treasurer", bio: "[1–2 sentence bio]" },
  { name: "[Name]", role: "Director at Large", bio: "[1–2 sentence bio]" },
  { name: "[Name]", role: "Director at Large", bio: "[1–2 sentence bio]" },
  { name: "Chris Davis", role: "Co-Founder", bio: "[Army Guard veteran, firefighter/paramedic — 1–2 sentence bio]" },
  { name: "Jessy Davis", role: "Co-Founder", bio: "[Army Guard veteran, EMR, endurance athlete — 1–2 sentence bio]" },
]

/** PLACEHOLDERS: add an href for each document once it is uploaded (e.g. a PDF in /public). */
const documents: { label: string; status: string; href?: string }[] = [
  { label: "IRS 501(c)(3) Determination Letter", status: "[PDF]" },
  { label: "Form 990 & Annual Financials", status: "First filing 2027" },
  { label: "Annual Impact Report", status: "Coming 2027" },
  { label: "Bylaws & Conflict of Interest Policy", status: "[PDF]" },
  { label: "Scholarship Policy & Selection Criteria", status: "[PDF]" },
  { label: "Donor Privacy Policy", status: "Read", href: "/privacy" },
]

const faqs = [
  {
    q: "Is my donation tax-deductible?",
    a: `Yes. The Adventure Therapy Scholarship Foundation is a 501(c)(3) public charity (EIN ${FOUNDATION_EIN}). You'll receive an emailed receipt for your records.`,
  },
  {
    q: "How is the Foundation related to Adventure Therapy, LLC?",
    a: "The LLC designs and leads the trips. The Foundation is an independent nonprofit that raises money and pays for scholarship participants' seats. Corporate retreats and paid programs run by the LLC help keep scholarship trips affordable.",
  },
  {
    q: "How are scholarship recipients chosen?",
    a: "Applicants are reviewed against our written Scholarship Policy by the board's Program Impact Committee. [Add a one-line summary of the selection process.]",
  },
  {
    q: "Can my company sponsor a trip?",
    a: "Absolutely. Email jessy@adventuretherapy.co and we'll send our sponsorship prospectus.",
  },
]

/* ---------- Building blocks ---------- */

function Eyebrow({ children, className = "text-at-blue" }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-sm font-bold uppercase tracking-[0.18em] ${className}`}>{children}</p>
}

function H2({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl ${className}`}>
      {children}
    </h2>
  )
}

const container = "container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"

/* ---------- Page ---------- */

export default function ScholarshipFoundationPage() {
  return (
    <div className="bg-[#f5f7f4] text-at-dark-green">
      {/* HERO */}
      <section className="bg-at-dark-green pb-20 pt-12 text-white sm:pb-24 sm:pt-16">
        <div className={`${container} grid items-center gap-14 lg:grid-cols-2`}>
          <div className="flex flex-col gap-6">
            <Eyebrow className="text-[#90B29A]">Adventure Therapy Scholarship Foundation · A 501(c)(3) nonprofit</Eyebrow>
            <h1 className="text-balance text-white text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Healing shouldn&rsquo;t depend on who can afford the trip.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
              We fund full scholarships so veterans, first responders, people in recovery, couples in crisis and women
              rebuilding after domestic violence can experience coach-led adventure therapy, at no cost to them.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#donate"
                className="rounded-full bg-at-orange px-8 py-4 text-sm font-bold uppercase tracking-wide text-at-dark-green shadow-md hover:bg-at-orange/90"
              >
                Give a scholarship
              </a>
              <a
                href="#sponsor"
                className="rounded-full border-2 border-[#90B29A] px-7 py-3.5 text-sm font-bold text-white hover:bg-white/10"
              >
                Sponsor a Cohort
              </a>
            </div>
          </div>
          <div className="relative">
            <Image
              src="/images/scholarshipfoundation/pikes-peak-summit.jpg"
              alt="Adventure Therapy's first veteran cohort together on the summit of Pike's Peak, June 2026"
              width={2000}
              height={1500}
              priority
              className="aspect-[4/3] w-full rounded-3xl object-cover object-[center_62%]"
            />
            <div className="mt-4 max-w-60 rounded-2xl sm:absolute sm:mt-0 bg-[#f5f7f4] px-5 py-4 text-at-dark-green shadow-xl sm:-left-5 sm:bottom-8">
              <p className="text-3xl font-extrabold leading-none">14,115 ft</p>
              <p className="pt-1.5 text-sm leading-snug">Summited by our first veteran cohort on Pike&rsquo;s Peak, June 2026.</p>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section id="mission" className="scroll-mt-20 py-20 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-[1fr_1.4fr]`}>
          <div>
            <Eyebrow>Our mission</Eyebrow>
            <H2 className="pt-3">A prescription for life, written for the people who need it most.</H2>
          </div>
          <div className="flex flex-col gap-5 text-lg leading-relaxed">
            <p>
              The Adventure Therapy Scholarship Foundation exists to make transformative outdoor experiences accessible
              to the people who need them most, which is almost everyone. Nature, movement, challenge and community are
              powerful medicine, but cost keeps them out of reach for many who are carrying the heaviest loads.
            </p>
            <p>
              Our programs are delivered by Adventure Therapy, LLC: evidence-based, coach-led wilderness experiences
              built on three pillars. The Foundation&rsquo;s job is simple: raise the funds so that every seat on a
              scholarship trip is fully covered.
            </p>
            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {pillars.map((p) => (
                <div key={p.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <p className="text-lg font-bold">{p.title}</p>
                  <p className="pt-1.5 text-sm leading-relaxed text-[#35585f]">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* WHAT A SCHOLARSHIP COVERS */}
      <section className="py-20 sm:py-24" style={{ backgroundColor: SAGE }}>
        <div className={`${container} grid items-center gap-12 lg:grid-cols-2`}>
          <Image
            src="/images/scholarshipfoundation/rafting-teamwork.jpg"
            alt="Participants paddling together through whitewater rapids in yellow rafts"
            width={2000}
            height={1125}
            className="aspect-[3/2] w-full rounded-3xl object-cover object-[55%_center]"
          />
          <div className="flex flex-col gap-4">
            <Eyebrow className="text-at-dark-green">Every scholarship is a full ride</Eyebrow>
            <H2 className="text-at-dark-green">Five days. Zero cost to the participant.</H2>
            <ul className="flex flex-col gap-3 text-lg">
              {covers.map((c) => (
                <li key={c} className="flex gap-3">
                  <span aria-hidden="true" className="font-extrabold">
                    —
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section id="cohorts" className="scroll-mt-20 py-20 sm:py-24">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="max-w-3xl">
            <Eyebrow>Who your gift serves</Eyebrow>
            <H2 className="pt-3">Four cohorts. One belief: no one heals alone.</H2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {cohorts.map((c, i) => (
              <div key={c.name} className="flex flex-col gap-3 rounded-3xl bg-at-dark-green p-8 text-white">
                <p className="text-xs font-bold tracking-[0.16em] text-[#90B29A]">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="text-2xl font-extrabold text-white">{c.name}</h3>
                <p className="text-sm leading-relaxed text-white/85">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2027 CAMPAIGN */}
      <section className="pb-20 sm:pb-24">
        <div className={container}>
          <div className="grid items-center gap-12 rounded-[2rem] bg-white p-7 shadow-sm sm:p-12 lg:grid-cols-[1.3fr_1fr] lg:p-16">
            <div className="flex flex-col gap-4">
              <Eyebrow className="text-[#b4481a]">Now funding · Spring 2027</Eyebrow>
              <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl">
                Two scholarship cohorts at Horseshoe Canyon Ranch, Arkansas
              </h2>
              <p className="text-lg leading-relaxed">
                This spring we&rsquo;re sending one group of people in recovery and one group of women who have
                survived domestic violence on a five-day adventure in the Ozarks: floating the Buffalo River, biking,
                yoga and climbing. Each cohort costs about $20,000 to fully fund.
              </p>
              <div className="flex flex-col gap-4 pt-2">
                {campaign.map((c) => {
                  const pct = Math.min(100, Math.round((c.raised / c.goal) * 100))
                  return (
                    <div key={c.name}>
                      <div className="flex justify-between text-sm font-bold">
                        <span>{c.name}</span>
                        <span>
                          ${c.raised.toLocaleString("en-US")} of ${c.goal.toLocaleString("en-US")}
                        </span>
                      </div>
                      <div
                        className="mt-1.5 h-3 rounded-full bg-[#e3ebe5]"
                        role="progressbar"
                        aria-label={`${c.name} funding`}
                        aria-valuenow={pct}
                        aria-valuemin={0}
                        aria-valuemax={100}
                      >
                        <div className={`h-3 rounded-full ${c.color}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
            <Image
              src="/images/scholarshipfoundation/horseshoe-canyon-zipline.jpg"
              alt="A participant ziplining arms-wide over the fall forest at Horseshoe Canyon Ranch"
              width={960}
              height={1201}
              className="aspect-square w-full rounded-3xl object-cover object-[center_35%]"
            />
          </div>
        </div>
      </section>

      {/* DONATE */}
      <section id="donate" className="scroll-mt-16 bg-at-dark-green py-20 text-white sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-2`}>
          <div className="flex flex-col gap-5">
            <Eyebrow className="text-[#90B29A]">Donate</Eyebrow>
            <H2 className="text-white">Send someone on the adventure that changes everything.</H2>
            <p className="text-lg leading-relaxed text-white/85">
              Your gift goes to the Foundation&rsquo;s scholarship fund and pays for participants&rsquo; seats on
              Adventure Therapy trips. The Adventure Therapy Scholarship Foundation is a 501(c)(3) nonprofit; donations
              are tax-deductible to the extent allowed by law.
            </p>
            <p className="text-sm text-white/70">EIN: {FOUNDATION_EIN}</p>
            <PrivacyNote className="text-sm text-white/80" />
          </div>
          <DonateWidget />
        </div>
      </section>

      {/* MORE WAYS TO GIVE */}
      <section id="sponsor" className="scroll-mt-20 py-20 sm:py-24">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="max-w-3xl">
            <Eyebrow>More ways to give</Eyebrow>
            <H2 className="pt-3">Go further with us.</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {waysToGive.map((w) => (
              <div key={w.title} className="flex flex-col gap-3 rounded-3xl bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-extrabold">{w.title}</h3>
                <p className="whitespace-pre-line text-base leading-relaxed text-[#35585f]">{w.body}</p>
                {w.cta && (
                  <a href={w.cta.href} className="pt-1 font-bold text-[#1f6f77] hover:text-at-dark-green">
                    {w.cta.label}
                  </a>
                )}
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-4 pt-2">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#35585f]">Thank you to our 2027 partners</p>
            <div className="grid grid-cols-2 gap-3.5 md:grid-cols-4">
              {partnerLogos.map((p, i) => (
                <div
                  key={i}
                  className="flex h-20 items-center justify-center rounded-2xl border-2 border-dashed border-[#90B29A] text-sm text-[#35585f]"
                >
                  {p}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* STORIES */}
      <section className="bg-white py-20 sm:py-24">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="max-w-3xl">
            <Eyebrow>In their words</Eyebrow>
            <H2 className="pt-3">What a scholarship makes possible.</H2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.by} className="m-0 flex flex-col gap-4 rounded-3xl bg-[#f5f7f4] p-8">
                <blockquote className="text-xl font-bold leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="text-sm text-[#35585f]">{t.by}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* BOARD */}
      <section id="board" className="scroll-mt-20 py-20 sm:py-24">
        <div className={`${container} flex flex-col gap-10`}>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <Eyebrow>Board of directors</Eyebrow>
              <H2 className="pt-3">The people who steward your gift.</H2>
            </div>
            <p className="max-w-md text-base text-[#35585f]">
              Our volunteer board governs the Foundation, approves every scholarship budget and holds us accountable to
              donors and participants.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {board.map((m, i) => (
              <div key={`${m.role}-${i}`} className="flex flex-col gap-3.5 rounded-3xl bg-white p-4 shadow-sm sm:p-5">
                {m.photo ? (
                  <Image
                    src={m.photo}
                    alt={m.name}
                    width={400}
                    height={400}
                    className="aspect-square w-full rounded-2xl object-cover"
                  />
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center rounded-2xl border-2 border-dashed border-[#90B29A] bg-[#e3ebe5] text-sm text-[#35585f]">
                    [Headshot]
                  </div>
                )}
                <div>
                  <p className="text-lg font-extrabold">{m.name}</p>
                  <p className="text-xs font-bold uppercase tracking-wide text-[#b4481a]">{m.role}</p>
                  <p className="pt-2 text-sm leading-relaxed text-[#35585f]">{m.bio}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-at-dark-green px-8 py-7 text-white">
            <p className="max-w-3xl text-lg text-white">
              Interested in serving on the board or a committee (Finance, Governance, Fundraising, Program Impact)?
              We&rsquo;d love to talk.
            </p>
            <a
              href="mailto:jessy@adventuretherapy.co?subject=ATSF%20Board%20Interest"
              className="rounded-full bg-[#f5f7f4] px-6 py-3 text-sm font-bold text-at-dark-green hover:bg-white"
            >
              Get in touch
            </a>
          </div>
        </div>
      </section>

      {/* ACCOUNTABILITY */}
      <section id="accountability" className="scroll-mt-20 bg-white py-20 sm:py-24">
        <div className={`${container} grid gap-12 lg:grid-cols-2`}>
          <div className="flex flex-col gap-4">
            <Eyebrow>Accountability &amp; transparency</Eyebrow>
            <H2>Your trust is part of the trip.</H2>
            <p className="text-lg leading-relaxed">
              The Foundation is a separate nonprofit from Adventure Therapy, LLC. Trip contracts between the two are
              priced at fair market value and approved by independent directors; our founders step out of those votes.
              Every director files an annual conflict-of-interest disclosure.
            </p>
          </div>
          <ul className="flex flex-col">
            {documents.map((d) => {
              const row = (
                <>
                  <span>{d.label}</span>
                  <span className="shrink-0 text-[#1f6f77]">{d.status} →</span>
                </>
              )
              const cls = "flex justify-between gap-4 border-b border-[#d6e2da] py-4 font-bold text-at-dark-green"
              return (
                <li key={d.label}>
                  {d.href ? (
                    <Link href={d.href} className={`${cls} hover:text-[#1f6f77]`}>
                      {row}
                    </Link>
                  ) : (
                    <div className={cls}>{row}</div>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </section>

      {/* APPLY */}
      <section className="py-20 sm:py-24">
        <div className={container}>
          <div className="flex flex-wrap items-center gap-10 rounded-[2rem] bg-at-blue p-7 text-[#0c2a30] sm:p-12 lg:p-16">
            <div className="flex min-w-0 flex-[1.4_1_420px] flex-col gap-3.5">
              <Eyebrow className="text-[#0c2a30]">Need a scholarship?</Eyebrow>
              <h2 className="text-3xl font-bold leading-tight text-[#0c2a30] sm:text-4xl">Apply for a fully funded adventure.</h2>
              <p className="text-lg text-[#0c2a30]">
                Open to adults 18+ (21+ for Couples) who fit one of our four cohorts. Recovery applicants need six
                months of sobriety and references; Survivors applicants need a safe living situation. Applications for
                2027 open [DATE].
              </p>
            </div>
            <Link
              href="/apply"
              className="rounded-full bg-at-dark-green px-8 py-4 text-sm font-bold uppercase tracking-wide text-white hover:bg-at-dark-green/90"
            >
              Start an application
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 sm:pb-24">
        <div className="container mx-auto flex max-w-3xl flex-col gap-7 px-4 sm:px-6 lg:px-8">
          <h2 className="text-center text-3xl font-bold sm:text-4xl">Questions donors ask</h2>
          <div className="flex flex-col gap-3">
            {faqs.map((f) => (
              <details key={f.q} className="group rounded-2xl bg-white px-6 py-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span aria-hidden="true" className="text-2xl leading-none transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-2.5 text-base text-[#35585f]">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="py-16" style={{ backgroundColor: SAGE }}>
        <div className={`${container} grid items-center gap-8 lg:grid-cols-2`}>
          <div>
            <h2 className="text-3xl font-bold text-at-dark-green sm:text-4xl">Follow the adventure.</h2>
            <p className="pt-2 text-lg">Trip stories, scholarship updates and 2027 race news, a few times a year.</p>
          </div>
          <NewsletterSignup id="foundation-newsletter-email" />
        </div>
      </section>

      {/* FOUNDATION DETAILS */}
      <section className="bg-[#0c2a30] py-10 text-sm text-[#b9cfc0]">
        <div className={`${container} flex flex-col gap-2`}>
          <p className="text-base font-bold text-white">Adventure Therapy Scholarship Foundation</p>
          <p className="text-[#b9cfc0]">An Arkansas nonprofit corporation and 501(c)(3) public charity · EIN {FOUNDATION_EIN}</p>
          <p className="text-[#b9cfc0]">848 Lynn Drive, Pea Ridge, AR 72751 · Female- and veteran-founded.</p>
          <p className="pt-2 text-xs text-[#b9cfc0]">
            Contributions are tax-deductible to the extent allowed by law. No goods or services are provided in
            exchange for donations unless stated on your receipt.
          </p>
        </div>
      </section>
    </div>
  )
}
