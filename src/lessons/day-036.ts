import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 36,
  title: "Who is he? एषः कः?",
  concept: "family",
  teaser: "👨 👨‍🦱 👦 You know how to ask about things. What do you ask when you point at a person?",
  rhythm: "new",
  minutes: 6,
  prerequisites: [15, 29],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "एषः (this, masculine), कः (who, masculine), पिता, भ्राता, पुत्रः. Words are written apart; in running text एषः and कः lose their visarga before most consonants (एष मम पिता). A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Last week: Sītā and Rāma. This week: their family",
      body: [
        "For things you asked {एतत् किम्|etat kim}? (What is this?). For a **man or boy**, the question changes: **{एषः कः|eṣaḥ kaḥ}?**, “Who is this?”",
        "Answer with {एषः|eṣaḥ} and the person: {एषः मम पिता|eṣaḥ mama pitā}, “this is my father”.",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "In real writing, {एषः|eṣaḥ} and {कः|kaḥ} lose their final visarga before most consonants: {एष मम पिता|eṣa mama pitā}. Here the words are shown apart, as in earlier weeks.",
      },
    },
    {
      kind: "demo", id: "men", title: "Four people", widget: "reveal-cards",
      prompt: "Tap each person to see the sentence.", requiredInteractions: 4,
      cards: [
        { word: "👨 {पिता|pitā}", parts: [{ text: "{एषः|eṣaḥ}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{पिता|pitā}", meaning: "father" }], meaning: "This is my father.", use: "Said while pointing at a photo." },
        { word: "👨‍🦱 {भ्राता|bhrātā}", parts: [{ text: "{एषः|eṣaḥ}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{भ्राता|bhrātā}", meaning: "brother" }], meaning: "This is my brother.", use: "A man: so {एषः|eṣaḥ}." },
        { word: "👦 {पुत्रः|putraḥ}", parts: [{ text: "{एषः|eṣaḥ}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{पुत्रः|putraḥ}", meaning: "son" }], meaning: "This is my son.", use: "A boy: so {एषः|eṣaḥ}." },
        { word: "🧑‍🏫 {शिक्षकः|śikṣakaḥ}", parts: [{ text: "{एषः|eṣaḥ}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{शिक्षकः|śikṣakaḥ}", meaning: "teacher" }], meaning: "This is my teacher.", use: "You met this word last week." },
      ],
    },
    {
      kind: "demo", id: "photo", title: "Look at the photos", widget: "chat",
      prompt: "You are Sītā. Rāma points at photos and asks.", requiredInteractions: 2,
      turns: [
        {
          from: "Rāma", says: "{एषः कः|eṣaḥ kaḥ}? (a photo of your father)", english: "Who is this?",
          replies: [
            { text: "{एषः मम पिता|eṣaḥ mama pitā}", correct: true, why: "This is my father." },
            { text: "{एतत् मम पिता|etat mama pitā}", correct: false, why: "{एतत्|etat} is for things, not people." },
            { text: "{एषः किम्|eṣaḥ kim}", correct: false, why: "{किम्|kim} asks about things. For a man, ask {कः|kaḥ}." },
          ],
        },
        {
          from: "Rāma", says: "{एषः कः|eṣaḥ kaḥ}? (a photo of your brother)", english: "Who is this?",
          replies: [
            { text: "{एषः मम भ्राता|eṣaḥ mama bhrātā}", correct: true, why: "This is my brother." },
            { text: "{एषः मम पुत्रः|eṣaḥ mama putraḥ}", correct: false, why: "That says “my son”." },
            { text: "{मम नाम भ्राता|mama nāma bhrātā}", correct: false, why: "That says “my name is brother”." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-ask", type: "choice", guided: true,
      prompt: "👨 You point at a man. Which question do you ask?",
      hint: "For a man or boy, the word for “this” is एषः.",
      options: [
        { text: "{एषः कः|eṣaḥ kaḥ}?", correct: true, why: "Yes: who is this (a man)?" },
        { text: "{एतत् किम्|etat kim}?", correct: false, why: "That is for things: “What is this?”" },
        { text: "{एषः किम्|eṣaḥ kim}?", correct: false, why: "A man is a “who”, not a “what”." },
      ],
    },
    {
      kind: "exercise", id: "q-answer", type: "choice", reviewItem: true,
      prompt: "👨‍🦱 Someone asks {एषः कः|eṣaḥ kaḥ}? You point at your brother. What do you answer?",
      options: [
        { text: "{एषः मम भ्राता|eṣaḥ mama bhrātā}", correct: true, why: "Yes: this is my brother." },
        { text: "{एषः मम पिता|eṣaḥ mama pitā}", correct: false, why: "That says father." },
        { text: "{एतत् मम भ्राता|etat mama bhrātā}", correct: false, why: "{एतत्|etat} is for things, not people." },
      ],
    },
    {
      kind: "exercise", id: "q-son", type: "tiles", reviewItem: true,
      prompt: "Say “This is my son.”",
      tiles: ["{एषः|eṣaḥ}", "{मम|mama}", "{पुत्रः|putraḥ}", "{पिता|pitā}", "{किम्|kim}"],
      answer: ["{एषः|eṣaḥ}", "{मम|mama}", "{पुत्रः|putraḥ}"],
      why: "this + my + son.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["👨", "{पिता|pitā}"], ["👨‍🦱", "{भ्राता|bhrātā}"], ["👦", "{पुत्रः|putraḥ}"], ["🧑‍🏫", "{शिक्षकः|śikṣakaḥ}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "A man or boy: **{एषः कः|eṣaḥ kaḥ}?** Who is this? {एषः मम पिता|eṣaḥ mama pitā} · {भ्राता|bhrātā} brother · {पुत्रः|putraḥ} son. Things: {एतत् किम्|etat kim}?",
      example: { dev: "एषः कः? एषः मम पिता।", iast: "eṣaḥ kaḥ? eṣaḥ mama pitā." },
    },
  ],
};
