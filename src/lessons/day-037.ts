import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 37,
  title: "Who is she? एषा का?",
  concept: "family",
  teaser: "👩 👧 For a woman, the question changes by one small sound. Can you guess it?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [36],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "एषा (this, feminine), का (who, feminine), माता, भगिनी, शिक्षिका. Words are written apart without sandhi. Unlike एषः and कः, the feminine एषा and का have no visarga to drop. A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "The same question, for a woman",
      body: [
        "For a **woman or girl**, both words change: **{एषा का|eṣā kā}?** “Who is this?” The answer: {एषा मम माता|eṣā mama mātā}, “this is my mother”.",
        "So: man → {एषः कः|eṣaḥ kaḥ}, woman → {एषा का|eṣā kā}, thing → {एतत् किम्|etat kim}.",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "Many women’s words end in -ā ({माता|mātā}, {एषा|eṣā}, {का|kā}). But {पिता|pitā} and {भ्राता|bhrātā} also end in -ā, and they are men. The ending is a clue, not a rule.",
      },
    },
    {
      kind: "demo", id: "women", title: "Four women", widget: "reveal-cards",
      prompt: "Tap each person to see the sentence.", requiredInteractions: 4,
      cards: [
        { word: "👩 {माता|mātā}", parts: [{ text: "{एषा|eṣā}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{माता|mātā}", meaning: "mother" }], meaning: "This is my mother.", use: "Said while pointing at a photo." },
        { word: "👧 {भगिनी|bhaginī}", parts: [{ text: "{एषा|eṣā}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{भगिनी|bhaginī}", meaning: "sister" }], meaning: "This is my sister.", use: "A girl: so {एषा|eṣā}." },
        { word: "👩‍🏫 {शिक्षिका|śikṣikā}", parts: [{ text: "{एषा|eṣā}", meaning: "this" }, { text: "{मम|mama}", meaning: "my" }, { text: "{शिक्षिका|śikṣikā}", meaning: "woman teacher" }], meaning: "This is my teacher.", use: "{शिक्षकः|śikṣakaḥ} is a man, {शिक्षिका|śikṣikā} a woman." },
        { word: "🙋‍♀️ {सीता|sītā}", parts: [{ text: "{एषा|eṣā}", meaning: "this" }, { text: "{सीता|sītā}", meaning: "Sītā" }], meaning: "This is Sītā.", use: "A name needs no {मम|mama}." },
      ],
    },
    {
      kind: "demo", id: "photo", title: "Look at the photos", widget: "chat",
      prompt: "You are Sītā. Rāma points at photos and asks.", requiredInteractions: 2,
      turns: [
        {
          from: "Rāma", says: "{एषा का|eṣā kā}? (a photo of your sister)", english: "Who is this?",
          replies: [
            { text: "{एषा मम भगिनी|eṣā mama bhaginī}", correct: true, why: "This is my sister." },
            { text: "{एषः मम भगिनी|eṣaḥ mama bhaginī}", correct: false, why: "{एषः|eṣaḥ} is for a man. For a woman use {एषा|eṣā}." },
            { text: "{एषा किम्|eṣā kim}", correct: false, why: "{किम्|kim} asks about things. For a woman, ask {का|kā}." },
          ],
        },
        {
          from: "Rāma", says: "{एषा का|eṣā kā}? (a photo of your teacher)", english: "Who is this?",
          replies: [
            { text: "{एषा मम शिक्षिका|eṣā mama śikṣikā}", correct: true, why: "This is my teacher." },
            { text: "{एषा मम माता|eṣā mama mātā}", correct: false, why: "That says “my mother”." },
            { text: "{मम नाम शिक्षिका|mama nāma śikṣikā}", correct: false, why: "That says “my name is teacher”." },
          ],
        },
      ],
    },
    {
      kind: "demo", id: "riddles", title: "Who am I?", widget: "riddle",
      prompt: "Read a clue and guess. Need help? Ask for another clue.", requiredInteractions: 3,
      riddles: [
        {
          clues: ["I look after you from the day you were born.", "I make food at home.", "You call me first when you are hurt."],
          options: ["👩 {माता|mātā}", "👧 {भगिनी|bhaginī}", "👨 {पिता|pitā}"],
          answer: "👩 {माता|mātā}", why: "{माता|mātā} is the mother.",
        },
        {
          clues: ["I am a girl.", "We share the same parents.", "We play together and sometimes quarrel."],
          options: ["👧 {भगिनी|bhaginī}", "👩 {माता|mātā}", "🧑 {भ्राता|bhrātā}"],
          answer: "👧 {भगिनी|bhaginī}", why: "{भगिनी|bhaginī} is the sister.",
        },
        {
          clues: ["I am a woman.", "I teach in a school.", "You say good morning to me."],
          options: ["👩‍🏫 {शिक्षिका|śikṣikā}", "👩 {माता|mātā}", "👧 {भगिनी|bhaginī}"],
          answer: "👩‍🏫 {शिक्षिका|śikṣikā}", why: "{शिक्षिका|śikṣikā} is a woman teacher.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-ask", type: "choice", guided: true,
      prompt: "👩 You point at a woman. Which question do you ask?",
      hint: "For a woman or girl, the word for “this” is एषा.",
      options: [
        { text: "{एषा का|eṣā kā}?", correct: true, why: "Yes: who is this (a woman)?" },
        { text: "{एषः कः|eṣaḥ kaḥ}?", correct: false, why: "That is for a man or boy." },
        { text: "{एतत् किम्|etat kim}?", correct: false, why: "That is for things." },
      ],
    },
    {
      kind: "exercise", id: "q-answer", type: "choice", reviewItem: true,
      prompt: "👩 Someone asks {एषा का|eṣā kā}? You point at your mother. What do you answer?",
      options: [
        { text: "{एषा मम माता|eṣā mama mātā}", correct: true, why: "Yes: this is my mother." },
        { text: "{एषः मम माता|eṣaḥ mama mātā}", correct: false, why: "{एषः|eṣaḥ} is for a man. For a woman use {एषा|eṣā}." },
        { text: "{एषा मम पिता|eṣā mama pitā}", correct: false, why: "That says “this woman is my father”." },
      ],
    },
    {
      kind: "exercise", id: "q-sister", type: "tiles", reviewItem: true,
      prompt: "Say “This is my sister.”",
      tiles: ["{एषा|eṣā}", "{मम|mama}", "{भगिनी|bhaginī}", "{एषः|eṣaḥ}", "{भ्राता|bhrātā}"],
      answer: ["{एषा|eṣā}", "{मम|mama}", "{भगिनी|bhaginī}"],
      why: "this (woman) + my + sister.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["👩", "{माता|mātā}"], ["👧", "{भगिनी|bhaginī}"], ["👩‍🏫", "{शिक्षिका|śikṣikā}"], ["👨", "{पिता|pitā}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "A woman or girl: **{एषा का|eṣā kā}?** {एषा मम माता|eṣā mama mātā} · {भगिनी|bhaginī} sister · {शिक्षिका|śikṣikā} woman teacher. Man: {एषः कः|eṣaḥ kaḥ}? Thing: {एतत् किम्|etat kim}?",
      example: { dev: "एषा का? एषा मम माता।", iast: "eṣā kā? eṣā mama mātā." },
    },
  ],
};
