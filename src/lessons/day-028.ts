import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 28,
  title: "Week 4 review: head to toe",
  concept: "review-week-4",
  teaser: "From शिरः to पादः: name, find and count your body in Sanskrit. How much do you remember?",
  rhythm: "review",
  minutes: 6,
  prerequisites: [22, 23, 24, 25, 26, 27],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Material from lessons 22 to 27"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Head to toe",
      body: "This week you learned the words for your face and body, where the sound names come from, and how body words hide in everyday words. Today mixes them all. Nothing is new.",
    },
    {
      kind: "demo", id: "warmup", title: "Warm up", widget: "word-by-word",
      prompt: "Tap each word to see what it means.", requiredInteractions: 5,
      sentences: [
        { words: [{ text: "{नेत्रम्|netram}", gloss: "eye" }, { text: "{कुत्र|kutra}", gloss: "where" }], english: "Where is the eye?" },
        { words: [{ text: "{मम|mama}", gloss: "my" }, { text: "{नेत्रम्|netram}", gloss: "eye" }, { text: "{अत्र|atra}", gloss: "here" }], english: "My eye is here." },
      ],
    },
    {
      kind: "exercise", id: "q-pic", type: "choice", guided: true,
      prompt: "👃 Which word is this?",
      hint: "Think of the English word “nasal”.",
      options: [
        { text: "{नासिका|nāsikā}", correct: true, why: "Yes: nose." },
        { text: "{कर्णः|karṇaḥ}", correct: false, why: "That is the ear 👂." },
        { text: "{जिह्वा|jihvā}", correct: false, why: "That is the tongue 👅." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each picture with its word.",
      pairs: [["🙆", "{शिरः|śiraḥ}"], ["👁️", "{नेत्रम्|netram}"], ["✋", "{हस्तः|hastaḥ}"], ["❤️", "{हृदयम्|hṛdayam}"], ["🦶", "{पादः|pādaḥ}"]],
    },
    {
      kind: "exercise", id: "q-sound", type: "choice", reviewItem: true,
      prompt: "The {त|ta} row is called {दन्त्य|dantya}. Which body part is it named after?",
      options: [
        { text: "🦷 {दन्तः|dantaḥ}, the tooth", correct: true, why: "Yes: danta + ya, “of the teeth”." },
        { text: "👄 {ओष्ठः|oṣṭhaḥ}, the lip", correct: false, why: "The lip gives oṣṭhya, the pa row." },
        { text: "{कण्ठः|kaṇṭhaḥ}, the throat", correct: false, why: "The throat gives kaṇṭhya, the ka row." },
      ],
    },
    {
      kind: "exercise", id: "q-where", type: "tiles",
      prompt: "Say “My hand is here.”",
      tiles: ["{मम|mama}", "{हस्तः|hastaḥ}", "{अत्र|atra}", "{पादः|pādaḥ}", "{कुत्र|kutra}"],
      answer: ["{मम|mama}", "{हस्तः|hastaḥ}", "{अत्र|atra}"],
      why: "my + hand + here.",
    },
    {
      kind: "exercise", id: "q-count", type: "choice",
      prompt: "🙌 How many fingers ({अङ्गुलिः|aṅguliḥ}) on both hands?",
      options: [
        { text: "{दश|daśa}", correct: true, why: "Yes: ten." },
        { text: "{पञ्च|pañca}", correct: false, why: "That is one hand." },
        { text: "{अष्ट|aṣṭa}", correct: false, why: "That is eight." },
      ],
    },
    {
      kind: "exercise", id: "q-compound", type: "choice", reviewItem: true,
      prompt: "Which body part is hidden in {दन्तवैद्यः|dantavaidyaḥ}, a dentist?",
      options: [
        { text: "the tooth 🦷", correct: true, why: "Yes: danta (tooth) + vaidya (doctor)." },
        { text: "the eye 👁️", correct: false, why: "The eye is netra, as in netradānam." },
        { text: "the foot 🦶", correct: false, why: "The foot is pāda, as in pādahastāsanam." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{मम|mama} + body word = “my …”. Face: {नेत्रम्|netram} {कर्णः|karṇaḥ} {नासिका|nāsikā}. Body: {शिरः|śiraḥ} {हस्तः|hastaḥ} {पादः|pādaḥ}. Sound groups are named after body parts.",
      example: { dev: "मम हस्तः अत्र।", iast: "mama hastaḥ atra." },
    },
  ],
};
