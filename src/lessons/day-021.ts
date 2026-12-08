import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 21,
  title: "Week 3 review: things, places and numbers",
  concept: "review-week-3",
  teaser: "Name it, find it, count it. How much of this week can you use already?",
  rhythm: "review",
  minutes: 6,
  prerequisites: [18, 20],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Material from lessons 15 to 20"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Use it all",
      body: "This week you learned to name things, ask where they are, and count. Today mixes all three. Nothing is new.",
    },
    {
      kind: "demo", id: "game", title: "One more round", widget: "number-game",
      prompt: "Solve five number rounds.", requiredInteractions: 5,
    },
    {
      kind: "exercise", id: "q-what", type: "choice", guided: true,
      prompt: "Someone points far away and asks {तत् किम्|tat kim}? It is a flower.",
      hint: "Answer with “that”.",
      options: [
        { text: "{तत् पुष्पम्|tat puṣpam}", correct: true, why: "Yes: That is a flower." },
        { text: "{तत् पात्रम्|tat pātram}", correct: false, why: "That says it is a vessel." },
        { text: "{तत् कुत्र|tat kutra}", correct: false, why: "That asks where." },
      ],
    },
    {
      kind: "exercise", id: "q-words", type: "match", reviewItem: true,
      prompt: "Match each word with its meaning.",
      pairs: [["{कुत्र|kutra}", "where?"], ["{सर्वत्र|sarvatra}", "everywhere"], ["{फलम्|phalam}", "fruit"], ["{गृहम्|gṛham}", "home"], ["{सप्त|sapta}", "seven"]],
    },
    {
      kind: "exercise", id: "q-school", type: "tiles", reviewItem: true,
      prompt: "Say “I am going to school.”",
      tiles: ["{अहं|ahaṃ}", "{विद्यालयं|vidyālayaṃ}", "{गच्छामि|gacchāmi}", "{गच्छति|gacchati}", "{तत्र|tatra}"],
      answer: ["{अहं|ahaṃ}", "{विद्यालयं|vidyālayaṃ}", "{गच्छामि|gacchāmi}"],
      why: "I + to school + I go.",
    },
    {
      kind: "exercise", id: "q-yatra", type: "choice", reviewItem: true,
      prompt: "Which word completes this? ___ {धूमः|dhūmaḥ} {तत्र|tatra} {अग्निः|agniḥ} (Where there is smoke, there is fire.)",
      options: [
        { text: "{यत्र|yatra}", correct: true, why: "Yes: yatra opens the first half and tatra answers it." },
        { text: "{कुत्र|kutra}", correct: false, why: "That one asks a question: “where?”" },
        { text: "{अन्यत्र|anyatra}", correct: false, why: "That means “elsewhere”." },
      ],
    },
    {
      kind: "exercise", id: "q-big", type: "choice",
      prompt: "Which is the largest?",
      options: [
        { text: "{लक्षम्|lakṣam}", correct: true, why: "Yes: a lakh is larger than the other two." },
        { text: "{सहस्रम्|sahasram}", correct: false, why: "That is 1,000." },
        { text: "{शतम्|śatam}", correct: false, why: "That is 100." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "Name it ({एतत्|etat} / {तत्|tat}), find it ({कुत्र|kutra} / {अत्र|atra} / {तत्र|tatra} / {अन्यत्र|anyatra} / {सर्वत्र|sarvatra} / {यत्र|yatra}), count it ({एकम्|ekam} to {दश|daśa}).",
      example: { dev: "पुस्तकं कुत्र? पुस्तकं तत्र।", iast: "pustakaṃ kutra? pustakaṃ tatra." },
    },
  ],
};
