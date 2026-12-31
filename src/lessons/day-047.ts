import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 47,
  title: "Town game day",
  concept: "town-game",
  teaser: "🌳 🏪 🌊 📚 Find the pairs, solve the riddles and send Sītā and Rāma to the right place.",
  rhythm: "recognize",
  minutes: 6,
  prerequisites: [43, 44, 45, 46],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Recognition practice for the words of lessons 43 to 46"],
  steps: [
    {
      kind: "explain", id: "hook", title: "A day for play",
      body: "No new words today. Find the places, solve two riddles, then send Sītā and Rāma around town.",
    },
    {
      kind: "demo", id: "memory", title: "Find the pairs", widget: "memory",
      prompt: "Flip two cards at a time. Match each picture with its word.", requiredInteractions: 6,
      pairs: [
        ["🌳", "{उद्यानम्|udyānam}"],
        ["🏪", "{आपणः|āpaṇaḥ}"],
        ["🌊", "{नदी|nadī}"],
        ["📚", "{पुस्तकालयः|pustakālayaḥ}"],
        ["🏫", "{विद्यालयः|vidyālayaḥ}"],
        ["🛕", "{देवालयः|devālayaḥ}"],
      ],
    },
    {
      kind: "demo", id: "riddles", title: "Two riddles", widget: "riddle",
      prompt: "Who or what is it?", requiredInteractions: 2,
      riddles: [
        {
          clues: ["I am a person.", "I work in the shop.", "You tell me what you want."],
          options: ["{विक्रेता|vikretā}", "{शिक्षकः|śikṣakaḥ}", "{भ्राता|bhrātā}"],
          answer: "{विक्रेता|vikretā}", why: "{विक्रेता|vikretā} is the shopkeeper.",
        },
        {
          clues: ["I am a flower.", "I am red.", "People bring me to the temple."],
          options: ["{रक्तं पुष्पम्|raktaṃ puṣpam}", "{नीलं पुष्पम्|nīlaṃ puṣpam}", "{रक्तं फलम्|raktaṃ phalam}"],
          answer: "{रक्तं पुष्पम्|raktaṃ puṣpam}", why: "A red flower.",
        },
      ],
    },
    {
      kind: "demo", id: "chat", title: "Around town", widget: "chat",
      prompt: "You are Sītā. Rāma is planning the day.", requiredInteractions: 2,
      turns: [
        {
          from: "Rāma", says: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}?", english: "Where are we going?",
          replies: [
            { text: "{वयं नदीं गच्छामः|vayaṃ nadīṃ gacchāmaḥ}", correct: true, why: "We go to the river." },
            { text: "{वयं नदीं गच्छामि|vayaṃ nadīṃ gacchāmi}", correct: false, why: "-मि is only for “I”." },
            { text: "{नदी तत्र अस्ति|nadī tatra asti}", correct: false, why: "That says “the river is there”. Rāma asked where you are going." },
          ],
        },
        {
          from: "Rāma", says: "{आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}? (you can see it from here)", english: "Where is the shop?",
          replies: [
            { text: "{आपणः तत्र अस्ति|āpaṇaḥ tatra asti}", correct: true, why: "The shop is there." },
            { text: "{आपणं तत्र अस्ति|āpaṇaṃ tatra asti}", correct: false, why: "Nobody is going, so no dot on {आपणः|āpaṇaḥ}." },
            { text: "{आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}", correct: false, why: "That asks the question again." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-library", type: "choice", guided: true,
      prompt: "📚 Which place is the “home of books”?",
      hint: "आलय means home, and {पुस्तक|pustaka} means book.",
      options: [
        { text: "{पुस्तकालयः|pustakālayaḥ}", correct: true, why: "Yes: book + home." },
        { text: "{विद्यालयः|vidyālayaḥ}", correct: false, why: "That is the school, a home of learning." },
        { text: "{देवालयः|devālayaḥ}", correct: false, why: "That is the temple." },
      ],
    },
    {
      kind: "exercise", id: "q-want", type: "choice", reviewItem: true,
      prompt: "Sītā says {अहं दुग्धम् इच्छामि|ahaṃ dugdham icchāmi}. What does she want?",
      options: [
        { text: "milk", correct: true, why: "Yes: dugdham is milk." },
        { text: "fruit", correct: false, why: "Fruit is {फलम्|phalam}." },
        { text: "a flower", correct: false, why: "A flower is {पुष्पम्|puṣpam}." },
      ],
    },
    {
      kind: "exercise", id: "q-river", type: "tiles", reviewItem: true,
      prompt: "Ask “Where is the river?”",
      tiles: ["{नदी|nadī}", "{कुत्र|kutra}", "{अस्ति|asti}", "{तत्र|tatra}", "{अत्र|atra}"],
      answer: ["{नदी|nadī}", "{कुत्र|kutra}", "{अस्ति|asti}"],
      why: "river + where + is.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each colour with its word.",
      pairs: [["red", "{रक्तम्|raktam}"], ["green", "{हरितम्|haritam}"], ["white", "{श्वेतम्|śvetam}"], ["blue", "{नीलम्|nīlam}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{उद्यानम्|udyānam} garden · {आपणः|āpaṇaḥ} shop · {नदी|nadī} river · {पुस्तकालयः|pustakālayaḥ} library. {इच्छामि|icchāmi} I want. {अत्र|atra} here, {तत्र|tatra} there, {कुत्र|kutra} where.",
      example: { dev: "आपणः तत्र अस्ति।", iast: "āpaṇaḥ tatra asti." },
    },
  ],
};
