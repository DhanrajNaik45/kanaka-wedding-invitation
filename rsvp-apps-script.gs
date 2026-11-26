/**
 * RSVP → Google Sheet
 * Paste this into your Google Sheet: Extensions → Apps Script.
 * Then Deploy → New deployment → Web app
 *   Execute as: Me    |    Who has access: Anyone
 * Copy the Web app URL into config.js → rsvpSheetUrl.
 */
function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["Time", "Name", "Attending", "Guests", "Wishes"]);
    sheet.getRange(1, 1, 1, 5).setFontWeight("bold");
  }
  const p = e.parameter;
  sheet.appendRow([
    new Date(),
    p.name || "",
    p.attending || "",
    p.guests || "",
    p.message || ""
  ]);
  return ContentService.createTextOutput("ok");
}
