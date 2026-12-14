import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 30,
  title: "Breakfast with Rāma",
  concept: "daily-routine",
  teaser: "🥛🥭🍚 Breakfast is served. Flip the cards, find the pairs, and tell Rāma what you are eating.",
  rhythm: "build",
  minutes: 6,
  prerequisites: [6, 29],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["खादति / खादामि, दुग्धम् and अन्नम्, with the -ṃ ending of lesson 6. A reviewer should check"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Breakfast time",
      body: "Sītā and Rāma are hungry. One new action today: **{खादति|khādati}**, eats. “I eat” is {खादामि|khādāmi}. The food takes **-ṃ**, just like {जलं|jalaṃ}.",
    },
    {
      kind: "demo", id: "memory", title: "Find the pairs", widget: "memory",
      prompt: "Flip two cards at a time. Match each picture with its word.", requiredInteractions: 5,
      pairs: [
        ["🥛", "{दुग्धम्|dugdham}"],
        ["🍚", "{अन्नम्|annam}"],
        ["🥭", "{फलम्|phalam}"],
        ["💧", "{जलम्|jalam}"],
        ["😋", "{खादामि|khādāmi}"],
      ],
    },
    {
      kind: "demo", id: "table", title: "At the table", widget: "chat",
      prompt: "You are Sītā. Answer Rāma.", requiredInteractions: 2,
      turns: [
        {
          from: "Rāma", says: "{भवती किं खादति|bhavatī kiṃ khādati}?", english: "What are you eating?",
          replies: [
            { text: "{अहं फलं खादामि|ahaṃ phalaṃ khādāmi}", correct: true, why: "I am eating fruit." },
            { text: "{अहं फलं पिबामि|ahaṃ phalaṃ pibāmi}", correct: false, why: "You would be drinking the fruit!" },
            { text: "{अहं फलं खादति|ahaṃ phalaṃ khādati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
          ],
        },
        {
          from: "Rāma", says: "{भवती दुग्धं पिबति|bhavatī dugdhaṃ pibati}?", english: "Are you drinking milk?",
          replies: [
            { text: "{न, अहं जलं पिबामि|na, ahaṃ jalaṃ pibāmi}", correct: true, why: "No, I am drinking water." },
            { text: "{न, अहं जलं खादामि|na, ahaṃ jalaṃ khādāmi}", correct: false, why: "Water is for drinking: {पिबामि|pibāmi}." },
            { text: "{आम्, अहं दुग्धं खादामि|ām, ahaṃ dugdhaṃ khādāmi}", correct: false, why: "Milk is for drinking, not eating." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-milk", type: "choice", guided: true,
      prompt: "🥛 Which word is milk?",
      hint: "You may know “dugdha” or “doodh”.",
      options: [
        { text: "{दुग्धम्|dugdham}", correct: true, why: "Yes: milk." },
        { text: "{अन्नम्|annam}", correct: false, why: "That is rice or food." },
        { text: "{जलम्|jalam}", correct: false, why: "That is water." },
      ],
    },
    {
      kind: "exercise", id: "q-wrong", type: "choice", reviewItem: true,
      prompt: "🤔 One of these is silly. Which one?",
      options: [
        { text: "{अहं दुग्धं खादामि|ahaṃ dugdhaṃ khādāmi}", correct: true, why: "Yes: nobody eats milk. Say {पिबामि|pibāmi}." },
        { text: "{अहम् अन्नं खादामि|aham annaṃ khādāmi}", correct: false, why: "Eating food is fine." },
        { text: "{अहं जलं पिबामि|ahaṃ jalaṃ pibāmi}", correct: false, why: "Drinking water is fine." },
      ],
    },
    {
      kind: "exercise", id: "q-rama", type: "tiles", reviewItem: true,
      prompt: "Say “Rāma eats fruit.”",
      tiles: ["{रामः|rāmaḥ}", "{फलं|phalaṃ}", "{खादति|khādati}", "{खादामि|khādāmi}", "{पिबति|pibati}"],
      answer: ["{रामः|rāmaḥ}", "{फलं|phalaṃ}", "{खादति|khādati}"],
      why: "Rāma + fruit + eats. Rāma is “he”, so -ति.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each sentence with its meaning.",
      pairs: [
        ["{अहं दुग्धं पिबामि|ahaṃ dugdhaṃ pibāmi}", "I drink milk."],
        ["{अहम् अन्नं खादामि|aham annaṃ khādāmi}", "I eat rice."],
        ["{सीता फलं खादति|sītā phalaṃ khādati}", "Sītā eats fruit."],
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{खादति|khādati} eats · {खादामि|khādāmi} I eat · {दुग्धम्|dugdham} milk · {अन्नम्|annam} rice, food. The food takes -ṃ.",
      example: { dev: "अहं फलं खादामि।", iast: "ahaṃ phalaṃ khādāmi." },
    },
  ],
};
