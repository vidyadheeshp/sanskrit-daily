import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 25,
  title: "Point and name",
  concept: "body-parts",
  teaser: "👁️ 🦶 ❤️ 👂: a quick picture game. How many body words can you name without looking back?",
  rhythm: "recognize",
  minutes: 5,
  prerequisites: [22, 24],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Recognition practice for the body words of lessons 22 and 24"],
  steps: [
    {
      kind: "explain", id: "hook", title: "A picture game",
      body: "Today is all practice. Look at each picture, say the Sanskrit word out loud, then check yourself.",
    },
    {
      kind: "demo", id: "warmup", title: "Warm up", widget: "reveal-cards",
      prompt: "Say each word aloud before you tap to check it.", requiredInteractions: 4,
      cards: [
        { word: "👁️", parts: [{ text: "{नेत्रम्|netram}", meaning: "eye" }], meaning: "{नेत्रम्|netram}", use: "Did you get it?" },
        { word: "👂", parts: [{ text: "{कर्णः|karṇaḥ}", meaning: "ear" }], meaning: "{कर्णः|karṇaḥ}", use: "Did you get it?" },
        { word: "✋", parts: [{ text: "{हस्तः|hastaḥ}", meaning: "hand" }], meaning: "{हस्तः|hastaḥ}", use: "Did you get it?" },
        { word: "🦶", parts: [{ text: "{पादः|pādaḥ}", meaning: "foot" }], meaning: "{पादः|pādaḥ}", use: "Did you get it?" },
      ],
    },
    {
      kind: "exercise", id: "q-heart", type: "choice", guided: true,
      prompt: "❤️ Which word is this?",
      hint: "It is used in many Indian languages too.",
      options: [
        { text: "{हृदयम्|hṛdayam}", correct: true, why: "Yes: heart." },
        { text: "{मुखम्|mukham}", correct: false, why: "That is the face 😀." },
        { text: "{शिरः|śiraḥ}", correct: false, why: "That is the head 🙆." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each picture with its word.",
      pairs: [["👅", "{जिह्वा|jihvā}"], ["🦷", "{दन्तः|dantaḥ}"], ["💇", "{केशः|keśaḥ}"], ["💪", "{बाहुः|bāhuḥ}"], ["👃", "{नासिका|nāsikā}"]],
    },
    {
      kind: "exercise", id: "q-odd", type: "choice", reviewItem: true,
      prompt: "Odd one out: three are on your face. Which one is not?",
      options: [
        { text: "{पादः|pādaḥ}", correct: true, why: "Yes: the foot is far from your face." },
        { text: "{नासिका|nāsikā}", correct: false, why: "The nose is on your face." },
        { text: "{नेत्रम्|netram}", correct: false, why: "The eye is on your face." },
        { text: "{जिह्वा|jihvā}", correct: false, why: "The tongue is in your mouth, on your face." },
      ],
    },
    {
      kind: "exercise", id: "q-hear", type: "choice",
      prompt: "Which body part do you hear with?",
      options: [
        { text: "{कर्णः|karṇaḥ}", correct: true, why: "Yes: the ear 👂." },
        { text: "{नेत्रम्|netram}", correct: false, why: "You see with the eye 👁️." },
        { text: "{हस्तः|hastaḥ}", correct: false, why: "You hold things with the hand ✋." },
      ],
    },
    {
      kind: "exercise", id: "q-face", type: "tiles",
      prompt: "Pick the three words for parts of your face.",
      tiles: ["{नेत्रम्|netram}", "{नासिका|nāsikā}", "{मुखम्|mukham}", "{पादः|pādaḥ}", "{बाहुः|bāhuḥ}"],
      answer: ["{नेत्रम्|netram}", "{नासिका|nāsikā}", "{मुखम्|mukham}"],
      why: "Eye, nose and face. The foot and arm are elsewhere.",
    },
    {
      kind: "recap", id: "recap",
      rule: "Face: {मुखम्|mukham} {नेत्रम्|netram} {कर्णः|karṇaḥ} {नासिका|nāsikā} {जिह्वा|jihvā} {दन्तः|dantaḥ} · Body: {शिरः|śiraḥ} {केशः|keśaḥ} {बाहुः|bāhuḥ} {हस्तः|hastaḥ} {हृदयम्|hṛdayam} {पादः|pādaḥ}",
    },
  ],
};
