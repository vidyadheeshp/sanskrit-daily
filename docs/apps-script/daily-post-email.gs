/**
 * Emails you today's ready-to-paste WhatsApp channel post at about 6:30 AM IST.
 *
 * Runs in Google Apps Script (script.google.com) under your own Google account, and sends the mail to that
 * same account, so no address, password or secret is stored in this repository.
 * Set-up steps: docs/DAILY-ROUTINE.md. Run `setUp` once; run `sendTodaysPost` any time to test.
 */
var POSTS_URL = "https://vidyadheeshp.github.io/sanskrit-daily/daily-posts.json";
var TIME_ZONE = "Asia/Kolkata";

/** Run once. Creates the daily timer (replacing any earlier one) and sends a test mail now. */
function setUp() {
  ScriptApp.getProjectTriggers().forEach(function (trigger) {
    if (trigger.getHandlerFunction() === "sendTodaysPost") ScriptApp.deleteTrigger(trigger);
  });
  ScriptApp.newTrigger("sendTodaysPost").timeBased().everyDays(1).atHour(6).nearMinute(30).inTimezone(TIME_ZONE).create();
  sendTodaysPost();
}

function sendTodaysPost() {
  var to = Session.getEffectiveUser().getEmail();
  try {
    // The query string stops a cached copy being returned.
    var response = UrlFetchApp.fetch(POSTS_URL + "?t=" + Date.now(), { muteHttpExceptions: true });
    if (response.getResponseCode() !== 200) throw new Error("Could not read the posts file (HTTP " + response.getResponseCode() + ").");
    var data = JSON.parse(response.getContentText());

    var today = Utilities.formatDate(new Date(), TIME_ZONE, "yyyy-MM-dd");
    var day = Math.round((Date.parse(today) - Date.parse(data.launchDate)) / 86400000) + 1;
    var post = data.posts.filter(function (p) {
      return p.number === day;
    })[0];
    if (!post) throw new Error("There is no published lesson for day " + day + ". Check that the lesson is written, pushed and deployed.");

    MailApp.sendEmail({
      to: to,
      subject: "Dine Dine: post lesson " + post.number + " today",
      body: [
        "WHATSAPP CHANNEL (copy everything between the lines)",
        "----------",
        post.whatsapp,
        "----------",
        "",
        "LINKEDIN (optional)",
        "----------",
        post.linkedin,
        "----------",
        "",
        "Lesson " + post.number + ": " + post.title,
        post.url,
      ].join("\n"),
    });
  } catch (error) {
    // Always send something, so a missing mail never goes unnoticed.
    MailApp.sendEmail(to, "Dine Dine: today's post could not be prepared", String(error.message || error));
  }
}
