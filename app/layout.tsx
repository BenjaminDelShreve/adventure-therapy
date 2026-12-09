import type React from "react"
import type { Metadata } from "next"
import { Open_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { SITE_URL } from "@/lib/site"
import "./globals.css"

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-open-sans",
  display: "swap",
})

/** Canonical OG/Twitter preview image (absolute URL for social crawlers). */
const ogImageUrl = `${SITE_URL}/images/logo-color.png`

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Adventure Therapy | Healing Through Nature",
  description:
    "Evidence-based outdoor therapy programs combining wilderness experiences with professional mental health support.",
  openGraph: {
    title: "Adventure Therapy | Healing Through Nature",
    description:
      "Evidence-based outdoor therapy programs combining wilderness experiences with professional mental health support.",
    type: "website",
    siteName: "Adventure Therapy",
    images: [
      {
        url: ogImageUrl,
        width: 720,
        height: 599,
        alt: "Adventure Therapy - Healing Through Nature",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Adventure Therapy | Healing Through Nature",
    description:
      "Evidence-based outdoor therapy programs combining wilderness experiences with professional mental health support.",
    images: [ogImageUrl],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={openSans.variable}>
      <body className="font-sans antialiased">
        <div className="min-h-screen flex flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        <Analytics />
      </body>
    </html>
  )
}
