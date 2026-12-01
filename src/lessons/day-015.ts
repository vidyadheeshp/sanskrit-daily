import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 15,
  title: "Naming things: एतत् किम्?",
  concept: "naming-things",
  teaser: "Point at a book and ask in two words: एतत् किम्? Can you guess what it means?",
  rhythm: "new",
  minutes: 5,
  prerequisites: [2],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "Everyday neuter nouns with the neuter pronoun एतत्. Nouns were chosen so that एतत् stays unchanged before them; a reviewer should check each word and gloss",
  ],
  steps: [
    {
      kind: "explain",
      id: "hook",
      title: "Point and ask",
      body: [
        "Pick up anything near you and ask: {एतत् किम्|etat kim}? That means **“What is this?”**",
        "{एतत्|etat} is “this” and {किम्|kim} is “what”. As in week 1, there is no word for “is”.",
      ].join("\n"),
    },
    {
      kind: "demo",
      id: "things",
      title: "Six things around you",
      widget: "reveal-cards",
      prompt: "Tap each thing to see how you would point it out.",
      requiredInteractions: 6,
      cards: [
        { word: "📘 {पुस्तकम्|pustakam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{पुस्तकम्|pustakam}", meaning: "book" }], meaning: "This is a book.", use: "You met this word when you learned to say you read." },
        { word: "🥭 {फलम्|phalam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{फलम्|phalam}", meaning: "fruit" }], meaning: "This is a fruit.", use: "Any fruit at all." },
        { word: "🌸 {पुष्पम्|puṣpam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{पुष्पम्|puṣpam}", meaning: "flower" }], meaning: "This is a flower.", use: "In the garden or at the temple." },
        { word: "🍲 {पात्रम्|pātram}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{पात्रम्|pātram}", meaning: "pot or vessel" }], meaning: "This is a vessel.", use: "For a pot, bowl or other container." },
        { word: "🍃 {पत्रम्|patram}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{पत्रम्|patram}", meaning: "leaf; also a letter" }], meaning: "This is a leaf.", use: "Compare it with pātram: only the first vowel is different." },
        { word: "🪷 {कमलम्|kamalam}", parts: [{ text: "{एतत्|etat}", meaning: "this" }, { text: "{कमलम्|kamalam}", meaning: "lotus" }], meaning: "This is a lotus.", use: "A very common word in poetry and in names." },
      ],
    },
    {
      kind: "explain",
      id: "ending",
      title: "About the ending -म्",
      body: "All six words end in **-म्**. It’s the same ending you met in lesson 6 as the dot **-ṃ**, written in full here because it comes at the end. In lesson 6 it marked the thing an action lands on. Here nothing happens to the book. Words of this group (called **neuter**) simply look the same in both uses.",
      callout: { tone: "caution", text: "Not every Sanskrit noun is neuter. Other nouns use a different word for “this”. We start with neuter ones only." },
    },
    {
      kind: "exercise", id: "q-ask", type: "choice", guided: true,
      prompt: "How do you ask “What is this?”",
      hint: "“This” comes first, then “what”.",
      options: [
        { text: "{एतत् किम्|etat kim}", correct: true, why: "Yes: this + what." },
        { text: "{मम नाम|mama nāma}", correct: false, why: "That means “my name”." },
        { text: "{एतत् फलम्|etat phalam}", correct: false, why: "That is an answer: “This is a fruit.”" },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each word with its meaning.",
      pairs: [
        ["{पुस्तकम्|pustakam}", "book"],
        ["{फलम्|phalam}", "fruit"],
        ["{पुष्पम्|puṣpam}", "flower"],
        ["{पात्रम्|pātram}", "vessel"],
        ["{कमलम्|kamalam}", "lotus"],
      ],
    },
    {
      kind: "exercise", id: "q-build", type: "tiles", reviewItem: true,
      prompt: "🌸 Answer {एतत् किम्|etat kim}? with “This is a flower.”",
      tiles: ["{एतत्|etat}", "{पुष्पम्|puṣpam}", "{किम्|kim}", "{अस्ति|asti}"],
      answer: ["{एतत्|etat}", "{पुष्पम्|puṣpam}"],
      why: "this + flower. No word for “is” is needed.",
    },
    {
      kind: "exercise", id: "q-leaf", type: "choice",
      prompt: "Which word means “leaf”?",
      options: [
        { text: "{पात्रम्|pātram}", correct: false, why: "With a long ā it is a vessel." },
        { text: "{पत्रम्|patram}", correct: true, why: "Yes. Short a: leaf. Long ā: vessel." },
        { text: "{फलम्|phalam}", correct: false, why: "That is a fruit." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "**{एतत् किम्|etat kim}?** What is this? Answer with {एतत्|etat} and the thing: {एतत् पुस्तकम्|etat pustakam}.",
      example: { dev: "एतत् किम्? एतत् फलम्।", iast: "etat kim? etat phalam." },
    },
  ],
};
