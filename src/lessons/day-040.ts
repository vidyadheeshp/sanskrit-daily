import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 40,
  title: "Family game day",
  concept: "family",
  teaser: "👨 👩 👨‍🦱 👧 Match, guess and rebuild the family. How many can you name without looking back?",
  rhythm: "recognize",
  minutes: 6,
  prerequisites: [36, 37, 38],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Recognition practice for the family words and the question words of lessons 36 to 38"],
  steps: [
    {
      kind: "explain", id: "hook", title: "A day for play",
      body: "No new words today. Match the faces, solve two riddles, then rebuild a few sentences.",
    },
    {
      kind: "demo", id: "memory", title: "Find the pairs", widget: "memory",
      prompt: "Flip two cards at a time. Match each picture with its word.", requiredInteractions: 6,
      pairs: [
        ["👨", "{पिता|pitā}"],
        ["👩", "{माता|mātā}"],
        ["👨‍🦱", "{भ्राता|bhrātā}"],
        ["👧", "{भगिनी|bhaginī}"],
        ["👦", "{पुत्रः|putraḥ}"],
        ["👩‍🏫", "{शिक्षिका|śikṣikā}"],
      ],
    },
    {
      kind: "demo", id: "riddles", title: "Two riddles", widget: "riddle",
      prompt: "Who is it?", requiredInteractions: 2,
      riddles: [
        {
          clues: ["I am a man.", "I go to work every day.", "You are my child."],
          options: ["👨 {पिता|pitā}", "👨‍🦱 {भ्राता|bhrātā}", "👦 {पुत्रः|putraḥ}"],
          answer: "👨 {पिता|pitā}", why: "{पिता|pitā} is the father.",
        },
        {
          clues: ["I am a boy.", "You are my parents’ child, and so am I.", "We share toys."],
          options: ["👨‍🦱 {भ्राता|bhrātā}", "👨 {पिता|pitā}", "👧 {भगिनी|bhaginī}"],
          answer: "👨‍🦱 {भ्राता|bhrātā}", why: "{भ्राता|bhrātā} is the brother.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-mother", type: "choice", guided: true,
      prompt: "👩 Which word is “mother”?",
      hint: "It sounds like “Ma”: Mum, Mama.",
      options: [
        { text: "{माता|mātā}", correct: true, why: "Yes: mother." },
        { text: "{पिता|pitā}", correct: false, why: "That is father." },
        { text: "{भगिनी|bhaginī}", correct: false, why: "That is sister." },
      ],
    },
    {
      kind: "exercise", id: "q-odd", type: "choice", reviewItem: true,
      prompt: "🤔 Three of these are women or girls. Which one is not?",
      options: [
        { text: "{भ्राता|bhrātā}", correct: true, why: "Yes: a brother is a boy, even though the word ends in -ā." },
        { text: "{माता|mātā}", correct: false, why: "A mother is a woman." },
        { text: "{भगिनी|bhaginī}", correct: false, why: "A sister is a girl." },
        { text: "{शिक्षिका|śikṣikā}", correct: false, why: "A woman teacher." },
      ],
    },
    {
      kind: "exercise", id: "q-brother", type: "tiles", reviewItem: true,
      prompt: "Say “He is my brother.”",
      tiles: ["{सः|saḥ}", "{मम|mama}", "{भ्राता|bhrātā}", "{सा|sā}", "{भगिनी|bhaginī}"],
      answer: ["{सः|saḥ}", "{मम|mama}", "{भ्राता|bhrātā}"],
      why: "he + my + brother.",
    },
    {
      kind: "exercise", id: "q-questions", type: "match",
      prompt: "Match each question with who it asks about.",
      pairs: [
        ["{एषः कः|eṣaḥ kaḥ}?", "a man or boy"],
        ["{एषा का|eṣā kā}?", "a woman or girl"],
        ["{एतत् किम्|etat kim}?", "a thing"],
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{पिता|pitā} father · {माता|mātā} mother · {भ्राता|bhrātā} brother · {भगिनी|bhaginī} sister · {पुत्रः|putraḥ} son. {एषः कः|eṣaḥ kaḥ}? man · {एषा का|eṣā kā}? woman · {एतत् किम्|etat kim}? thing.",
      example: { dev: "सः मम भ्राता।", iast: "saḥ mama bhrātā." },
    },
  ],
};
