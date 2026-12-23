import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 38,
  title: "He and she: सः and सा",
  concept: "family",
  teaser: "सः गच्छति. सा गच्छति. One tiny sound tells you who is going. Can you spot it?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [16, 36, 37],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "सः (he), सा (she) with तत् from lesson 16. In running text सः loses its visarga before most consonants (स गच्छति); words are written apart here. A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Saying “he” and “she”",
      body: [
        "In Lesson 16 you used {तत्|tat} for a thing far away. For people, the far word is **{सः|saḥ}** (he) and **{सा|sā}** (she).",
        "The verb does not change: {सः गच्छति|saḥ gacchati} (he goes), {सा गच्छति|sā gacchati} (she goes). Both end in -ति.",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "In real writing, {सः|saḥ} loses its visarga before most consonants: {स गच्छति|sa gacchati}. Here the words are shown apart.",
      },
    },
    {
      kind: "demo", id: "sentences", title: "Four sentences", widget: "word-by-word",
      prompt: "Tap each word to see what it means.", requiredInteractions: 8,
      sentences: [
        { words: [{ text: "{सः|saḥ}", gloss: "he" }, { text: "{गच्छति|gacchati}", gloss: "goes" }], english: "He goes." },
        { words: [{ text: "{सा|sā}", gloss: "she" }, { text: "{खादति|khādati}", gloss: "eats" }], english: "She eats." },
        { words: [{ text: "{सः|saḥ}", gloss: "he" }, { text: "{मम|mama}", gloss: "my" }, { text: "{भ्राता|bhrātā}", gloss: "brother" }], english: "He is my brother." },
        { words: [{ text: "{सा|sā}", gloss: "she" }, { text: "{मम|mama}", gloss: "my" }, { text: "{भगिनी|bhaginī}", gloss: "sister" }], english: "She is my sister." },
      ],
    },
    {
      kind: "demo", id: "chat", title: "Talking about others", widget: "chat",
      prompt: "You are Sītā. The teacher asks about people.", requiredInteractions: 2,
      turns: [
        {
          from: "Teacher", says: "{रामः किं करोति|rāmaḥ kiṃ karoti}?", english: "What is Rāma doing?",
          replies: [
            { text: "{सः पठति|saḥ paṭhati}", correct: true, why: "He is reading. Rāma is a man: {सः|saḥ}." },
            { text: "{सा पठति|sā paṭhati}", correct: false, why: "{सा|sā} is “she”. Rāma is a man." },
            { text: "{अहं पठति|ahaṃ paṭhati}", correct: false, why: "{अहं|ahaṃ} is “I”, and goes with -मि." },
          ],
        },
        {
          from: "Teacher", says: "{माता किं करोति|mātā kiṃ karoti}?", english: "What is mother doing?",
          replies: [
            { text: "{सा फलं खादति|sā phalaṃ khādati}", correct: true, why: "She is eating fruit. Mother is a woman: {सा|sā}." },
            { text: "{सः फलं खादति|saḥ phalaṃ khādati}", correct: false, why: "{सः|saḥ} is “he”. Mother is a woman." },
            { text: "{सा फलं खादामि|sā phalaṃ khādāmi}", correct: false, why: "-मि is only for “I”." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-he", type: "choice", guided: true,
      prompt: "🧑 Rāma reads. How do you say “He reads”?",
      hint: "Rāma is a man, so the word for “he” is सः.",
      options: [
        { text: "{सः पठति|saḥ paṭhati}", correct: true, why: "Yes: he reads." },
        { text: "{सा पठति|sā paṭhati}", correct: false, why: "That says “she reads”." },
        { text: "{अहं पठामि|ahaṃ paṭhāmi}", correct: false, why: "That says “I read”." },
      ],
    },
    {
      kind: "exercise", id: "q-she", type: "choice", reviewItem: true,
      prompt: "👩 Fill the gap: ___ {मम माता|mama mātā}. (She is my mother.)",
      options: [
        { text: "{सा|sā}", correct: true, why: "Yes: she." },
        { text: "{सः|saḥ}", correct: false, why: "That is “he”." },
        { text: "{तत्|tat}", correct: false, why: "{तत्|tat} is for things, not people." },
      ],
    },
    {
      kind: "exercise", id: "q-goes", type: "tiles", reviewItem: true,
      prompt: "Say “She goes.”",
      tiles: ["{सा|sā}", "{गच्छति|gacchati}", "{सः|saḥ}", "{गच्छामि|gacchāmi}"],
      answer: ["{सा|sā}", "{गच्छति|gacchati}"],
      why: "she + goes.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each Sanskrit word with its meaning.",
      pairs: [["{सः|saḥ}", "he"], ["{सा|sā}", "she"], ["{अहं|ahaṃ}", "I"], ["{भवती|bhavatī}", "you (to a woman)"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{सः|saḥ} he · {सा|sā} she · {तत्|tat} that (thing). The verb is the same for he and she: -ति. Compare {अहं|ahaṃ} I → -मि.",
      example: { dev: "सः पठति। सा खादति।", iast: "saḥ paṭhati. sā khādati." },
    },
  ],
};
