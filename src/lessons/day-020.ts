import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 20,
  title: "Number games and big numbers",
  concept: "numbers",
  teaser: "What is a सहस्रम्? And how big is a कोटिः? Play with numbers all the way to a crore.",
  rhythm: "challenge",
  minutes: 7,
  prerequisites: [19],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "Names for powers of ten. Names for large numbers, especially beyond a crore, differ between texts; a reviewer should check these",
  ],
  steps: [
    {
      kind: "demo", id: "game", title: "Warm-up game", widget: "number-game",
      prompt: "Solve eight rounds: count the pictures or read the digit.", requiredInteractions: 8,
    },
    {
      kind: "explain", id: "zero", title: "Zero and bigger digits",
      body: [
        "Zero is {शून्यम्|śūnyam}, written **०**.",
        "Digits work as you expect: **२५** is 25, and **१०८** is 108.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "big", title: "Big numbers", widget: "reveal-cards",
      prompt: "Tap each number to find its name.", requiredInteractions: 5,
      cards: [
        { word: "१००", parts: [{ text: "{शतम्|śatam}", meaning: "hundred" }], meaning: "100", use: "A {शतकम्|śatakam} is a set of a hundred, such as a hundred verses." },
        { word: "१,०००", parts: [{ text: "{सहस्रम्|sahasram}", meaning: "thousand" }], meaning: "1,000", use: "As in a list of a thousand names." },
        { word: "१०,०००", parts: [{ text: "{अयुतम्|ayutam}", meaning: "ten thousand" }], meaning: "10,000", use: "Mostly found in older texts." },
        { word: "१,००,०००", parts: [{ text: "{लक्षम्|lakṣam}", meaning: "a lakh" }], meaning: "1,00,000", use: "The source of the everyday word “lakh”." },
        { word: "१,००,००,०००", parts: [{ text: "{कोटिः|koṭiḥ}", meaning: "a crore" }], meaning: "1,00,00,000", use: "Related to the Kannada word ಕೋಟಿ (kōṭi), a crore." },
      ],
    },
    {
      kind: "exercise", id: "q-hundred", type: "choice", guided: true,
      prompt: "Which word means a hundred?",
      hint: "It starts with śa.",
      options: [
        { text: "{शतम्|śatam}", correct: true, why: "Yes: 100." },
        { text: "{दश|daśa}", correct: false, why: "That is ten." },
        { text: "{शून्यम्|śūnyam}", correct: false, why: "That is zero." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each name with its number.",
      pairs: [
        ["{शतम्|śatam}", "100"],
        ["{सहस्रम्|sahasram}", "1,000"],
        ["{अयुतम्|ayutam}", "10,000"],
        ["{लक्षम्|lakṣam}", "1,00,000"],
        ["{कोटिः|koṭiḥ}", "1,00,00,000"],
      ],
    },
    {
      kind: "exercise", id: "q-ladder", type: "tiles", reviewItem: true,
      prompt: "Build the ladder from smallest to largest.",
      tiles: ["{दश|daśa}", "{शतम्|śatam}", "{सहस्रम्|sahasram}", "{लक्षम्|lakṣam}", "{कोटिः|koṭiḥ}", "{शून्यम्|śūnyam}"],
      answer: ["{दश|daśa}", "{शतम्|śatam}", "{सहस्रम्|sahasram}", "{लक्षम्|lakṣam}", "{कोटिः|koṭiḥ}"],
      why: "10, 100, 1,000, 1,00,000, 1,00,00,000. Zero does not belong on this ladder.",
    },
    {
      kind: "exercise", id: "q-digits", type: "choice",
      prompt: "What number is **१०८**?",
      options: [
        { text: "108", correct: true, why: "Yes: १ ० ८." },
        { text: "180", correct: false, why: "Look at the order: the zero is in the middle." },
        { text: "109", correct: false, why: "The last digit is ८, which is eight." },
      ],
    },
    {
      kind: "exercise", id: "q-times", type: "choice",
      prompt: "{दश|daśa} × {शतम्|śatam} = ?",
      options: [
        { text: "{सहस्रम्|sahasram}", correct: true, why: "Yes: 10 × 100 = 1,000." },
        { text: "{अयुतम्|ayutam}", correct: false, why: "That is 10,000." },
        { text: "{लक्षम्|lakṣam}", correct: false, why: "That is 1,00,000." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{शून्यम्|śūnyam} 0 · {शतम्|śatam} 100 · {सहस्रम्|sahasram} 1,000 · {अयुतम्|ayutam} 10,000 · {लक्षम्|lakṣam} 1 lakh · {कोटिः|koṭiḥ} 1 crore",
    },
  ],
};
