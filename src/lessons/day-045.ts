import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 45,
  title: "Colours of the town",
  concept: "colours",
  teaser: "🔴 🟡 🔵 🟢 ⚪ A red flower, a green leaf, white milk. Can you paint the town in Sanskrit?",
  rhythm: "new",
  minutes: 6,
  prerequisites: [15, 44],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "रक्त, पीत, नील, हरित, श्वेत as describing words before neuter nouns (रक्तं पुष्पम्, पीतं फलम्, नीलं कमलम्, हरितं पत्रम्, श्वेतं दुग्धम्). With other kinds of noun the ending changes; that is left for later. A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Describing words come first",
      body: [
        "To say “a red flower”, put the colour first: **{रक्तं पुष्पम्|raktaṃ puṣpam}**. Both words end in -म्, because {पुष्पम्|puṣpam} is a neuter word from Lesson 15.",
        "Five colours today: {रक्तम्|raktam} red, {पीतम्|pītam} yellow, {नीलम्|nīlam} blue, {हरितम्|haritam} green and {श्वेतम्|śvetam} white.",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "These colour words end in -म् here because the things (flower, fruit, lotus, leaf, milk) are neuter. With a man or a woman the ending changes, and you will meet that later. Before a consonant the -म् is written as a dot: {रक्तं पुष्पम्|raktaṃ puṣpam}.",
      },
    },
    {
      kind: "demo", id: "colours", title: "Five colours", widget: "reveal-cards",
      prompt: "Tap each colour to see the sentence.", requiredInteractions: 5,
      cards: [
        { word: "🔴 {रक्तम्|raktam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{रक्तं|raktaṃ}", meaning: "red" }, { text: "{पुष्पम्|puṣpam}", meaning: "flower" }], meaning: "This is a red flower.", use: "Colour first, then the thing." },
        { word: "🟡 {पीतम्|pītam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{पीतं|pītaṃ}", meaning: "yellow" }, { text: "{फलम्|phalam}", meaning: "fruit" }], meaning: "This is a yellow fruit.", use: "Think of a ripe mango." },
        { word: "🔵 {नीलम्|nīlam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{नीलं|nīlaṃ}", meaning: "blue" }, { text: "{कमलम्|kamalam}", meaning: "lotus" }], meaning: "This is a blue lotus.", use: "A blue lotus is a famous flower in poetry." },
        { word: "🟢 {हरितम्|haritam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{हरितं|haritaṃ}", meaning: "green" }, { text: "{पत्रम्|patram}", meaning: "leaf" }], meaning: "This is a green leaf.", use: "Fresh leaves are green." },
        { word: "⚪ {श्वेतम्|śvetam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{श्वेतं|śvetaṃ}", meaning: "white" }, { text: "{दुग्धम्|dugdham}", meaning: "milk" }], meaning: "This is white milk.", use: "Milk from the shop." },
      ],
    },
    {
      kind: "demo", id: "chat", title: "What colour?", widget: "chat",
      prompt: "You are Sītā. Rāma points at things in the garden.", requiredInteractions: 2,
      turns: [
        {
          from: "Rāma", says: "{एतत् किम्|etat kim}? (a green leaf)", english: "What is this?",
          replies: [
            { text: "{एतत् हरितं पत्रम्|etat haritaṃ patram}", correct: true, why: "This is a green leaf." },
            { text: "{एतत् रक्तं पत्रम्|etat raktaṃ patram}", correct: false, why: "{रक्तम्|raktam} is red. The leaf is green." },
            { text: "{एतत् हरितं दुग्धम्|etat haritaṃ dugdham}", correct: false, why: "That says “green milk”." },
          ],
        },
        {
          from: "Rāma", says: "{एतत् किम्|etat kim}? (a red flower)", english: "What is this?",
          replies: [
            { text: "{एतत् रक्तं पुष्पम्|etat raktaṃ puṣpam}", correct: true, why: "This is a red flower." },
            { text: "{एतत् नीलं पुष्पम्|etat nīlaṃ puṣpam}", correct: false, why: "{नीलम्|nīlam} is blue. The flower is red." },
            { text: "{एषः रक्तं पुष्पम्|eṣaḥ raktaṃ puṣpam}", correct: false, why: "{एषः|eṣaḥ} is for a man. A flower is a thing: {एतत्|etat}." },
          ],
        },
      ],
    },
    {
      kind: "demo", id: "riddles", title: "What am I?", widget: "riddle",
      prompt: "Read a clue and guess. Need help? Ask for another clue.", requiredInteractions: 2,
      riddles: [
        {
          clues: ["You drink me.", "I am white.", "I come from the cow."],
          options: ["{श्वेतं दुग्धम्|śvetaṃ dugdham}", "{हरितं दुग्धम्|haritaṃ dugdham}", "{श्वेतं पत्रम्|śvetaṃ patram}"],
          answer: "{श्वेतं दुग्धम्|śvetaṃ dugdham}", why: "White milk.",
        },
        {
          clues: ["I grow on a tree.", "I am green.", "The wind makes me dance."],
          options: ["{हरितं पत्रम्|haritaṃ patram}", "{रक्तं पत्रम्|raktaṃ patram}", "{हरितं फलम्|haritaṃ phalam}"],
          answer: "{हरितं पत्रम्|haritaṃ patram}", why: "A green leaf.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-red", type: "choice", guided: true,
      prompt: "🔴 How do you say “a red flower”?",
      hint: "The colour comes first, then the thing.",
      options: [
        { text: "{रक्तं पुष्पम्|raktaṃ puṣpam}", correct: true, why: "Yes: red + flower." },
        { text: "{नीलं पुष्पम्|nīlaṃ puṣpam}", correct: false, why: "That is a blue flower." },
        { text: "{रक्तं फलम्|raktaṃ phalam}", correct: false, why: "That is a red fruit." },
      ],
    },
    {
      kind: "exercise", id: "q-lotus", type: "choice", reviewItem: true,
      prompt: "What does {नीलं कमलम्|nīlaṃ kamalam} mean?",
      options: [
        { text: "a blue lotus", correct: true, why: "Yes: blue + lotus." },
        { text: "a white lotus", correct: false, why: "{श्वेतम्|śvetam} is white. This word is {नीलम्|nīlam}." },
        { text: "a yellow lotus", correct: false, why: "{पीतम्|pītam} is yellow." },
      ],
    },
    {
      kind: "exercise", id: "q-leaf", type: "tiles", reviewItem: true,
      prompt: "Say “This is a green leaf.”",
      tiles: ["{एतत्|etat}", "{हरितं|haritaṃ}", "{पत्रम्|patram}", "{रक्तं|raktaṃ}", "{किम्|kim}"],
      answer: ["{एतत्|etat}", "{हरितं|haritaṃ}", "{पत्रम्|patram}"],
      why: "this + green + leaf.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each colour with its word.",
      pairs: [["🔴", "{रक्तम्|raktam}"], ["🟡", "{पीतम्|pītam}"], ["🔵", "{नीलम्|nīlam}"], ["🟢", "{हरितम्|haritam}"], ["⚪", "{श्वेतम्|śvetam}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "Colour first, then the thing: {रक्तं पुष्पम्|raktaṃ puṣpam} red flower · {पीतं फलम्|pītaṃ phalam} yellow fruit · {नीलं कमलम्|nīlaṃ kamalam} blue lotus · {हरितं पत्रम्|haritaṃ patram} green leaf · {श्वेतं दुग्धम्|śvetaṃ dugdham} white milk.",
      example: { dev: "एतत् रक्तं पुष्पम्।", iast: "etat raktaṃ puṣpam." },
    },
  ],
};
