import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 17,
  title: "Where? Here and there",
  concept: "asking-where",
  teaser: "कुत्र, अत्र, तत्र: three small words that sound alike. Can you work out which one asks a question?",
  rhythm: "new",
  minutes: 5,
  prerequisites: [15],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["The indeclinables कुत्र, अत्र, तत्र. Words are written apart for beginners; a reviewer should confirm this choice"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Three words, one family",
      body: [
        "{कुत्र|kutra} means **where?**",
        "{अत्र|atra} means **here**.",
        "{तत्र|tatra} means **there**. All three end in **-tra**, which is about place.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "sentences", title: "Find the book", widget: "word-by-word",
      prompt: "Tap each word to see what it means.", requiredInteractions: 6,
      sentences: [
        { words: [{ text: "{पुस्तकं|pustakaṃ}", gloss: "book" }, { text: "{कुत्र|kutra}", gloss: "where" }], english: "Where is the book?" },
        { words: [{ text: "{पुस्तकम्|pustakam}", gloss: "book" }, { text: "{अत्र|atra}", gloss: "here" }], english: "The book is here." },
        { words: [{ text: "{फलं|phalaṃ}", gloss: "fruit" }, { text: "{तत्र|tatra}", gloss: "there" }], english: "The fruit is there." },
      ],
    },
    {
      kind: "explain", id: "note", title: "A note on spelling",
      body: "In fluent Sanskrit, neighbouring words often join, as you saw with {तत्|tat}. Here we keep them apart so each word is easy to see. That is why you see **-म्** before {अत्र|atra} and **-ं** before a consonant.",
    },
    {
      kind: "exercise", id: "q-where", type: "choice", guided: true,
      prompt: "Which word asks a question?",
      hint: "It begins like kim, “what”: with a k.",
      options: [
        { text: "{कुत्र|kutra}", correct: true, why: "Yes: where?" },
        { text: "{अत्र|atra}", correct: false, why: "That means “here”." },
        { text: "{तत्र|tatra}", correct: false, why: "That means “there”." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each word with its meaning.",
      pairs: [["{कुत्र|kutra}", "where?"], ["{अत्र|atra}", "here"], ["{तत्र|tatra}", "there"]],
    },
    {
      kind: "exercise", id: "q-ask", type: "tiles", reviewItem: true,
      prompt: "Ask “Where is the fruit?”",
      tiles: ["{फलं|phalaṃ}", "{कुत्र|kutra}", "{किम्|kim}", "{अत्र|atra}"],
      answer: ["{फलं|phalaṃ}", "{कुत्र|kutra}"],
      why: "fruit + where.",
    },
    {
      kind: "exercise", id: "q-answer", type: "choice",
      prompt: "Someone asks {कमलं कुत्र|kamalaṃ kutra}? The lotus is far across the pond.",
      options: [
        { text: "{कमलं तत्र|kamalaṃ tatra}", correct: true, why: "Yes: the lotus is there." },
        { text: "{कमलम् अत्र|kamalam atra}", correct: false, why: "That says it is here, close by." },
        { text: "{कमलं कुत्र|kamalaṃ kutra}", correct: false, why: "That repeats the question." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "**{कुत्र|kutra}** where? · **{अत्र|atra}** here · **{तत्र|tatra}** there.",
      example: { dev: "पुस्तकं कुत्र? पुस्तकम् अत्र।", iast: "pustakaṃ kutra? pustakam atra." },
    },
  ],
};
