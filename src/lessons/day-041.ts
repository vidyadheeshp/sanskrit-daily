import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 41,
  title: "Mother tongue, motherland",
  concept: "family",
  teaser: "मातृभाषा, मातृभूमिः: you may know these words already. Can you find the mother inside each?",
  rhythm: "culture",
  minutes: 6,
  prerequisites: [27, 37],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "मातृ- and पितृ- as the first part of compounds (मातृभाषा, मातृभूमिः, पितृभूमिः), used in Indian languages today. The stem of माता is मातृ; a reviewer should check the forms and glosses",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "The mother hides in the word",
      body: [
        "In Lesson 27 you saw body words hiding inside everyday words. Family words do the same.",
        "When {माता|mātā} joins another word, it becomes **{मातृ|mātṛ}**, and {पिता|pitā} becomes **{पितृ|pitṛ}**. The first part drops its ending, as {नेत्र|netra} did.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "compounds", title: "Take them apart", widget: "reveal-cards",
      prompt: "Tap each word to see the two words it is built from.", requiredInteractions: 3,
      cards: [
        { word: "🗣️ {मातृभाषा|mātṛbhāṣā}", parts: [{ text: "{मातृ|mātṛ}", meaning: "mother" }, { text: "{भाषा|bhāṣā}", meaning: "language" }], meaning: "mother tongue", use: "The language you first learn at home." },
        { word: "🌏 {मातृभूमिः|mātṛbhūmiḥ}", parts: [{ text: "{मातृ|mātṛ}", meaning: "mother" }, { text: "{भूमिः|bhūmiḥ}", meaning: "land" }], meaning: "motherland", use: "The land you love as a mother." },
        { word: "🏡 {पितृभूमिः|pitṛbhūmiḥ}", parts: [{ text: "{पितृ|pitṛ}", meaning: "father" }, { text: "{भूमिः|bhūmiḥ}", meaning: "land" }], meaning: "fatherland", use: "Said together with {मातृभूमिः|mātṛbhūmiḥ} in some languages." },
      ],
    },
    {
      kind: "exercise", id: "q-hidden", type: "choice", guided: true,
      prompt: "Which family word is hidden in {मातृभाषा|mātṛbhāṣā}?",
      hint: "Look at the first part of the word.",
      options: [
        { text: "{माता|mātā}, the mother", correct: true, why: "Yes: mātṛ comes from mātā." },
        { text: "{पिता|pitā}, the father", correct: false, why: "That would start with pitṛ." },
        { text: "{भ्राता|bhrātā}, the brother", correct: false, why: "That would start with bhrātṛ." },
      ],
    },
    {
      kind: "exercise", id: "q-meaning", type: "choice", reviewItem: true,
      prompt: "What does {मातृभाषा|mātṛbhāṣā} mean?",
      options: [
        { text: "mother tongue", correct: true, why: "Yes: mother + language." },
        { text: "mother’s book", correct: false, why: "{भाषा|bhāṣā} is language, not book." },
        { text: "motherland", correct: false, why: "That is {मातृभूमिः|mātṛbhūmiḥ}." },
      ],
    },
    {
      kind: "exercise", id: "q-build", type: "tiles", reviewItem: true,
      prompt: "Build “motherland” from its two parts.",
      tiles: ["{मातृ|mātṛ}", "{भूमिः|bhūmiḥ}", "{भाषा|bhāṣā}", "{पितृ|pitṛ}"],
      answer: ["{मातृ|mātṛ}", "{भूमिः|bhūmiḥ}"],
      why: "mother + land.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its meaning.",
      pairs: [
        ["{मातृभाषा|mātṛbhāṣā}", "mother tongue"],
        ["{मातृभूमिः|mātṛbhūmiḥ}", "motherland"],
        ["{पितृभूमिः|pitṛbhūmiḥ}", "fatherland"],
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{माता|mātā} → {मातृ|mātṛ}, {पिता|pitā} → {पितृ|pitṛ} inside a longer word: {मातृभाषा|mātṛbhāṣā} mother tongue · {मातृभूमिः|mātṛbhūmiḥ} motherland · {पितृभूमिः|pitṛbhūmiḥ} fatherland.",
      example: { dev: "मातृ + भाषा = मातृभाषा", iast: "mātṛ + bhāṣā = mātṛbhāṣā" },
    },
  ],
};
