import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 43,
  title: "Let's go to town",
  concept: "town-places",
  teaser: "🌳 🏪 🌊 📚 Four new places, and one sentence you already know to visit them all. Where shall we go?",
  rhythm: "new",
  minutes: 6,
  prerequisites: [18, 39],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "उद्यानम्, आपणः, नदी, पुस्तकालयः with the pattern वयं + place with -ṃ + गच्छामः from lessons 18 and 39. Words are written apart without sandhi. A reviewer should check the forms, especially the accusative नदीम् (written नदीं before a consonant)",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Out and about",
      body: [
        "Sītā and Rāma are going out. You already know the sentence: {वयं|vayaṃ} + the place with **-ṃ** + {गच्छामः|gacchāmaḥ}.",
        "Today you add four places: {उद्यानम्|udyānam} (garden), {आपणः|āpaṇaḥ} (shop), {नदी|nadī} (river) and {पुस्तकालयः|pustakālayaḥ} (library).",
      ].join("\n"),
      callout: {
        tone: "note",
        text: "Remember {विद्यालयः|vidyālayaḥ} from Lesson 18, a home of learning? {पुस्तकालयः|pustakālayaḥ} is built the same way: {पुस्तक|pustaka} (book) + {आलय|ālaya} (home). A home of books!",
      },
    },
    {
      kind: "demo", id: "places", title: "Four places", widget: "reveal-cards",
      prompt: "Tap each place to see the sentence.", requiredInteractions: 4,
      cards: [
        { word: "🌳 {उद्यानम्|udyānam}", parts: [{ text: "{वयम्|vayam}", meaning: "we" }, { text: "{उद्यानं|udyānaṃ}", meaning: "to the garden" }, { text: "{गच्छामः|gacchāmaḥ}", meaning: "go" }], meaning: "We go to the garden.", use: "Where Sītā and Rāma play." },
        { word: "🏪 {आपणः|āpaṇaḥ}", parts: [{ text: "{वयम्|vayam}", meaning: "we" }, { text: "{आपणं|āpaṇaṃ}", meaning: "to the shop" }, { text: "{गच्छामः|gacchāmaḥ}", meaning: "go" }], meaning: "We go to the shop.", use: "To buy fruit." },
        { word: "🌊 {नदी|nadī}", parts: [{ text: "{वयं|vayaṃ}", meaning: "we" }, { text: "{नदीं|nadīṃ}", meaning: "to the river" }, { text: "{गच्छामः|gacchāmaḥ}", meaning: "go" }], meaning: "We go to the river.", use: "A river is {नदी|nadī}; with -ṃ it becomes {नदीं|nadīṃ}." },
        { word: "📚 {पुस्तकालयः|pustakālayaḥ}", parts: [{ text: "{वयम्|vayam}", meaning: "we" }, { text: "{पुस्तकालयं|pustakālayaṃ}", meaning: "to the library" }, { text: "{गच्छामः|gacchāmaḥ}", meaning: "go" }], meaning: "We go to the library.", use: "{पुस्तक|pustaka} (book) + {आलय|ālaya} (home)." },
      ],
    },
    {
      kind: "demo", id: "chat", title: "Where shall we go?", widget: "chat",
      prompt: "You are Rāma. Sītā asks, and you decide for both of you.", requiredInteractions: 2,
      turns: [
        {
          from: "Sītā", says: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}?", english: "Where are we going?",
          replies: [
            { text: "{वयम् उद्यानं गच्छामः|vayam udyānaṃ gacchāmaḥ}", correct: true, why: "We are going to the garden." },
            { text: "{वयम् उद्यानं गच्छामि|vayam udyānaṃ gacchāmi}", correct: false, why: "-मि is only for “I”. For “we” use -मः." },
            { text: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}", correct: false, why: "That asks the question again. Give a place." },
          ],
        },
        {
          from: "Sītā", says: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}? (you want to buy fruit)", english: "Where are we going now?",
          replies: [
            { text: "{वयम् आपणं गच्छामः|vayam āpaṇaṃ gacchāmaḥ}", correct: true, why: "We go to the shop." },
            { text: "{वयम् आपणः गच्छामः|vayam āpaṇaḥ gacchāmaḥ}", correct: false, why: "The place needs -ṃ: {आपणं|āpaṇaṃ}." },
            { text: "{सः आपणं गच्छति|saḥ āpaṇaṃ gacchati}", correct: false, why: "That says “he goes to the shop”." },
          ],
        },
      ],
    },
    {
      kind: "demo", id: "riddles", title: "Where am I?", widget: "riddle",
      prompt: "Read a clue and guess the place. Need help? Ask for another clue.", requiredInteractions: 2,
      riddles: [
        {
          clues: ["You can find me in every town.", "Many books live here.", "People read here quietly."],
          options: ["📚 {पुस्तकालयः|pustakālayaḥ}", "🏪 {आपणः|āpaṇaḥ}", "🌊 {नदी|nadī}"],
          answer: "📚 {पुस्तकालयः|pustakālayaḥ}", why: "{पुस्तकालयः|pustakālayaḥ} is the library.",
        },
        {
          clues: ["Water flows through me.", "I never stop moving.", "Boats float on me."],
          options: ["🌊 {नदी|nadī}", "🌳 {उद्यानम्|udyānam}", "🏪 {आपणः|āpaṇaḥ}"],
          answer: "🌊 {नदी|nadī}", why: "{नदी|nadī} is the river.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-garden", type: "choice", guided: true,
      prompt: "🌳 How do you say “We go to the garden”?",
      hint: "we + the place with -ṃ + the “we” verb ending in -मः.",
      options: [
        { text: "{वयम् उद्यानं गच्छामः|vayam udyānaṃ gacchāmaḥ}", correct: true, why: "Yes: we + garden + go." },
        { text: "{अहम् उद्यानं गच्छामि|aham udyānaṃ gacchāmi}", correct: false, why: "That says “I go to the garden”." },
        { text: "{वयम् उद्यानं गच्छति|vayam udyānaṃ gacchati}", correct: false, why: "-ति is for he or she." },
      ],
    },
    {
      kind: "exercise", id: "q-library", type: "choice", reviewItem: true,
      prompt: "📚 What does {पुस्तकालयः|pustakālayaḥ} mean?",
      options: [
        { text: "library", correct: true, why: "Yes: book + home." },
        { text: "school", correct: false, why: "A school is {विद्यालयः|vidyālayaḥ}, a home of learning." },
        { text: "temple", correct: false, why: "A temple is {देवालयः|devālayaḥ}." },
      ],
    },
    {
      kind: "exercise", id: "q-river", type: "tiles", reviewItem: true,
      prompt: "Say “We go to the river.”",
      tiles: ["{वयं|vayaṃ}", "{नदीं|nadīṃ}", "{गच्छामः|gacchāmaḥ}", "{गच्छामि|gacchāmi}", "{आपणं|āpaṇaṃ}"],
      answer: ["{वयं|vayaṃ}", "{नदीं|nadīṃ}", "{गच्छामः|gacchāmaḥ}"],
      why: "we + river (with -ṃ) + go.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["🌳", "{उद्यानम्|udyānam}"], ["🏪", "{आपणः|āpaṇaḥ}"], ["🌊", "{नदी|nadī}"], ["📚", "{पुस्तकालयः|pustakālayaḥ}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{उद्यानम्|udyānam} garden · {आपणः|āpaṇaḥ} shop · {नदी|nadī} river · {पुस्तकालयः|pustakālayaḥ} library. Pattern: {वयं|vayaṃ} + place with -ṃ + {गच्छामः|gacchāmaḥ}.",
      example: { dev: "वयं नदीं गच्छामः।", iast: "vayaṃ nadīṃ gacchāmaḥ." },
    },
  ],
};
