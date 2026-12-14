/**
 * Emails you today's ready-to-paste WhatsApp channel posts (morning lesson and puzzle, evening answer),
 * with flashcards attached, at about 6:30 AM IST.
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

/** Downloads the lesson's flashcards. A problem here never stops the text from being sent. */
function fetchCards(post) {
  try {
    var files = (post.cards || []).map(function (url, i) {
      var response = UrlFetchApp.fetch(url + "?t=" + Date.now(), { muteHttpExceptions: true });
      if (response.getResponseCode() !== 200) throw new Error("Card " + (i + 1) + " could not be read (HTTP " + response.getResponseCode() + ").");
      return response.getBlob().setName("dine-dine-lesson-" + post.number + "-card-" + (i + 1) + ".png");
    });
    return { files: files, problem: files.length ? "" : "The site has no cards for this lesson." };
  } catch (error) {
    return { files: [], problem: String(error.message || error) };
  }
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

    var cards = fetchCards(post);
    var cardNote = cards.files.length
      ? "FLASHCARDS: " + cards.files.length + " attached (1 hook, 2 quiz, 3 answer). Post 1 and 2 in the morning, 3 in the evening."
      : "FLASHCARDS: none attached today. " + cards.problem;
    var reviewNote = post.reviewed === false ? "CHECK FIRST: this lesson is not yet marked as reviewed. Read the cards before posting." : "";

    MailApp.sendEmail({
      to: to,
      subject: "Dine Dine: post lesson " + post.number + " today",
      attachments: cards.files,
      body: [
        cardNote,
        reviewNote,
        "",
        "1. MORNING: post now (copy everything between the lines)",
        "----------",
        post.question ? post.whatsapp + "\n\n" + post.question : post.whatsapp,
        "----------",
        "",
        "2. EVENING: post the answer (keep this mail)",
        "----------",
        post.answer || "No puzzle for this lesson.",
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
