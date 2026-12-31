import type { Week } from "../lib/schema";

/**
 * Week 7 check — lessons 43–49: places in town, wanting, colours, here and there, and the -आलय words.
 * Only words taught in those lessons appear here (a test enforces it).
 */
export const week: Week = {
  number: 7,
  title: "Week 7 check",
  reviewed: false,
  credits: ["Draft written with Claude; awaiting review"],
  next: "Next week: more everyday Sanskrit, new puzzles, and a new adventure with Sītā and Rāma.",
  questions: [
    {
      kind: "exercise", id: "q-want", type: "choice", prompt: "🥭 You are at the shop. How do you say “I want fruit”?",
      options: [
        { text: "{अहं फलम् इच्छामि|ahaṃ phalam icchāmi}", correct: true, why: "Yes: I + fruit + want." },
        { text: "{अहं फलम् इच्छति|ahaṃ phalam icchati}", correct: false, why: "-ति is for he or she." },
        { text: "{वयं फलम् इच्छामि|vayaṃ phalam icchāmi}", correct: false, why: "“We” goes with -मः." },
      ],
    },
    {
      kind: "exercise", id: "q-places", type: "match", prompt: "Match each picture with its word.",
      pairs: [["🌳", "{उद्यानम्|udyānam}"], ["🏪", "{आपणः|āpaṇaḥ}"], ["🌊", "{नदी|nadī}"], ["📚", "{पुस्तकालयः|pustakālayaḥ}"]],
    },
    {
      kind: "exercise", id: "q-garden", type: "tiles", prompt: "Say “We go to the garden.”",
      tiles: ["{वयम्|vayam}", "{उद्यानं|udyānaṃ}", "{गच्छामः|gacchāmaḥ}", "{गच्छामि|gacchāmi}", "{तत्र|tatra}"],
      answer: ["{वयम्|vayam}", "{उद्यानं|udyānaṃ}", "{गच्छामः|gacchāmaḥ}"],
      why: "we + garden (with -ṃ) + go.",
    },
    {
      kind: "exercise", id: "q-colour", type: "choice", prompt: "What does {हरितं पत्रम्|haritaṃ patram} mean?",
      options: [
        { text: "a green leaf", correct: true, why: "Yes: green + leaf." },
        { text: "a red leaf", correct: false, why: "{रक्तम्|raktam} is red." },
        { text: "a green fruit", correct: false, why: "{फलम्|phalam} is fruit." },
      ],
    },
    {
      kind: "exercise", id: "q-colours", type: "match", prompt: "Match each colour with its word.",
      pairs: [["🔴", "{रक्तम्|raktam}"], ["🟡", "{पीतम्|pītam}"], ["🟢", "{हरितम्|haritam}"], ["⚪", "{श्वेतम्|śvetam}"]],
    },
    {
      kind: "exercise", id: "q-there", type: "choice", prompt: "🏪 Someone asks {आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}? You point far away. What do you answer?",
      options: [
        { text: "{आपणः तत्र अस्ति|āpaṇaḥ tatra asti}", correct: true, why: "Yes: the shop is there." },
        { text: "{आपणः अत्र अस्ति|āpaṇaḥ atra asti}", correct: false, why: "{अत्र|atra} is “here”." },
        { text: "{आपणः किम् अस्ति|āpaṇaḥ kim asti}", correct: false, why: "{किम्|kim} asks “what”." },
      ],
    },
    {
      kind: "exercise", id: "q-river", type: "tiles", prompt: "Ask “Where is the river?”",
      tiles: ["{नदी|nadī}", "{कुत्र|kutra}", "{अस्ति|asti}", "{तत्र|tatra}", "{गच्छामि|gacchāmi}"],
      answer: ["{नदी|nadī}", "{कुत्र|kutra}", "{अस्ति|asti}"],
      why: "river + where + is.",
    },
    {
      kind: "exercise", id: "q-snow", type: "choice", prompt: "Which word means “the home of snow”?",
      options: [
        { text: "{हिमालयः|himālayaḥ}", correct: true, why: "Yes: snow + home." },
        { text: "{विद्यालयः|vidyālayaḥ}", correct: false, why: "That is the school." },
        { text: "{पुस्तकालयः|pustakālayaḥ}", correct: false, why: "That is the library." },
      ],
    },
    {
      kind: "exercise", id: "q-words", type: "match", prompt: "Match each word with its meaning.",
      pairs: [["{विक्रेता|vikretā}", "shopkeeper"], ["{इच्छामि|icchāmi}", "I want"], ["{अत्र|atra}", "here"], ["{तत्र|tatra}", "there"]],
    },
  ],
};
