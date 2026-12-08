import type { Week } from "../lib/schema";

/**
 * Week 3 check — lessons 15–21: naming things, asking where, and numbers.
 * Only words taught in those lessons appear here (a test enforces it).
 */
export const week: Week = {
  number: 3,
  title: "Week 3 check",
  reviewed: false,
  credits: ["Draft written with Claude; awaiting review"],
  next: "Next week: words for your body, with pictures, and more questions to play with.",
  questions: [
    {
      kind: "exercise", id: "q-ask", type: "choice", prompt: "How do you ask “What is this?”",
      options: [
        { text: "{एतत् किम्|etat kim}", correct: true, why: "Yes: this + what." },
        { text: "{तत् किम्|tat kim}", correct: false, why: "That asks “What is that?”" },
        { text: "{पुस्तकं कुत्र|pustakaṃ kutra}", correct: false, why: "That asks where the book is." },
      ],
    },
    {
      kind: "exercise", id: "q-things", type: "match", prompt: "Match each word with its meaning.",
      pairs: [["{पुस्तकम्|pustakam}", "book"], ["{पुष्पम्|puṣpam}", "flower"], ["{पात्रम्|pātram}", "vessel"], ["{पत्रम्|patram}", "leaf"], ["{कमलम्|kamalam}", "lotus"]],
    },
    {
      kind: "exercise", id: "q-that", type: "tiles", prompt: "Say “That is a fruit.”",
      tiles: ["{तत्|tat}", "{फलम्|phalam}", "{एतत्|etat}", "{किम्|kim}"],
      answer: ["{तत्|tat}", "{फलम्|phalam}"],
      why: "that + fruit.",
    },
    {
      kind: "exercise", id: "q-everywhere", type: "choice", prompt: "Which word means “everywhere”?",
      options: [
        { text: "{सर्वत्र|sarvatra}", correct: true, why: "Yes: sarva (all) + tra." },
        { text: "{अन्यत्र|anyatra}", correct: false, why: "That means “elsewhere”." },
        { text: "{अत्र|atra}", correct: false, why: "That means “here”." },
      ],
    },
    {
      kind: "exercise", id: "q-going", type: "tiles", prompt: "Ask a woman “Where are you going?”",
      tiles: ["{भवती|bhavatī}", "{कुत्र|kutra}", "{गच्छति|gacchati}", "{गच्छामि|gacchāmi}", "{भवान्|bhavān}"],
      answer: ["{भवती|bhavatī}", "{कुत्र|kutra}", "{गच्छति|gacchati}"],
      why: "{भवती|bhavatī} for a woman, with the -ti verb.",
    },
    {
      kind: "exercise", id: "q-digits", type: "match", prompt: "Match each digit with its word.",
      pairs: [["१", "{एकम्|ekam}"], ["३", "{त्रीणि|trīṇi}"], ["५", "{पञ्च|pañca}"], ["७", "{सप्त|sapta}"], ["९", "{नव|nava}"]],
    },
    {
      kind: "exercise", id: "q-sum", type: "choice", prompt: "{पञ्च|pañca} + {पञ्च|pañca} = ?",
      options: [
        { text: "{दश|daśa}", correct: true, why: "Yes: 5 + 5 = 10." },
        { text: "{अष्ट|aṣṭa}", correct: false, why: "That is 8." },
        { text: "{नव|nava}", correct: false, why: "That is 9." },
      ],
    },
    {
      kind: "exercise", id: "q-count", type: "tiles", prompt: "Count from six to eight, in order.",
      tiles: ["{षट्|ṣaṭ}", "{सप्त|sapta}", "{अष्ट|aṣṭa}", "{चत्वारि|catvāri}"],
      answer: ["{षट्|ṣaṭ}", "{सप्त|sapta}", "{अष्ट|aṣṭa}"],
      why: "ṣaṭ, sapta, aṣṭa.",
    },
    {
      kind: "exercise", id: "q-thousand", type: "choice", prompt: "Which word means a thousand?",
      options: [
        { text: "{सहस्रम्|sahasram}", correct: true, why: "Yes: 1,000." },
        { text: "{शतम्|śatam}", correct: false, why: "That is 100." },
        { text: "{लक्षम्|lakṣam}", correct: false, why: "That is a lakh." },
      ],
    },
    {
      kind: "exercise", id: "q-smoke", type: "tiles", prompt: "Build “Where there is smoke, there is fire.”",
      tiles: ["{यत्र|yatra}", "{धूमः|dhūmaḥ}", "{तत्र|tatra}", "{अग्निः|agniḥ}", "{कुत्र|kutra}"],
      answer: ["{यत्र|yatra}", "{धूमः|dhūmaḥ}", "{तत्र|tatra}", "{अग्निः|agniḥ}"],
      why: "yatra opens the first half and tatra answers it. kutra would ask a question.",
    },
  ],
};
