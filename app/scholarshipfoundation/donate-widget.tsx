"use client"

import { useState } from "react"
import { STRIPE_DONATE_URL, STRIPE_MONTHLY_URLS } from "@/lib/giving"

const AMOUNTS = [50, 100, 250, 500, 1000, 2000] as const

const IMPACT: Record<number, string> = {
  50: "Goes directly to the scholarship fund that sends participants on their adventure.",
  100: "Goes directly to the scholarship fund that sends participants on their adventure.",
  250: "Covers meals for one participant on one adventure.",
  500: "Goes directly to the scholarship fund that sends participants on their adventure.",
  1000: "Covers about half of one participant’s full scholarship.",
  2000: "Funds roughly one full five-day scholarship (based on a ~$20,000 cohort of ten).",
}

const fmt = (n: number) => "$" + n.toLocaleString("en-US")

export function DonateWidget() {
  const [amount, setAmount] = useState<number>(250)
  const [freq, setFreq] = useState<"once" | "monthly">("once")
  const hasMonthly = Object.values(STRIPE_MONTHLY_URLS).some(Boolean)
  const monthly = hasMonthly && freq === "monthly"
  const link = monthly ? STRIPE_MONTHLY_URLS[amount] || "" : STRIPE_DONATE_URL

  return (
    <div className="flex flex-col gap-5 rounded-2xl bg-[#f5f7f4] p-6 text-at-dark-green sm:p-10">
      {hasMonthly && (
        <div role="group" aria-label="Gift frequency" className="flex rounded-full bg-[#e3ebe5] p-1">
          {(["once", "monthly"] as const).map((f) => (
            <button
              key={f}
              type="button"
              aria-pressed={freq === f}
              onClick={() => setFreq(f)}
              className={`min-h-11 flex-1 rounded-full text-sm font-bold transition-colors ${
                freq === f ? "bg-at-dark-green text-white" : "text-at-dark-green"
              }`}
            >
              {f === "once" ? "One-time" : "Monthly"}
            </button>
          ))}
        </div>
      )}
      <div role="group" aria-label="Gift amount" className="grid grid-cols-3 gap-2.5">
        {AMOUNTS.map((a) => (
          <button
            key={a}
            type="button"
            aria-pressed={amount === a}
            onClick={() => setAmount(a)}
            className={`min-h-14 rounded-xl border-2 text-lg font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-at-orange ${
              amount === a
                ? "border-at-dark-green bg-at-dark-green text-white"
                : "border-[#cfdcd3] bg-white text-at-dark-green hover:border-at-dark-green"
            }`}
          >
            {fmt(a)}
          </button>
        ))}
      </div>
      <div className="rounded-xl bg-white px-4 py-4 text-sm leading-relaxed">
        <p className="font-bold" aria-live="polite">
          {monthly ? `${fmt(amount)} every month` : `A one-time gift of ${fmt(amount)}`}
        </p>
        <p className="pt-1 text-[#35585f]">{IMPACT[amount]}</p>
      </div>
      <a
        href={link || "#donate"}
        target={link ? "_blank" : undefined}
        rel="noopener noreferrer"
        aria-disabled={!link}
        className="rounded-full bg-at-orange px-6 py-4 text-center text-base font-bold uppercase tracking-wide text-at-dark-green shadow-md transition-colors hover:bg-at-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-at-dark-green focus-visible:ring-offset-2"
      >
        Donate {fmt(amount)}
        {monthly ? "/mo" : ""} securely
      </a>
      <p className="text-center text-xs text-[#35585f]">
        You&rsquo;ll confirm your gift amount on Stripe&rsquo;s secure donation page.
      </p>
    </div>
  )
}
