import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 31,
  title: "On the way to school",
  concept: "daily-routine",
  teaser: "👀 Something big is standing on the road. Solve the riddles: what do Sītā and Rāma see?",
  rhythm: "challenge",
  minutes: 6,
  prerequisites: [6, 18, 30],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["पश्यति / पश्यामि and गजः, वृक्षः, शुनकः, मार्जारः. Masculine nouns here take the same -ṃ as in lesson 6. A reviewer should check"],
  steps: [
    {
      kind: "explain", id: "hook", title: "What do you see?",
      body: [
        "Sītā and Rāma walk to school: {विद्यालयं गच्छामः|vidyālayaṃ gacchāmaḥ}, “we go to school”.",
        "On the way, they look around. **{पश्यति|paśyati}** means sees; **{पश्यामि|paśyāmi}** means I see.",
      ].join("\n"),
      callout: { tone: "note", text: "{गच्छामः|gacchāmaḥ} is “we go”. You will meet “we” properly later." },
    },
    {
      kind: "demo", id: "riddles", title: "Riddles on the road", widget: "riddle",
      prompt: "Read a clue and guess. Need help? Ask for another clue.", requiredInteractions: 3,
      riddles: [
        {
          clues: ["I am very big and grey.", "My ears are like fans.", "I drink with my nose."],
          options: ["🐘 {गजः|gajaḥ}", "🐕 {शुनकः|śunakaḥ}", "🌳 {वृक्षः|vṛkṣaḥ}"],
          answer: "🐘 {गजः|gajaḥ}", why: "{गजः|gajaḥ} is an elephant.",
        },
        {
          clues: ["I never walk, but I grow.", "Birds live in my arms.", "I give shade."],
          options: ["🌳 {वृक्षः|vṛkṣaḥ}", "🐘 {गजः|gajaḥ}", "🐈 {मार्जारः|mārjāraḥ}"],
          answer: "🌳 {वृक्षः|vṛkṣaḥ}", why: "{वृक्षः|vṛkṣaḥ} is a tree.",
        },
        {
          clues: ["I have four legs and I love milk.", "I move without a sound.", "Mice run when they see me."],
          options: ["🐈 {मार्जारः|mārjāraḥ}", "🐕 {शुनकः|śunakaḥ}", "🐘 {गजः|gajaḥ}"],
          answer: "🐈 {मार्जारः|mārjāraḥ}", why: "{मार्जारः|mārjāraḥ} is a cat.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-dog", type: "choice", guided: true,
      prompt: "🐕 Which word is a dog?",
      hint: "It was one of the wrong answers in the riddles.",
      options: [
        { text: "{शुनकः|śunakaḥ}", correct: true, why: "Yes: dog." },
        { text: "{गजः|gajaḥ}", correct: false, why: "That is the elephant 🐘." },
        { text: "{मार्जारः|mārjāraḥ}", correct: false, why: "That is the cat 🐈." },
      ],
    },
    {
      kind: "exercise", id: "q-see", type: "choice", reviewItem: true,
      prompt: "🐘 How do you say “I see an elephant”?",
      options: [
        { text: "{अहं गजं पश्यामि|ahaṃ gajaṃ paśyāmi}", correct: true, why: "Yes: gaja takes -ṃ, and “I” takes -मि." },
        { text: "{अहं गजः पश्यामि|ahaṃ gajaḥ paśyāmi}", correct: false, why: "The thing you see takes -ṃ: {गजं|gajaṃ}." },
        { text: "{अहं गजं पश्यति|ahaṃ gajaṃ paśyati}", correct: false, why: "With {अहं|ahaṃ} use {पश्यामि|paśyāmi}." },
      ],
    },
    {
      kind: "exercise", id: "q-tree", type: "tiles", reviewItem: true,
      prompt: "Say “Sītā sees a tree.”",
      tiles: ["{सीता|sītā}", "{वृक्षं|vṛkṣaṃ}", "{पश्यति|paśyati}", "{पश्यामि|paśyāmi}", "{मार्जारं|mārjāraṃ}"],
      answer: ["{सीता|sītā}", "{वृक्षं|vṛkṣaṃ}", "{पश्यति|paśyati}"],
      why: "Sītā + tree (with -ṃ) + sees.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["🐘", "{गजः|gajaḥ}"], ["🌳", "{वृक्षः|vṛkṣaḥ}"], ["🐈", "{मार्जारः|mārjāraḥ}"], ["🐕", "{शुनकः|śunakaḥ}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{पश्यामि|paśyāmi} I see · {गजः|gajaḥ} elephant · {वृक्षः|vṛkṣaḥ} tree · {मार्जारः|mārjāraḥ} cat · {शुनकः|śunakaḥ} dog. What you see takes -ṃ.",
      example: { dev: "अहं गजं पश्यामि।", iast: "ahaṃ gajaṃ paśyāmi." },
    },
  ],
};
