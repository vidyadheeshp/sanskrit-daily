import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 26,
  title: "Count your body",
  concept: "body-parts",
  teaser: "How many fingers? How many eyes? Answer in Sanskrit, using the numbers from last week.",
  rhythm: "build",
  minutes: 6,
  prerequisites: [19, 24],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "Number words used alone as answers, as in lesson 19, to avoid number agreement for now. अङ्गुलिः (finger) is new; a reviewer should check it",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Numbers meet the body",
      body: [
        "You can count to ten in Sanskrit, and you know words for your body. Today you put them together.",
        "One new word: {अङ्गुलिः|aṅguliḥ}, a **finger** ☝️.",
      ].join("\n"),
      callout: { tone: "caution", text: "In a full sentence, the number and the noun change form together. Here we answer with the number alone, using the neuter forms from lesson 19, even though some of these body words are masculine or feminine." },
    },
    {
      kind: "demo", id: "game", title: "Warm-up count", widget: "number-game",
      prompt: "Solve four rounds to warm up your numbers.", requiredInteractions: 4,
    },
    {
      kind: "exercise", id: "q-fingers", type: "choice", guided: true,
      prompt: "✋ How many fingers ({अङ्गुलिः|aṅguliḥ}) on one hand ({हस्तः|hastaḥ})?",
      hint: "Count them: you learned this number in lesson 19.",
      options: [
        { text: "{पञ्च|pañca}", correct: true, why: "Yes: five." },
        { text: "{चत्वारि|catvāri}", correct: false, why: "That is four. Count the thumb too." },
        { text: "{दश|daśa}", correct: false, why: "That is both hands together." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each question with the right number.",
      pairs: [
        ["👁️ How many eyes?", "{द्वे|dve}"],
        ["👃 How many noses?", "{एकम्|ekam}"],
        ["🙌 Fingers on both hands?", "{दश|daśa}"],
        ["🦶 Toes on one foot?", "{पञ्च|pañca}"],
      ],
    },
    {
      kind: "exercise", id: "q-ears", type: "choice", reviewItem: true,
      prompt: "👂 + 👂 How many ears ({कर्णः|karṇaḥ})?",
      options: [
        { text: "{द्वे|dve}", correct: true, why: "Yes: two." },
        { text: "{त्रीणि|trīṇi}", correct: false, why: "That is three." },
        { text: "{एकम्|ekam}", correct: false, why: "That is one." },
      ],
    },
    {
      kind: "exercise", id: "q-sum", type: "choice",
      prompt: "Your fingers on one hand, plus your two eyes. How many is that?",
      options: [
        { text: "{सप्त|sapta}", correct: true, why: "Yes: 5 + 2 = 7." },
        { text: "{षट्|ṣaṭ}", correct: false, why: "That is 6. Try 5 + 2 again." },
        { text: "{अष्ट|aṣṭa}", correct: false, why: "That is 8." },
      ],
    },
    {
      kind: "exercise", id: "q-finger", type: "tiles",
      prompt: "Say “my finger”.",
      tiles: ["{मम|mama}", "{अङ्गुलिः|aṅguliḥ}", "{हस्तः|hastaḥ}", "{पञ्च|pañca}"],
      answer: ["{मम|mama}", "{अङ्गुलिः|aṅguliḥ}"],
      why: "mama (my) + aṅguliḥ (finger).",
    },
    {
      kind: "recap", id: "recap",
      rule: "{अङ्गुलिः|aṅguliḥ} finger. One hand: {पञ्च|pañca} fingers · both hands: {दश|daśa} · eyes and ears: {द्वे|dve} each (neuter form).",
      example: { dev: "मम अङ्गुलिः।", iast: "mama aṅguliḥ." },
    },
  ],
};
