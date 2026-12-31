import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 44,
  title: "At the shop: what do you want?",
  concept: "wanting",
  teaser: "🏪 🥭 🥛 🌸 The shopkeeper asks one question. Can you answer with what you want?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [15, 39, 43],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "इच्छामि / इच्छति / इच्छामः (I want, he or she wants, we want), regular verb of the same pattern as गच्छामि; विक्रेता (shopkeeper). Words are written apart without sandhi; -म् is written before a vowel (फलम् इच्छामि). A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Say what you want",
      body: [
        "At the shop you need one new verb: **{इच्छामि|icchāmi}**, “I want”. It follows the pattern you know: -मि for “I”, -ति for he or she, -मः for “we”.",
        "The shopkeeper is a **{विक्रेता|vikretā}**. He asks: {भवान् किम् इच्छति|bhavān kim icchati}? “What do you want?” You answer: {अहं फलम् इच्छामि|ahaṃ phalam icchāmi}, “I want fruit”.",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "{विक्रेता|vikretā} ends in -ā like {माता|mātā}, but it is a man: the shopkeeper. The ending is a clue, not a rule. Also: {फलम्|phalam} is written with -म् before a vowel ({फलम् इच्छामि|phalam icchāmi}) and with a dot before a consonant ({फलं पश्यामि|phalaṃ paśyāmi}).",
      },
    },
    {
      kind: "demo", id: "wants", title: "Three ways to want", widget: "reveal-cards",
      prompt: "Tap each card to see the sentence.", requiredInteractions: 4,
      cards: [
        { word: "🥭 {फलम्|phalam}", parts: [{ text: "{अहं|ahaṃ}", meaning: "I" }, { text: "{फलम्|phalam}", meaning: "fruit" }, { text: "{इच्छामि|icchāmi}", meaning: "want" }], meaning: "I want fruit.", use: "-मि: it is “I” who wants." },
        { word: "🥛 {दुग्धम्|dugdham}", parts: [{ text: "{वयं|vayaṃ}", meaning: "we" }, { text: "{दुग्धम्|dugdham}", meaning: "milk" }, { text: "{इच्छामः|icchāmaḥ}", meaning: "want" }], meaning: "We want milk.", use: "-मः: Rāma and Sītā together." },
        { word: "🌸 {पुष्पम्|puṣpam}", parts: [{ text: "{सा|sā}", meaning: "she" }, { text: "{पुष्पम्|puṣpam}", meaning: "flower" }, { text: "{इच्छति|icchati}", meaning: "wants" }], meaning: "She wants a flower.", use: "-ति: someone else wants it." },
        { word: "📘 {पुस्तकम्|pustakam}", parts: [{ text: "{सः|saḥ}", meaning: "he" }, { text: "{पुस्तकम्|pustakam}", meaning: "book" }, { text: "{इच्छति|icchati}", meaning: "wants" }], meaning: "He wants a book.", use: "The thing wanted keeps the same form." },
      ],
    },
    {
      kind: "demo", id: "chat", title: "At the shop", widget: "chat",
      prompt: "You are Sītā. The shopkeeper asks what you want.", requiredInteractions: 2,
      turns: [
        {
          from: "Shopkeeper", says: "{भवती किम् इच्छति|bhavatī kim icchati}?", english: "What do you want?",
          replies: [
            { text: "{अहं फलम् इच्छामि|ahaṃ phalam icchāmi}", correct: true, why: "I want fruit." },
            { text: "{अहं फलम् इच्छति|ahaṃ phalam icchati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि, not -ति." },
            { text: "{भवती फलम् इच्छामि|bhavatī phalam icchāmi}", correct: false, why: "{भवती|bhavatī} means “you”. You are speaking about yourself." },
          ],
        },
        {
          from: "Shopkeeper", says: "{भवती किम् इच्छति|bhavatī kim icchati}? (you see the flowers)", english: "What else do you want?",
          replies: [
            { text: "{अहं पुष्पम् इच्छामि|ahaṃ puṣpam icchāmi}", correct: true, why: "I want a flower." },
            { text: "{सा पुष्पम् इच्छामि|sā puṣpam icchāmi}", correct: false, why: "{सा|sā} is “she”, and -मि is only for “I”." },
            { text: "{कुत्र पुष्पम् इच्छामि|kutra puṣpam icchāmi}", correct: false, why: "{कुत्र|kutra} asks “where”. It belongs in a question, not an answer." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-want", type: "choice", guided: true,
      prompt: "🥭 How do you say “I want fruit”?",
      hint: "“I” goes with the ending -मि.",
      options: [
        { text: "{अहं फलम् इच्छामि|ahaṃ phalam icchāmi}", correct: true, why: "Yes: I + fruit + want." },
        { text: "{सः फलम् इच्छामि|saḥ phalam icchāmi}", correct: false, why: "{सः|saḥ} is “he”, so the verb needs -ति." },
        { text: "{वयं फलम् इच्छामि|vayaṃ phalam icchāmi}", correct: false, why: "“We” goes with -मः." },
      ],
    },
    {
      kind: "exercise", id: "q-ask", type: "choice", reviewItem: true,
      prompt: "What does {भवान् किम् इच्छति|bhavān kim icchati}? mean?",
      options: [
        { text: "What do you want?", correct: true, why: "Yes: you + what + want." },
        { text: "Where are you going?", correct: false, why: "That is {भवान् कुत्र गच्छति|bhavān kutra gacchati}?" },
        { text: "What is this?", correct: false, why: "That is {एतत् किम्|etat kim}?" },
      ],
    },
    {
      kind: "exercise", id: "q-we", type: "tiles", reviewItem: true,
      prompt: "Say “We want milk.”",
      tiles: ["{वयं|vayaṃ}", "{दुग्धम्|dugdham}", "{इच्छामः|icchāmaḥ}", "{इच्छामि|icchāmi}", "{इच्छति|icchati}"],
      answer: ["{वयं|vayaṃ}", "{दुग्धम्|dugdham}", "{इच्छामः|icchāmaḥ}"],
      why: "we + milk + want (-मः).",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its meaning.",
      pairs: [["{विक्रेता|vikretā}", "shopkeeper"], ["{इच्छामि|icchāmi}", "I want"], ["{इच्छामः|icchāmaḥ}", "we want"], ["{इच्छति|icchati}", "he or she wants"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{इच्छामि|icchāmi} I want · {इच्छामः|icchāmaḥ} we want · {इच्छति|icchati} he, she or you (polite) want(s). {विक्रेता|vikretā} shopkeeper. {भवान् किम् इच्छति|bhavān kim icchati}? What do you want?",
      example: { dev: "अहं फलम् इच्छामि।", iast: "ahaṃ phalam icchāmi." },
    },
  ],
};
