import { NextRequest, NextResponse } from "next/server"
import { APPLICATION_FIELDS, IGNORED_FIELDS } from "@/lib/application-fields"

/**
 * Receives a copy of each /apply submission and adds it as a row in the
 * applications Google Sheet, through the Apps Script web app in
 * integrations/google-sheets/Code.gs.
 *
 * Needs two Vercel environment variables:
 *   GOOGLE_SHEETS_WEBHOOK_URL     the Apps Script web app URL (ends in /exec)
 *   GOOGLE_SHEETS_WEBHOOK_SECRET  the same value as SHARED_SECRET in the script
 *
 * Applications hold personal and health details, so this route never logs
 * or echoes what was submitted.
 */

const MAX_FIELD_LENGTH = 10_000
const SHEET_TIMEOUT_MS = 9_000

const COLUMN_FOR: Map<string, string> = new Map(APPLICATION_FIELDS.map(([name, column]) => [name, column]))

function toColumns(form: FormData): Record<string, string> {
  const values = new Map<string, string[]>()
  for (const [name, value] of form.entries()) {
    if (IGNORED_FIELDS.has(name) || typeof value !== "string") continue
    const v = value.trim().slice(0, MAX_FIELD_LENGTH)
    if (!v) continue
    const list = values.get(name) ?? []
    // Some radio groups post the same answer twice; keep each value once.
    if (!list.includes(v)) list.push(v)
    values.set(name, list)
  }

  const row: Record<string, string> = {}
  // Known fields first, in form order, so a fresh sheet gets tidy columns.
  for (const [name, column] of APPLICATION_FIELDS) {
    row[column] = (values.get(name) ?? []).join(", ")
  }
  // Anything new on the form still lands, under its raw name.
  for (const [name, list] of values) {
    if (!COLUMN_FOR.has(name)) row[name.slice(0, 100)] = list.join(", ")
  }
  return row
}

export async function POST(request: NextRequest) {
  const url = process.env.GOOGLE_SHEETS_WEBHOOK_URL
  const secret = process.env.GOOGLE_SHEETS_WEBHOOK_SECRET
  if (!url || !secret) {
    // Not set up yet: the email copy still goes out, so don't block the applicant.
    return NextResponse.json({ ok: false, reason: "not-configured" }, { status: 200 })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  const fields = toColumns(form)
  if (!fields["Full Name"] || !fields["Email"]) {
    return NextResponse.json({ ok: false }, { status: 400 })
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      // text/plain keeps Apps Script happy and avoids a CORS preflight.
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ secret, fields }),
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(SHEET_TIMEOUT_MS),
    })
    const result = (await res.json().catch(() => null)) as { ok?: boolean } | null
    if (!res.ok || !result?.ok) {
      console.error("apply: sheet rejected the row", res.status)
      return NextResponse.json({ ok: false }, { status: 502 })
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("apply: could not reach the sheet", err instanceof Error ? err.name : "error")
    return NextResponse.json({ ok: false }, { status: 502 })
  }
}
