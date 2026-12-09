/**
 * Adventure Therapy: application form -> Google Sheet
 *
 * Paste this whole file into the "Participant Applications" sheet
 * (Extensions > Apps Script), replacing whatever is there, then deploy it as
 * a web app (Execute as: Me, Who has access: Anyone).
 *
 * The website sends each application here with a shared secret. Anything
 * without the right secret is ignored, so the web app URL alone is not
 * enough to write to the sheet.
 */

// 1) Must match GOOGLE_SHEETS_WEBHOOK_SECRET in Vercel exactly.
const SHARED_SECRET = 'PASTE-THE-SECRET-HERE';

// 2) Tab that collects applications (created automatically if missing).
const SHEET_NAME = 'Applications';

// 3) Optional email alert for each new application. Leave the list empty to
//    turn it off, or add addresses to turn it on, e.g.
//    const NOTIFY_EMAILS = ['jessy@adventuretherapy.co'];
//    The alert holds only the applicant's name, program and a link to the
//    sheet, never their answers.
const NOTIFY_EMAILS = ['jessy@adventuretherapy.co', 'chris@adventuretherapy.co'];

const TIME_ZONE = 'America/Chicago';

function doPost(e) {
  let data;
  try {
    data = JSON.parse(e.postData.contents);
  } catch (err) {
    return reply_(false);
  }
  if (!data || data.secret !== SHARED_SECRET || SHARED_SECRET === 'PASTE-THE-SECRET-HERE') {
    return reply_(false);
  }
  const fields = data.fields || {};

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = ss.getSheetByName(SHEET_NAME) || ss.insertSheet(SHEET_NAME, 0);

    // Header row: Submitted At, then one column per form field. New fields
    // get a new column at the right, so the form can change safely.
    let headers = sheet.getLastColumn() > 0
      ? sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0].map(String)
      : [];
    if (headers.length === 0 || headers[0] !== 'Submitted At') {
      if (headers.length === 0) headers = ['Submitted At'];
      else { sheet.insertColumnBefore(1); headers.unshift('Submitted At'); }
    }
    Object.keys(fields).forEach(function (key) {
      if (headers.indexOf(key) === -1) headers.push(key);
    });
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]).setFontWeight('bold');
    sheet.setFrozenRows(1);

    const row = headers.map(function (h) {
      if (h === 'Submitted At') {
        return Utilities.formatDate(new Date(), TIME_ZONE, 'yyyy-MM-dd HH:mm:ss');
      }
      return safe_(fields[h]);
    });
    sheet.appendRow(row);
  } finally {
    lock.releaseLock();
  }

  if (NOTIFY_EMAILS.length > 0) {
    try {
      MailApp.sendEmail({
        to: NOTIFY_EMAILS.join(','),
        subject: 'New Adventure Therapy application: ' + safe_(fields['Full Name']),
        body: 'A new application came in from ' + safe_(fields['Full Name']) +
          ' (program: ' + (safe_(fields['Program']) || 'not given') + ').\n\n' +
          'See it in the sheet: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      });
    } catch (err) {
      // The row is saved even if the alert fails.
    }
  }

  return reply_(true);
}

// Visiting the URL in a browser shows this, which is a handy "is it live?" check.
function doGet() {
  return ContentService.createTextOutput('Adventure Therapy applications endpoint is running.');
}

// Stops answers like "=HYPERLINK(...)" from running as spreadsheet formulas.
function safe_(value) {
  if (value === undefined || value === null) return '';
  const s = String(value);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function reply_(ok) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
