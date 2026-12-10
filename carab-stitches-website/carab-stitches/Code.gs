/**
 * CARAB STITCHES — Google Apps Script order receiver
 * 1. Create a Google Sheet for website orders.
 * 2. Extensions > Apps Script, paste this file.
 * 3. Deploy > New deployment > Web app.
 * 4. Execute as: Me. Access: Anyone.
 * 5. Copy the /exec URL into assets/config.js (APPS_SCRIPT_URL).
 */
const SHEET_NAME = "Website Orders";
function doPost(e) {
  try {
    const raw = e && e.parameter && e.parameter.payload;
    if (!raw) throw new Error("Missing payload");
    const data = JSON.parse(raw);
    const sheet = getSheet_();
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(["Timestamp","Request Type","Full Name","Phone","Email","Interest","Address","Details / Notes","Order Items","Estimated Total","Source"]);
      sheet.setFrozenRows(1);
    }
    const items = Array.isArray(data.orderItems)
      ? data.orderItems.map(x => `${x.name} x ${x.quantity} (${x.id})`).join("; ")
      : "";
    sheet.appendRow([
      new Date(), data.formType || "ENQUIRY", data.fullName || "", data.phone || "",
      data.email || "", data.interest || "", data.address || "",
      data.details || data.notes || "", items, data.orderTotal || "", data.source || "Website"
    ]);
    return ContentService.createTextOutput(JSON.stringify({ok:true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ok:false,error:String(err)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
function doGet() {
  return ContentService.createTextOutput("Carab Stitches order endpoint is running.");
}
function getSheet_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) sheet = ss.insertSheet(SHEET_NAME);
  return sheet;
}