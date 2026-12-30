import type { Week } from "../lib/schema";

/**
 * Week 6 check — lessons 36–42: the family, “who is this?” for a man, a woman and a thing,
 * he / she / we, and mother and father inside longer words.
 * Only words taught in those lessons appear here (a test enforces it).
 */
export const week: Week = {
  number: 6,
  title: "Week 6 check",
  reviewed: false,
  credits: ["Draft written with Claude; awaiting review"],
  next: "Next week: more everyday Sanskrit, new puzzles, and new places to visit with Sītā and Rāma.",
  questions: [
    {
      kind: "exercise", id: "q-woman", type: "choice", prompt: "👩 You point at a woman. Which question do you ask?",
      options: [
        { text: "{एषा का|eṣā kā}?", correct: true, why: "Yes: who is this (a woman)?" },
        { text: "{एषः कः|eṣaḥ kaḥ}?", correct: false, why: "That is for a man or boy." },
        { text: "{एतत् किम्|etat kim}?", correct: false, why: "That is for things." },
      ],
    },
    {
      kind: "exercise", id: "q-family", type: "match", prompt: "Match each picture with its word.",
      pairs: [["👨", "{पिता|pitā}"], ["👩", "{माता|mātā}"], ["👨‍🦱", "{भ्राता|bhrātā}"], ["👧", "{भगिनी|bhaginī}"]],
    },
    {
      kind: "exercise", id: "q-son", type: "tiles", prompt: "Say “This is my son.”",
      tiles: ["{एषः|eṣaḥ}", "{मम|mama}", "{पुत्रः|putraḥ}", "{पिता|pitā}", "{किम्|kim}"],
      answer: ["{एषः|eṣaḥ}", "{मम|mama}", "{पुत्रः|putraḥ}"],
      why: "this + my + son.",
    },
    {
      kind: "exercise", id: "q-sister", type: "choice", prompt: "Someone asks {एषा का|eṣā kā}? You point at your sister. What do you answer?",
      options: [
        { text: "{एषा मम भगिनी|eṣā mama bhaginī}", correct: true, why: "Yes: this is my sister." },
        { text: "{एषः मम भगिनी|eṣaḥ mama bhaginī}", correct: false, why: "{एषः|eṣaḥ} is for a man." },
        { text: "{एषा मम भ्राता|eṣā mama bhrātā}", correct: false, why: "That says “brother”." },
      ],
    },
    {
      kind: "exercise", id: "q-she", type: "choice", prompt: "👩 How do you say “She reads”?",
      options: [
        { text: "{सा पठति|sā paṭhati}", correct: true, why: "Yes: she + reads." },
        { text: "{सः पठति|saḥ paṭhati}", correct: false, why: "That says “he reads”." },
        { text: "{अहं पठामि|ahaṃ paṭhāmi}", correct: false, why: "That says “I read”." },
      ],
    },
    {
      kind: "exercise", id: "q-we", type: "choice", prompt: "🚶 Rāma and Sītā say “We go.” Which sentence?",
      options: [
        { text: "{वयं गच्छामः|vayaṃ gacchāmaḥ}", correct: true, why: "Yes: we + go (-मः)." },
        { text: "{वयं गच्छामि|vayaṃ gacchāmi}", correct: false, why: "-मि is only for “I”." },
        { text: "{सा गच्छति|sā gacchati}", correct: false, why: "That says “she goes”." },
      ],
    },
    {
      kind: "exercise", id: "q-pronouns", type: "match", prompt: "Match each word with its meaning.",
      pairs: [["{सः|saḥ}", "he"], ["{सा|sā}", "she"], ["{वयम्|vayam}", "we"], ["{अहम्|aham}", "I"]],
    },
    {
      kind: "exercise", id: "q-hidden", type: "choice", prompt: "Which family word is hidden in {मातृभाषा|mātṛbhāṣā}, “mother tongue”?",
      options: [
        { text: "{माता|mātā}, the mother", correct: true, why: "Yes: mātṛ comes from mātā." },
        { text: "{पिता|pitā}, the father", correct: false, why: "That would start with pitṛ." },
        { text: "{भगिनी|bhaginī}, the sister", correct: false, why: "That is not in this word." },
      ],
    },
    {
      kind: "exercise", id: "q-eat", type: "tiles", prompt: "Say “We eat fruit.”",
      tiles: ["{वयं|vayaṃ}", "{फलं|phalaṃ}", "{खादामः|khādāmaḥ}", "{खादामि|khādāmi}", "{खादति|khādati}"],
      answer: ["{वयं|vayaṃ}", "{फलं|phalaṃ}", "{खादामः|khādāmaḥ}"],
      why: "we + fruit + eat.",
    },
  ],
};
