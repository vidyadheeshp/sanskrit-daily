import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 18,
  title: "Where are you going?",
  concept: "asking-where",
  teaser: "भवान् कुत्र गच्छति? You already know most of this. Can you answer?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [3, 6, 17],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["गच्छति / गच्छामि from week 1, with destinations taking -ṃ"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Put it together",
      body: [
        "{भवान् कुत्र गच्छति|bhavān kutra gacchati}? means **“Where are you going?”** To a woman: {भवती कुत्र गच्छति|bhavatī kutra gacchati}?",
        "To answer, use the pattern from week 1: {अहं|ahaṃ} + the place with **-ṃ** + {गच्छामि|gacchāmi}.",
        "The place changes a little: {गृहम्|gṛham} → {गृहं|gṛhaṃ}, {विद्यालयः|vidyālayaḥ} → {विद्यालयं|vidyālayaṃ}.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "places", title: "Three places to go", widget: "reveal-cards",
      prompt: "Tap each place to see the full answer.", requiredInteractions: 3,
      cards: [
        { word: "🏠 {गृहम्|gṛham}", parts: [{ text: "{अहं|ahaṃ}", meaning: "I" }, { text: "{गृहं|gṛhaṃ}", meaning: "home" }, { text: "{गच्छामि|gacchāmi}", meaning: "I go" }], meaning: "I am going home.", use: "At the end of the day." },
        { word: "🏫 {विद्यालयः|vidyālayaḥ}", parts: [{ text: "{अहं|ahaṃ}", meaning: "I" }, { text: "{विद्यालयं|vidyālayaṃ}", meaning: "to school" }, { text: "{गच्छामि|gacchāmi}", meaning: "I go" }], meaning: "I am going to school.", use: "{विद्या|vidyā} (knowledge) + {आलय|ālaya} (home): a home of learning." },
        { word: "🛕 {देवालयः|devālayaḥ}", parts: [{ text: "{अहं|ahaṃ}", meaning: "I" }, { text: "{देवालयं|devālayaṃ}", meaning: "to the temple" }, { text: "{गच्छामि|gacchāmi}", meaning: "I go" }], meaning: "I am going to the temple.", use: "You met this one in week 1." },
      ],
    },
    {
      kind: "demo", id: "chat", title: "On the road", widget: "chat",
      prompt: "A neighbour asks where you are going. Answer.", requiredInteractions: 2,
      turns: [
        {
          from: "Neighbour", says: "{भवान् कुत्र गच्छति|bhavān kutra gacchati}?", english: "Where are you going?",
          replies: [
            { text: "{अहं विद्यालयं गच्छामि|ahaṃ vidyālayaṃ gacchāmi}", correct: true, why: "I am going to school." },
            { text: "{अहं विद्यालयं गच्छति|ahaṃ vidyālayaṃ gacchati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि, not -ति." },
            { text: "{भवान् विद्यालयं गच्छामि|bhavān vidyālayaṃ gacchāmi}", correct: false, why: "{भवान्|bhavān} is “you”. You are speaking about yourself." },
          ],
        },
        {
          from: "Neighbour", says: "{भवान् कुत्र गच्छति|bhavān kutra gacchati}? (later in the day)", english: "Where are you going now?",
          replies: [
            { text: "{अहं देवालयं गच्छामि|ahaṃ devālayaṃ gacchāmi}", correct: true, why: "I am going to the temple." },
            { text: "{अहं देवालयः गच्छामि|ahaṃ devālayaḥ gacchāmi}", correct: false, why: "The place needs -ṃ: {देवालयं|devālayaṃ}." },
            { text: "{कुत्र देवालयं गच्छामि|kutra devālayaṃ gacchāmi}", correct: false, why: "{कुत्र|kutra} asks “where”. It is for the question, not the answer." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-ask", type: "tiles", guided: true,
      prompt: "Ask a man “Where are you going?”",
      hint: "you + where + go. With “you”, the verb ends in -ति.",
      tiles: ["{भवान्|bhavān}", "{कुत्र|kutra}", "{गच्छति|gacchati}", "{गच्छामि|gacchāmi}", "{किं|kiṃ}"],
      answer: ["{भवान्|bhavān}", "{कुत्र|kutra}", "{गच्छति|gacchati}"],
      why: "bhavān kutra gacchati.",
    },
    {
      kind: "exercise", id: "q-home", type: "tiles", reviewItem: true,
      prompt: "Answer “I am going home.”",
      tiles: ["{अहं|ahaṃ}", "{गृहं|gṛhaṃ}", "{गच्छामि|gacchāmi}", "{गच्छति|gacchati}", "{कुत्र|kutra}"],
      answer: ["{अहं|ahaṃ}", "{गृहं|gṛhaṃ}", "{गच्छामि|gacchāmi}"],
      why: "I + home (with -ṃ) + I go.",
    },
    {
      kind: "exercise", id: "q-woman", type: "choice", reviewItem: true,
      prompt: "How do you ask a woman where she is going?",
      options: [
        { text: "{भवती कुत्र गच्छति|bhavatī kutra gacchati}", correct: true, why: "Yes: bhavatī, with the -ti verb." },
        { text: "{भवती कुत्र गच्छामि|bhavatī kutra gacchāmi}", correct: false, why: "-मि is only for “I”." },
        { text: "{भवान् कुत्र गच्छति|bhavān kutra gacchati}", correct: false, why: "{भवान्|bhavān} is for a man." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each answer with its meaning.",
      pairs: [
        ["{अहं गृहं गच्छामि|ahaṃ gṛhaṃ gacchāmi}", "I am going home."],
        ["{अहं विद्यालयं गच्छामि|ahaṃ vidyālayaṃ gacchāmi}", "I am going to school."],
        ["{अहं देवालयं गच्छामि|ahaṃ devālayaṃ gacchāmi}", "I am going to the temple."],
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "**{भवान् कुत्र गच्छति|bhavān kutra gacchati}?** Answer: {अहं|ahaṃ} + place with -ṃ + {गच्छामि|gacchāmi}.",
      example: { dev: "भवान् कुत्र गच्छति? अहं गृहं गच्छामि।", iast: "bhavān kutra gacchati? ahaṃ gṛhaṃ gacchāmi." },
    },
  ],
};
