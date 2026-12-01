import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 16,
  title: "This or that?",
  concept: "naming-things",
  teaser: "एतत् is for the thing in your hand. Which word do you use for the thing across the room?",
  rhythm: "recognize",
  minutes: 5,
  prerequisites: [15],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Neuter pronouns एतत् (this) and तत् (that); तत् is already familiar from the sandhi lessons"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Near and far",
      body: [
        "{एतत्|etat} points at something **near**: “this”.",
        "{तत्|tat} points at something **farther away**: “that”. You joined it to other words last week.",
        "To ask about something over there: {तत् किम्|tat kim}?",
      ].join("\n"),
    },
    {
      kind: "demo", id: "near-far", title: "Here and over there", widget: "word-by-word",
      prompt: "Tap each word to see what it means.", requiredInteractions: 6,
      sentences: [
        { words: [{ text: "{एतत्|etat}", gloss: "this" }, { text: "{पुस्तकम्|pustakam}", gloss: "book" }], english: "This is a book." },
        { words: [{ text: "{तत्|tat}", gloss: "that" }, { text: "{फलम्|phalam}", gloss: "fruit" }], english: "That is a fruit." },
        { words: [{ text: "{तत्|tat}", gloss: "that" }, { text: "{किम्|kim}", gloss: "what" }], english: "What is that?" },
      ],
    },
    {
      kind: "exercise", id: "q-far", type: "choice", guided: true,
      prompt: "A lotus is far off in a pond. How do you say “That is a lotus”?",
      hint: "Far away needs the word for “that”.",
      options: [
        { text: "{तत् कमलम्|tat kamalam}", correct: true, why: "Yes: that + lotus." },
        { text: "{एतत् कमलम्|etat kamalam}", correct: false, why: "That is for a lotus close to you: “this”." },
        { text: "{तत् किम्|tat kim}", correct: false, why: "That asks “What is that?”" },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match the Sanskrit with the English.",
      pairs: [
        ["{एतत् किम्|etat kim}", "What is this?"],
        ["{तत् किम्|tat kim}", "What is that?"],
        ["{एतत् पुष्पम्|etat puṣpam}", "This is a flower."],
        ["{तत् पात्रम्|tat pātram}", "That is a vessel."],
      ],
    },
    {
      kind: "exercise", id: "q-reply", type: "tiles", reviewItem: true,
      prompt: "Someone asks {तत् किम्|tat kim}? Answer “That is a leaf.”",
      tiles: ["{तत्|tat}", "{पत्रम्|patram}", "{एतत्|etat}", "{पात्रम्|pātram}"],
      answer: ["{तत्|tat}", "{पत्रम्|patram}"],
      why: "that + leaf. Watch the short a in patram.",
    },
    {
      kind: "exercise", id: "q-near", type: "choice",
      prompt: "You are holding a mango. Which sentence fits?",
      options: [
        { text: "{एतत् फलम्|etat phalam}", correct: true, why: "Yes: it is in your hand, so “this”." },
        { text: "{तत् फलम्|tat phalam}", correct: false, why: "{तत्|tat} is for something farther away." },
        { text: "{एतत् पुस्तकम्|etat pustakam}", correct: false, why: "That says it is a book." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "Near: **{एतत्|etat}** (this). Far: **{तत्|tat}** (that).",
      example: { dev: "तत् किम्? तत् कमलम्।", iast: "tat kim? tat kamalam." },
    },
  ],
};
