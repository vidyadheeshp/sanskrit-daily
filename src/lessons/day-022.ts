import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 22,
  title: "Your face in Sanskrit",
  concept: "body-parts",
  teaser: "👁️ 👂 👃 👅 🦷: can you guess which Sanskrit word goes with each? One of them you have already met.",
  rhythm: "new",
  minutes: 6,
  prerequisites: [2],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Common body words in the nominative singular; a reviewer should check each word and its gloss"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Point to your face",
      body: [
        "This week is about the body. Start with your face: touch each part as you meet its name.",
        "To say “my …”, put {मम|mama} first, just like {मम नाम|mama nāma} (my name) in week 1.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "face", title: "Six words for your face", widget: "reveal-cards",
      prompt: "Tap each picture and touch that part of your face.", requiredInteractions: 6,
      cards: [
        { word: "😀 {मुखम्|mukham}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{मुखम्|mukham}", meaning: "face, mouth" }], meaning: "my face", use: "Also used for the mouth." },
        { word: "👁️ {नेत्रम्|netram}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{नेत्रम्|netram}", meaning: "eye" }], meaning: "my eye", use: "As in {नेत्रदानम्|netradānam}, eye donation." },
        { word: "👂 {कर्णः|karṇaḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{कर्णः|karṇaḥ}", meaning: "ear" }], meaning: "my ear", use: "Also the name of a hero of the Mahābhārata." },
        { word: "👃 {नासिका|nāsikā}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{नासिका|nāsikā}", meaning: "nose" }], meaning: "my nose", use: "Compare the English word “nasal”." },
        { word: "👅 {जिह्वा|jihvā}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{जिह्वा|jihvā}", meaning: "tongue" }], meaning: "my tongue", use: "The tongue did all the moving in week 2." },
        { word: "🦷 {दन्तः|dantaḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{दन्तः|dantaḥ}", meaning: "tooth" }], meaning: "my tooth", use: "You met it in week 2: {त|ta} is made at the teeth." },
      ],
    },
    {
      kind: "explain", id: "endings", title: "Three kinds of ending",
      body: "Look at the last sound: {नेत्रम्|netram} ends in **-म्**, {कर्णः|karṇaḥ} in **-ः**, {नासिका|nāsikā} in **-आ**. Sanskrit nouns come in three groups (genders). The ending often gives a clue, but not always. {मम|mama} works with all of them.",
      callout: { tone: "note", text: "The group of a body word is not about the body part. It is simply how the word behaves, like gender in many languages." },
    },
    {
      kind: "exercise", id: "q-ear", type: "choice", guided: true,
      prompt: "👂 Which word is this?",
      hint: "It ends in -ḥ, and was also a hero's name.",
      options: [
        { text: "{कर्णः|karṇaḥ}", correct: true, why: "Yes: ear." },
        { text: "{नेत्रम्|netram}", correct: false, why: "That is the eye 👁️." },
        { text: "{नासिका|nāsikā}", correct: false, why: "That is the nose 👃." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each picture with its word.",
      pairs: [["👁️", "{नेत्रम्|netram}"], ["👃", "{नासिका|nāsikā}"], ["👅", "{जिह्वा|jihvā}"], ["🦷", "{दन्तः|dantaḥ}"], ["😀", "{मुखम्|mukham}"]],
    },
    {
      kind: "exercise", id: "q-my", type: "tiles", reviewItem: true,
      prompt: "Say “my nose”.",
      tiles: ["{मम|mama}", "{नासिका|nāsikā}", "{नाम|nāma}", "{कर्णः|karṇaḥ}"],
      answer: ["{मम|mama}", "{नासिका|nāsikā}"],
      why: "mama (my) + nāsikā (nose).",
    },
    {
      kind: "exercise", id: "q-odd", type: "choice",
      prompt: "Which of these is **not** part of your face?",
      options: [
        { text: "{पुस्तकम्|pustakam}", correct: true, why: "Yes: that is a book 📘." },
        { text: "{नेत्रम्|netram}", correct: false, why: "That is the eye." },
        { text: "{दन्तः|dantaḥ}", correct: false, why: "That is a tooth." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{मुखम्|mukham} face · {नेत्रम्|netram} eye · {कर्णः|karṇaḥ} ear · {नासिका|nāsikā} nose · {जिह्वा|jihvā} tongue · {दन्तः|dantaḥ} tooth. “My …” = {मम|mama} + word.",
      example: { dev: "मम नासिका।", iast: "mama nāsikā." },
    },
  ],
};
