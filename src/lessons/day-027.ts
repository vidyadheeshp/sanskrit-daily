import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 27,
  title: "Body words all around you",
  concept: "body-parts",
  teaser: "नेत्रदानम्, हस्ताक्षरम्, दन्तवैद्यः: you may already use these words. Can you spot the body part inside each?",
  rhythm: "challenge",
  minutes: 6,
  prerequisites: [22, 24],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "Compounds in everyday use in Indian languages: netradāna, hastākṣara, dantavaidya, pādahastāsana. A reviewer should check the forms and glosses",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Words inside words",
      body: "Sanskrit often joins two words into one. Many of these joined words are still used every day in Indian languages, and several start with a body word you now know. In the joined word, the first part drops its ending.",
    },
    {
      kind: "demo", id: "compounds", title: "Take them apart", widget: "reveal-cards",
      prompt: "Tap each word to see the two words it is built from.", requiredInteractions: 4,
      cards: [
        { word: "{नेत्रदानम्|netradānam}", parts: [{ text: "{नेत्र|netra}", meaning: "eye" }, { text: "{दानम्|dānam}", meaning: "gift, donation" }], meaning: "eye donation", use: "Seen on hospital and charity posters." },
        { word: "{हस्ताक्षरम्|hastākṣaram}", parts: [{ text: "{हस्त|hasta}", meaning: "hand" }, { text: "{अक्षरम्|akṣaram}", meaning: "letter" }], meaning: "handwriting, a signature", use: "The two a sounds join into one long ā." },
        { word: "🦷 {दन्तवैद्यः|dantavaidyaḥ}", parts: [{ text: "{दन्त|danta}", meaning: "tooth" }, { text: "{वैद्यः|vaidyaḥ}", meaning: "doctor" }], meaning: "a dentist", use: "Used in Kannada, Hindi and other languages." },
        { word: "🧘 {पादहस्तासनम्|pādahastāsanam}", parts: [{ text: "{पाद|pāda}", meaning: "foot" }, { text: "{हस्त|hasta}", meaning: "hand" }, { text: "{आसनम्|āsanam}", meaning: "posture" }], meaning: "the foot-hand yoga pose", use: "A forward bend: hands reach the feet. The two a sounds in hasta + āsana join into one long ā." },
      ],
    },
    {
      kind: "exercise", id: "q-dentist", type: "choice", guided: true,
      prompt: "{दन्तवैद्यः|dantavaidyaḥ} is a doctor for which part of the body?",
      hint: "Look at the first part of the word.",
      options: [
        { text: "🦷 the teeth", correct: true, why: "Yes: danta (tooth) + vaidya (doctor)." },
        { text: "👁️ the eyes", correct: false, why: "That would start with netra." },
        { text: "❤️ the heart", correct: false, why: "That would start with hṛdaya." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each word with its meaning.",
      pairs: [
        ["{नेत्रदानम्|netradānam}", "eye donation"],
        ["{हस्ताक्षरम्|hastākṣaram}", "signature"],
        ["{दन्तवैद्यः|dantavaidyaḥ}", "dentist"],
        ["{पादहस्तासनम्|pādahastāsanam}", "foot-hand pose"],
      ],
    },
    {
      kind: "exercise", id: "q-hidden", type: "choice", reviewItem: true,
      prompt: "Which body part is hidden in {हस्ताक्षरम्|hastākṣaram}?",
      options: [
        { text: "✋ {हस्तः|hastaḥ}, the hand", correct: true, why: "Yes: the hand writes the letters." },
        { text: "🦶 {पादः|pādaḥ}, the foot", correct: false, why: "There is no pāda in this word." },
        { text: "👁️ {नेत्रम्|netram}, the eye", correct: false, why: "There is no netra in this word." },
      ],
    },
    {
      kind: "exercise", id: "q-yoga", type: "choice",
      prompt: "🧘 In {पादहस्तासनम्|pādahastāsanam}, which two body parts meet?",
      options: [
        { text: "hands and feet", correct: true, why: "Yes: pāda (foot) + hasta (hand)." },
        { text: "head and heart", correct: false, why: "That would be śiras and hṛdaya." },
        { text: "eyes and ears", correct: false, why: "That would be netra and karṇa." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "Body words live inside everyday words: {नेत्रदानम्|netradānam} eye donation · {हस्ताक्षरम्|hastākṣaram} signature · {दन्तवैद्यः|dantavaidyaḥ} dentist · {पादहस्तासनम्|pādahastāsanam} foot-hand pose",
      example: { dev: "दन्त + वैद्यः = दन्तवैद्यः", iast: "danta + vaidyaḥ = dantavaidyaḥ" },
    },
  ],
};
