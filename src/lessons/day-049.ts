import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 49,
  title: "Week 7 review: around town",
  concept: "review-week-7",
  teaser: "Places, wants, colours and directions. How much of the town do you remember?",
  rhythm: "review",
  minutes: 7,
  prerequisites: [43, 44, 45, 46, 47, 48],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Material from lessons 43 to 48"],
  steps: [
    {
      kind: "explain", id: "hook", title: "The whole town",
      body: "This week you visited the garden, the shop, the river and the library, said what you want, painted things in colours and pointed out where they are. Today mixes it all up. Nothing is new.",
    },
    {
      kind: "demo", id: "memory", title: "Words and meanings", widget: "memory",
      prompt: "Flip two cards at a time. Match each Sanskrit word with its meaning.", requiredInteractions: 6,
      pairs: [
        ["here", "{अत्र|atra}"],
        ["there", "{तत्र|tatra}"],
        ["I want", "{इच्छामि|icchāmi}"],
        ["shopkeeper", "{विक्रेता|vikretā}"],
        ["red", "{रक्तम्|raktam}"],
        ["home", "{आलयः|ālayaḥ}"],
      ],
    },
    {
      kind: "demo", id: "chat", title: "A day out", widget: "chat",
      prompt: "You are Sītā. Rāma and the shopkeeper ask you things.", requiredInteractions: 3,
      turns: [
        {
          from: "Rāma", says: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}?", english: "Where are we going?",
          replies: [
            { text: "{वयं पुस्तकालयं गच्छामः|vayaṃ pustakālayaṃ gacchāmaḥ}", correct: true, why: "We go to the library." },
            { text: "{वयं पुस्तकालयं गच्छामि|vayaṃ pustakālayaṃ gacchāmi}", correct: false, why: "-मि is only for “I”." },
            { text: "{पुस्तकालयः तत्र अस्ति|pustakālayaḥ tatra asti}", correct: false, why: "That says “the library is there”. It does not answer where you are going." },
          ],
        },
        {
          from: "Shopkeeper", says: "{भवती किम् इच्छति|bhavatī kim icchati}?", english: "What do you want?",
          replies: [
            { text: "{अहं दुग्धम् इच्छामि|ahaṃ dugdham icchāmi}", correct: true, why: "I want milk." },
            { text: "{अहं दुग्धम् इच्छति|ahaṃ dugdham icchati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
            { text: "{भवती दुग्धम् इच्छामि|bhavatī dugdham icchāmi}", correct: false, why: "{भवती|bhavatī} means “you”." },
          ],
        },
        {
          from: "Rāma", says: "{एतत् किम्|etat kim}? (a white lotus on the river)", english: "What is this?",
          replies: [
            { text: "{एतत् श्वेतं कमलम्|etat śvetaṃ kamalam}", correct: true, why: "This is a white lotus." },
            { text: "{एतत् नीलं कमलम्|etat nīlaṃ kamalam}", correct: false, why: "{नीलम्|nīlam} is blue. This lotus is white." },
            { text: "{एषः श्वेतं कमलम्|eṣaḥ śvetaṃ kamalam}", correct: false, why: "{एषः|eṣaḥ} is for a man. A lotus is a thing." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-where", type: "choice", guided: true,
      prompt: "🏪 Someone asks {आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}? You point far away. What do you answer?",
      hint: "Far away is तत्र.",
      options: [
        { text: "{आपणः तत्र अस्ति|āpaṇaḥ tatra asti}", correct: true, why: "Yes: the shop is there." },
        { text: "{आपणः अत्र अस्ति|āpaṇaḥ atra asti}", correct: false, why: "{अत्र|atra} is “here”, close to you." },
        { text: "{आपणं तत्र अस्ति|āpaṇaṃ tatra asti}", correct: false, why: "Nobody is going, so no dot on the place." },
      ],
    },
    {
      kind: "exercise", id: "q-flower", type: "choice", reviewItem: true,
      prompt: "🌸 How do you say “I want a yellow flower”?",
      options: [
        { text: "{अहं पीतं पुष्पम् इच्छामि|ahaṃ pītaṃ puṣpam icchāmi}", correct: true, why: "Yes: I + yellow + flower + want." },
        { text: "{वयं पीतं पुष्पम् इच्छामि|vayaṃ pītaṃ puṣpam icchāmi}", correct: false, why: "“We” goes with -मः." },
        { text: "{अहं हरितं पुष्पम् इच्छामि|ahaṃ haritaṃ puṣpam icchāmi}", correct: false, why: "{हरितम्|haritam} is green, not yellow." },
      ],
    },
    {
      kind: "exercise", id: "q-snow", type: "choice", reviewItem: true,
      prompt: "🏔️ Which word means “the home of snow”?",
      options: [
        { text: "{हिमालयः|himālayaḥ}", correct: true, why: "Yes: snow + home." },
        { text: "{विद्यालयः|vidyālayaḥ}", correct: false, why: "That is the school, a home of learning." },
        { text: "{पुस्तकालयः|pustakālayaḥ}", correct: false, why: "That is the library, a home of books." },
      ],
    },
    {
      kind: "exercise", id: "q-library", type: "tiles", reviewItem: true,
      prompt: "Say “We go to the library.”",
      tiles: ["{वयं|vayaṃ}", "{पुस्तकालयं|pustakālayaṃ}", "{गच्छामः|gacchāmaḥ}", "{गच्छामि|gacchāmi}", "{तत्र|tatra}"],
      answer: ["{वयं|vayaṃ}", "{पुस्तकालयं|pustakālayaṃ}", "{गच्छामः|gacchāmaḥ}"],
      why: "we + library (with -ṃ) + go.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["🌳", "{उद्यानम्|udyānam}"], ["🏪", "{आपणः|āpaṇaḥ}"], ["🌊", "{नदी|nadī}"], ["📚", "{पुस्तकालयः|pustakālayaḥ}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "Go: {वयं|vayaṃ} + place with -ṃ + {गच्छामः|gacchāmaḥ}. Want: {अहं|ahaṃ} + thing + {इच्छामि|icchāmi}. Where: {आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}? {आपणः तत्र अस्ति|āpaṇaḥ tatra asti}. Colour first: {रक्तं पुष्पम्|raktaṃ puṣpam}.",
      example: { dev: "अहं रक्तं पुष्पम् इच्छामि।", iast: "ahaṃ raktaṃ puṣpam icchāmi." },
    },
  ],
};
