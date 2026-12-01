import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 19,
  title: "Count to ten",
  concept: "numbers",
  teaser: "पञ्च, सप्त, नव, दश: do any of these sound like numbers you already know?",
  rhythm: "new",
  minutes: 7,
  prerequisites: [],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "Cardinal numbers 1 to 10, with the neuter forms for 1 to 4. अष्ट also appears as अष्टौ. A reviewer should check the forms",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Numbers and digits",
      body: [
        "Sanskrit is often written with **Devanagari digits**: १ २ ३ ४ ५ ६ ७ ८ ९, and ० for zero.",
        "Today you learn the words from one to ten. Several may sound familiar: {सप्त|sapta} and *seven*, {नव|nava} and *nine*.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "cards", title: "Meet the ten numbers", widget: "reveal-cards",
      prompt: "Tap each digit to see its Sanskrit word.", requiredInteractions: 10,
      cards: [
        { word: "१", parts: [{ text: "{एकम्|ekam}", meaning: "one" }], meaning: "1 · {एकम्|ekam}", use: "☝️ Counting one thing." },
        { word: "२", parts: [{ text: "{द्वे|dve}", meaning: "two" }], meaning: "2 · {द्वे|dve}", use: "👀 Like your two eyes." },
        { word: "३", parts: [{ text: "{त्रीणि|trīṇi}", meaning: "three" }], meaning: "3 · {त्रीणि|trīṇi}", use: "🔺 Like the sides of a triangle." },
        { word: "४", parts: [{ text: "{चत्वारि|catvāri}", meaning: "four" }], meaning: "4 · {चत्वारि|catvāri}", use: "🍀 Like a four-leaf clover." },
        { word: "५", parts: [{ text: "{पञ्च|pañca}", meaning: "five" }], meaning: "5 · {पञ्च|pañca}", use: "🖐️ Like the fingers of one hand." },
        { word: "६", parts: [{ text: "{षट्|ṣaṭ}", meaning: "six" }], meaning: "6 · {षट्|ṣaṭ}", use: "🎲 The highest face of a die." },
        { word: "७", parts: [{ text: "{सप्त|sapta}", meaning: "seven" }], meaning: "7 · {सप्त|sapta}", use: "🌈 The colours of the rainbow." },
        { word: "८", parts: [{ text: "{अष्ट|aṣṭa}", meaning: "eight" }], meaning: "8 · {अष्ट|aṣṭa}", use: "🕷️ The legs of a spider." },
        { word: "९", parts: [{ text: "{नव|nava}", meaning: "nine" }], meaning: "9 · {नव|nava}", use: "🪐 As in the nine grahas." },
        { word: "१०", parts: [{ text: "{दश|daśa}", meaning: "ten" }], meaning: "10 · {दश|daśa}", use: "🙌 The fingers of both hands." },
      ],
    },
    {
      kind: "demo", id: "game", title: "Number game", widget: "number-game",
      prompt: "Count the pictures or read the digit, then pick the Sanskrit word. Solve six.", requiredInteractions: 6,
    },
    {
      kind: "explain", id: "forms", title: "A note on one to four",
      body: "The words for **one to four** change with the kind of word being counted. The forms here are the **neuter** ones, used with words like those for fruit and book.",
      callout: { tone: "caution", text: "Counting objects in a full sentence has more rules. For now, we count with the number words alone." },
    },
    {
      kind: "exercise", id: "q-hand", type: "choice", guided: true,
      prompt: "🖐️ How many fingers are on one hand?",
      hint: "It begins with pa.",
      options: [
        { text: "{पञ्च|pañca}", correct: true, why: "Yes: five." },
        { text: "{षट्|ṣaṭ}", correct: false, why: "That is six." },
        { text: "{दश|daśa}", correct: false, why: "That is ten: both hands." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each digit with its word.",
      pairs: [["२", "{द्वे|dve}"], ["४", "{चत्वारि|catvāri}"], ["६", "{षट्|ṣaṭ}"], ["८", "{अष्ट|aṣṭa}"], ["१०", "{दश|daśa}"]],
    },
    {
      kind: "exercise", id: "q-order", type: "tiles", reviewItem: true,
      prompt: "Count from one to five, in order.",
      tiles: ["{एकम्|ekam}", "{द्वे|dve}", "{त्रीणि|trīṇi}", "{चत्वारि|catvāri}", "{पञ्च|pañca}", "{सप्त|sapta}"],
      answer: ["{एकम्|ekam}", "{द्वे|dve}", "{त्रीणि|trīṇi}", "{चत्वारि|catvāri}", "{पञ्च|pañca}"],
      why: "ekam, dve, trīṇi, catvāri, pañca.",
    },
    {
      kind: "exercise", id: "q-sum", type: "choice",
      prompt: "{त्रीणि|trīṇi} + {चत्वारि|catvāri} = ?",
      options: [
        { text: "{सप्त|sapta}", correct: true, why: "Yes: 3 + 4 = 7." },
        { text: "{षट्|ṣaṭ}", correct: false, why: "That is 6. Add three and four again." },
        { text: "{नव|nava}", correct: false, why: "That is 9." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "१ {एकम्|ekam} · २ {द्वे|dve} · ३ {त्रीणि|trīṇi} · ४ {चत्वारि|catvāri} · ५ {पञ्च|pañca} · ६ {षट्|ṣaṭ} · ७ {सप्त|sapta} · ८ {अष्ट|aṣṭa} · ९ {नव|nava} · १० {दश|daśa}",
    },
  ],
};
