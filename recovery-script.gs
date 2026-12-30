// Paste into script.google.com while signed in as the Owner.
// Deploy > New deployment > Web app. Execute as: Me. Access: Anyone.
const OWNER_EMAIL = "owner@example.com";
const CLIENT_ID = "your-client-id.apps.googleusercontent.com";

function doPost(e) {
  const reply = (ok) =>
    ContentService.createTextOutput(JSON.stringify({ ok })).setMimeType(
      ContentService.MimeType.JSON,
    );
  try {
    const { idToken, code } = JSON.parse(e.postData.contents);
    if (!/^[A-Z2-9]{4}(-[A-Z2-9]{4}){4}$/.test(code)) return reply(false);
    const info = JSON.parse(
      UrlFetchApp.fetch(
        "https://oauth2.googleapis.com/tokeninfo?id_token=" +
          encodeURIComponent(idToken),
      ).getContentText(),
    );
    if (
      info.aud !== CLIENT_ID ||
      info.email !== OWNER_EMAIL ||
      String(info.email_verified) !== "true"
    )
      return reply(false);
    const text =
      "Truff Snacks Owner recovery code: " + code + "\nCreated: " + new Date();
    DriveApp.createFile("Truff-Snacks-recovery-code.txt", text);
    MailApp.sendEmail(OWNER_EMAIL, "Truff Snacks recovery code", text);
    return reply(true);
  } catch (err) {
    return reply(false);
  }
}
