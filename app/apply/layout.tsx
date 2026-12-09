import type { Metadata } from "next"
import type React from "react"

export const metadata: Metadata = {
  title: "Apply | Adventure Therapy",
  alternates: { canonical: "/apply" },
}

export default function ApplyLayout({ children }: { children: React.ReactNode }) {
  return children
}
