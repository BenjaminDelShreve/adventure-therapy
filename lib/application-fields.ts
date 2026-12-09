/**
 * The apply form's fields, in the order they appear on /apply, with the
 * column heading each one gets in the applications Google Sheet.
 *
 * If you add a field to the form, add it here too so it gets a clear
 * heading. (Fields missing from this list still reach the sheet, under
 * their raw form name, in a new column at the far right.)
 */
export const APPLICATION_FIELDS: ReadonlyArray<readonly [formName: string, column: string]> = [
  ["full_name", "Full Name"],
  ["preferred_name", "Preferred Name"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["city", "City"],
  ["state", "State"],
  ["use_date_of_birth", "Gave Date of Birth"],
  ["date_of_birth", "Date of Birth"],
  ["age", "Age"],
  ["gender", "Gender"],
  ["program_category", "Program"],
  ["partner_name", "Partner Name"],
  ["partner_email", "Partner Email"],
  ["branch_or_role", "Branch / Role"],
  ["what_drew_you", "What Drew You"],
  ["hoping_to_gain", "Hoping to Gain"],
  ["participated_before", "Participated Before"],
  ["participated_description", "Past Participation Details"],
  ["physical_activity", "Physical Activity"],
  ["emotional_readiness", "Emotional Readiness"],
  ["professional_supports", "Professional Supports"],
  ["service_background[]", "Service Background"],
  ["experiencing_isolation", "Experiencing Isolation"],
  ["in_recovery", "In Recovery"],
  ["recovery_length", "Recovery Length"],
  ["recovery_support", "Recovery Support"],
  ["together_length", "Together How Long"],
  ["both_partners_willing", "Both Partners Willing"],
  ["couples_counseling", "Couples Counseling"],
  ["able_to_commit", "Able to Commit"],
  ["financial_assistance", "Financial Assistance"],
  ["dietary_accessibility", "Dietary / Accessibility Needs"],
  ["aligned_with_values", "Aligned with Values"],
  ["anything_else", "Anything Else"],
  ["not_guarantee", "Ack: Not a Guarantee"],
  ["additional_screening", "Ack: Additional Screening"],
  ["information_accurate", "Ack: Info Accurate"],
]

/** Form fields that only steer the email service and never go in the sheet. */
export const IGNORED_FIELDS = new Set(["_captcha", "_next", "_subject", "_template", "_honey"])
