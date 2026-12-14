import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 35,
  title: "Week 5 review: one whole day",
  concept: "review-week-5",
  teaser: "☀️ → 🌙 Put Sītā’s whole day back in order, then solve one last riddle.",
  rhythm: "review",
  minutes: 7,
  prerequisites: [29, 30, 31, 32, 33, 34],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Material from lessons 29 to 34"],
  steps: [
    {
      kind: "explain", id: "hook", title: "From sunrise to stars",
      body: "You have followed Sītā and Rāma through a whole day. Today mixes it all up. Nothing is new.",
    },
    {
      kind: "demo", id: "memory", title: "The day in pictures", widget: "memory",
      prompt: "Match each picture with what Sītā says.", requiredInteractions: 6,
      pairs: [
        ["⏰", "{उत्तिष्ठामि|uttiṣṭhāmi}"],
        ["😋", "{खादामि|khādāmi}"],
        ["👀", "{पश्यामि|paśyāmi}"],
        ["✍️", "{लिखामि|likhāmi}"],
        ["⚽", "{क्रीडामि|krīḍāmi}"],
        ["🏠", "{आगच्छामि|āgacchāmi}"],
      ],
    },
    {
      kind: "demo", id: "riddle", title: "One last riddle", widget: "riddle",
      prompt: "Who is this?", requiredInteractions: 1,
      riddles: [
        {
          clues: ["I ask you questions.", "I am happy when you speak Sanskrit.", "You meet me in the classroom."],
          options: ["🧑‍🏫 {शिक्षकः|śikṣakaḥ}", "🐘 {गजः|gajaḥ}", "🌙 {चन्द्रः|candraḥ}"],
          answer: "🧑‍🏫 {शिक्षकः|śikṣakaḥ}", why: "{शिक्षकः|śikṣakaḥ}, the teacher.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-first", type: "choice", guided: true,
      prompt: "☀️ Which happens first in the day?",
      hint: "Think about what you do before leaving bed.",
      options: [
        { text: "{अहम् उत्तिष्ठामि|aham uttiṣṭhāmi}", correct: true, why: "Yes: first you get up." },
        { text: "{अहं क्रीडामि|ahaṃ krīḍāmi}", correct: false, why: "Playing came after school." },
        { text: "{अहं गृहम् आगच्छामि|ahaṃ gṛham āgacchāmi}", correct: false, why: "That was in the evening." },
      ],
    },
    {
      kind: "exercise", id: "q-odd", type: "choice", reviewItem: true,
      prompt: "🤔 Odd one out: three are animals or things you see. Which is an action?",
      options: [
        { text: "{हसति|hasati}", correct: true, why: "Yes: laughs." },
        { text: "{गजः|gajaḥ}", correct: false, why: "An elephant." },
        { text: "{वृक्षः|vṛkṣaḥ}", correct: false, why: "A tree." },
        { text: "{मार्जारः|mārjāraḥ}", correct: false, why: "A cat." },
      ],
    },
    {
      kind: "exercise", id: "q-order", type: "tiles", reviewItem: true,
      prompt: "Put the day in order: get up, eat, come home.",
      tiles: ["{उत्तिष्ठामि|uttiṣṭhāmi}", "{खादामि|khādāmi}", "{आगच्छामि|āgacchāmi}", "{हसामि|hasāmi}"],
      answer: ["{उत्तिष्ठामि|uttiṣṭhāmi}", "{खादामि|khādāmi}", "{आगच्छामि|āgacchāmi}"],
      why: "Morning, breakfast, then home.",
    },
    {
      kind: "exercise", id: "q-greet", type: "match",
      prompt: "Match each greeting with its moment.",
      pairs: [["{सुप्रभातम्|suprabhātam}", "waking up"], ["{शुभरात्रिः|śubharātriḥ}", "going to bed"], ["{धन्यवादाः|dhanyavādāḥ}", "getting a gift"], ["{पुनः मिलामः|punaḥ milāmaḥ}", "leaving a friend"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "A day in Sanskrit: {उत्तिष्ठामि|uttiṣṭhāmi} · {खादामि|khādāmi} · {पश्यामि|paśyāmi} · {लिखामि|likhāmi} · {क्रीडामि|krīḍāmi} · {आगच्छामि|āgacchāmi}. With “I”, the verb ends in -मि.",
      example: { dev: "सुप्रभातम्! … शुभरात्रिः!", iast: "suprabhātam! … śubharātriḥ!" },
    },
  ],
};
