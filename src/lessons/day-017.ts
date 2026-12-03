import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 17,
  title: "Where? Here, there and everywhere",
  concept: "asking-where",
  teaser: "कुत्र, अत्र, तत्र, यत्र, अन्यत्र, सर्वत्र: six words with one ending. Can you spot what they share?",
  rhythm: "new",
  minutes: 7,
  prerequisites: [15],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "The indeclinables कुत्र, अत्र, तत्र, यत्र, अन्यत्र, सर्वत्र. The smoke-and-fire example is the traditional illustration used in Indian logic. Words are written apart for beginners; a reviewer should check this and the sentences",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "One ending, many places",
      body: [
        "Sanskrit has a family of small words that end in **-त्र** (-tra). They are all about **place**.",
        "Change the front of the word and you change which place you mean.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "family", title: "Meet the six", widget: "reveal-cards",
      prompt: "Tap each word to see how it is built.", requiredInteractions: 6,
      cards: [
        { word: "❓ {कुत्र|kutra}", parts: [{ text: "{कु|ku}", meaning: "what, which" }, { text: "{त्र|tra}", meaning: "place" }], meaning: "where?", use: "To ask a question." },
        { word: "👇 {अत्र|atra}", parts: [{ text: "{अ|a}", meaning: "this" }, { text: "{त्र|tra}", meaning: "place" }], meaning: "here", use: "For a place close to you." },
        { word: "👉 {तत्र|tatra}", parts: [{ text: "{त|ta}", meaning: "that" }, { text: "{त्र|tra}", meaning: "place" }], meaning: "there", use: "For a place farther away." },
        { word: "↪️ {अन्यत्र|anyatra}", parts: [{ text: "{अन्य|anya}", meaning: "other" }, { text: "{त्र|tra}", meaning: "place" }], meaning: "elsewhere", use: "For some other place." },
        { word: "🌍 {सर्वत्र|sarvatra}", parts: [{ text: "{सर्व|sarva}", meaning: "all" }, { text: "{त्र|tra}", meaning: "place" }], meaning: "everywhere", use: "For all places." },
        { word: "🔗 {यत्र|yatra}", parts: [{ text: "{य|ya}", meaning: "which" }, { text: "{त्र|tra}", meaning: "place" }], meaning: "where (the place in which)", use: "To join two ideas, usually with tatra. It does not ask a question." },
      ],
    },
    {
      kind: "demo", id: "sentences", title: "In use", widget: "word-by-word",
      prompt: "Tap each word to see what it means.", requiredInteractions: 8,
      sentences: [
        { words: [{ text: "{पुस्तकं|pustakaṃ}", gloss: "book" }, { text: "{कुत्र|kutra}", gloss: "where" }], english: "Where is the book?" },
        { words: [{ text: "{पुस्तकम्|pustakam}", gloss: "book" }, { text: "{अन्यत्र|anyatra}", gloss: "elsewhere" }], english: "The book is somewhere else." },
        { words: [{ text: "{वायुः|vāyuḥ}", gloss: "air" }, { text: "{सर्वत्र|sarvatra}", gloss: "everywhere" }], english: "Air is everywhere." },
        { words: [{ text: "{यत्र|yatra}", gloss: "where" }, { text: "{धूमः|dhūmaḥ}", gloss: "smoke" }, { text: "{तत्र|tatra}", gloss: "there" }, { text: "{अग्निः|agniḥ}", gloss: "fire" }], english: "Where there is smoke, there is fire." },
      ],
    },
    {
      kind: "explain", id: "yatra", title: "कुत्र or यत्र?",
      body: [
        "Both can be “where” in English.",
        "{कुत्र|kutra} **asks**: “Where is it?”",
        "{यत्र|yatra} **connects**: “Where there is smoke, there is fire.” Its partner is {तत्र|tatra}.",
      ].join("\n"),
      callout: { tone: "note", text: "In fluent Sanskrit, neighbouring words often join. Here we keep them apart so each word is easy to see." },
    },
    {
      kind: "exercise", id: "q-where", type: "choice", guided: true,
      prompt: "Which word asks a question?",
      hint: "It begins like kim, “what”: with a k.",
      options: [
        { text: "{कुत्र|kutra}", correct: true, why: "Yes: where?" },
        { text: "{यत्र|yatra}", correct: false, why: "It can be “where”, but it connects two ideas. It does not ask." },
        { text: "{सर्वत्र|sarvatra}", correct: false, why: "That means “everywhere”." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each word with its meaning.",
      pairs: [
        ["{कुत्र|kutra}", "where?"],
        ["{अत्र|atra}", "here"],
        ["{तत्र|tatra}", "there"],
        ["{अन्यत्र|anyatra}", "elsewhere"],
        ["{सर्वत्र|sarvatra}", "everywhere"],
      ],
    },
    {
      kind: "exercise", id: "q-answer", type: "choice", reviewItem: true,
      prompt: "The lotus is far across the pond. Someone asks {कमलं कुत्र|kamalaṃ kutra}? What do you answer?",
      options: [
        { text: "{कमलं तत्र|kamalaṃ tatra}", correct: true, why: "Yes: the lotus is there." },
        { text: "{कमलम् अत्र|kamalam atra}", correct: false, why: "That says it is here, close by." },
        { text: "{कमलं सर्वत्र|kamalaṃ sarvatra}", correct: false, why: "That says lotuses are everywhere." },
      ],
    },
    {
      kind: "exercise", id: "q-elsewhere", type: "choice",
      prompt: "You look for your book on the table. It is not there: it is somewhere else. Which word fits?",
      options: [
        { text: "{अन्यत्र|anyatra}", correct: true, why: "Yes: anya (other) + tra: elsewhere." },
        { text: "{अत्र|atra}", correct: false, why: "That means “here”." },
        { text: "{सर्वत्र|sarvatra}", correct: false, why: "That means “everywhere”, not in some other place." },
      ],
    },
    {
      kind: "exercise", id: "q-air", type: "tiles", reviewItem: true,
      prompt: "Say “Air is everywhere.”",
      tiles: ["{वायुः|vāyuḥ}", "{सर्वत्र|sarvatra}", "{अन्यत्र|anyatra}", "{कुत्र|kutra}"],
      answer: ["{वायुः|vāyuḥ}", "{सर्वत्र|sarvatra}"],
      why: "air + everywhere.",
    },
    {
      kind: "exercise", id: "q-smoke", type: "tiles",
      prompt: "Build “Where there is smoke, there is fire.”",
      tiles: ["{यत्र|yatra}", "{धूमः|dhūmaḥ}", "{तत्र|tatra}", "{अग्निः|agniḥ}", "{कुत्र|kutra}"],
      answer: ["{यत्र|yatra}", "{धूमः|dhūmaḥ}", "{तत्र|tatra}", "{अग्निः|agniḥ}"],
      why: "yatra opens the first half and tatra answers it.",
    },
    {
      kind: "recap", id: "recap",
      rule: "{कुत्र|kutra} where? · {अत्र|atra} here · {तत्र|tatra} there · {अन्यत्र|anyatra} elsewhere · {सर्वत्र|sarvatra} everywhere · {यत्र|yatra} where (joins to tatra)",
      example: { dev: "यत्र धूमः तत्र अग्निः।", iast: "yatra dhūmaḥ tatra agniḥ." },
    },
  ],
};
