import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 48,
  title: "A home for everything",
  concept: "alaya-words",
  teaser: "🏔️ Himalaya, school, temple, library: one little word hides in all of them. Can you find it?",
  rhythm: "culture",
  minutes: 6,
  prerequisites: [18, 41, 43],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "आलय (home, abode) as the last part of हिमालयः, विद्यालयः, देवालयः, पुस्तकालयः; हिमम् (snow). Vowel joining a/ā + ā → ā is explained in one line only. A reviewer should check the glosses",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "The word for home",
      body: [
        "{आलय|ālaya} means **home**, the place where something lives. (It is written {आलयः|ālayaḥ} when it stands alone.) You have met it already in {विद्यालयः|vidyālayaḥ} (home of learning) and {देवालयः|devālayaḥ} (home of God).",
        "In Lesson 43 you added {पुस्तकालयः|pustakālayaḥ}, a home of books. Today: the famous mountains, {हिमालयः|himālayaḥ}, the **home of snow**.",
      ].join("\n"),
      callout: {
        tone: "note",
        text: "When the first part ends in -a or -ā and {आलय|ālaya} follows, the two vowels join into one long -ā: {हिम|hima} + {आलय|ālaya} = {हिमालय|himālaya}. You hear it in the name “Himalaya”.",
      },
    },
    {
      kind: "demo", id: "homes", title: "Four homes", widget: "reveal-cards",
      prompt: "Tap each word to see the two words it is built from.", requiredInteractions: 4,
      cards: [
        { word: "🏔️ {हिमालयः|himālayaḥ}", parts: [{ text: "{हिम|hima}", meaning: "snow" }, { text: "{आलयः|ālayaḥ}", meaning: "home" }], meaning: "Himalaya: the home of snow", use: "The great mountain range of India." },
        { word: "🏫 {विद्यालयः|vidyālayaḥ}", parts: [{ text: "{विद्या|vidyā}", meaning: "knowledge" }, { text: "{आलयः|ālayaḥ}", meaning: "home" }], meaning: "school: a home of learning", use: "You met this in Lesson 18." },
        { word: "🛕 {देवालयः|devālayaḥ}", parts: [{ text: "{देव|deva}", meaning: "God" }, { text: "{आलयः|ālayaḥ}", meaning: "home" }], meaning: "temple: a home of God", use: "You met this in week 1." },
        { word: "📚 {पुस्तकालयः|pustakālayaḥ}", parts: [{ text: "{पुस्तक|pustaka}", meaning: "book" }, { text: "{आलयः|ālayaḥ}", meaning: "home" }], meaning: "library: a home of books", use: "You met this in Lesson 43." },
      ],
    },
    {
      kind: "exercise", id: "q-alaya", type: "choice", guided: true,
      prompt: "What does {आलय|ālaya} mean?",
      hint: "School, temple, library, Himalaya: what do they all share?",
      options: [
        { text: "home", correct: true, why: "Yes: a place where something lives." },
        { text: "book", correct: false, why: "A book is {पुस्तकम्|pustakam}." },
        { text: "snow", correct: false, why: "Snow is {हिमम्|himam}." },
      ],
    },
    {
      kind: "exercise", id: "q-snow", type: "choice", reviewItem: true,
      prompt: "Which word means “the home of snow”?",
      options: [
        { text: "{हिमालयः|himālayaḥ}", correct: true, why: "Yes: snow + home." },
        { text: "{विद्यालयः|vidyālayaḥ}", correct: false, why: "That is the home of learning." },
        { text: "{देवालयः|devālayaḥ}", correct: false, why: "That is the home of God." },
      ],
    },
    {
      kind: "exercise", id: "q-build", type: "tiles", reviewItem: true,
      prompt: "Build “the home of books” from its two parts.",
      tiles: ["{पुस्तक|pustaka}", "{आलयः|ālayaḥ}", "{हिम|hima}", "{देव|deva}"],
      answer: ["{पुस्तक|pustaka}", "{आलयः|ālayaḥ}"],
      why: "book + home.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its meaning.",
      pairs: [
        ["{हिमालयः|himālayaḥ}", "home of snow"],
        ["{विद्यालयः|vidyālayaḥ}", "school"],
        ["{देवालयः|devālayaḥ}", "temple"],
        ["{पुस्तकालयः|pustakālayaḥ}", "library"],
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{आलयः|ālayaḥ} = home. {हिमालयः|himālayaḥ} home of snow · {विद्यालयः|vidyālayaḥ} school · {देवालयः|devālayaḥ} temple · {पुस्तकालयः|pustakālayaḥ} library.",
      example: { dev: "हिम + आलयः = हिमालयः", iast: "hima + ālayaḥ = himālayaḥ" },
    },
  ],
};
