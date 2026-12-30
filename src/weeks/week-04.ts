import type { Week } from "../lib/schema";

/**
 * Week 4 check — lessons 22–28: words for the face and body, where the sound-group names come from,
 * body words in everyday compounds, and counting with the body.
 * Only words taught in those lessons appear here (a test enforces it).
 */
export const week: Week = {
  number: 4,
  title: "Week 4 check",
  reviewed: false,
  credits: ["Draft written with Claude; awaiting review"],
  next: "Next week: more everyday Sanskrit, and more to play with.",
  questions: [
    {
      kind: "exercise", id: "q-eye", type: "choice", prompt: "👁️ Which word is this?",
      options: [
        { text: "{नेत्रम्|netram}", correct: true, why: "Yes: eye." },
        { text: "{कर्णः|karṇaḥ}", correct: false, why: "That is the ear 👂." },
        { text: "{मुखम्|mukham}", correct: false, why: "That is the face 😀." },
      ],
    },
    {
      kind: "exercise", id: "q-face", type: "match", prompt: "Match each picture with its word.",
      pairs: [["👂", "{कर्णः|karṇaḥ}"], ["👃", "{नासिका|nāsikā}"], ["👅", "{जिह्वा|jihvā}"], ["🦷", "{दन्तः|dantaḥ}"]],
    },
    {
      kind: "exercise", id: "q-body", type: "match", prompt: "Match each picture with its word.",
      pairs: [["👤", "{शिरः|śiraḥ}"], ["💪", "{बाहुः|bāhuḥ}"], ["✋", "{हस्तः|hastaḥ}"], ["❤️", "{हृदयम्|hṛdayam}"], ["🦶", "{पादः|pādaḥ}"]],
    },
    {
      kind: "exercise", id: "q-my", type: "tiles", prompt: "Say “my heart”.",
      tiles: ["{मम|mama}", "{हृदयम्|hṛdayam}", "{हस्तः|hastaḥ}", "{अत्र|atra}"],
      answer: ["{मम|mama}", "{हृदयम्|hṛdayam}"],
      why: "{मम|mama} (my) + {हृदयम्|hṛdayam} (heart).",
    },
    {
      kind: "exercise", id: "q-lip", type: "choice", prompt: "The {प|pa} row is called {ओष्ठ्य|oṣṭhya}. Which body part is it named after?",
      options: [
        { text: "{ओष्ठः|oṣṭhaḥ}, the lip", correct: true, why: "Yes: oṣṭha + ya, “of the lips”." },
        { text: "{दन्तः|dantaḥ}, the tooth", correct: false, why: "The tooth gives dantya, the ta row." },
        { text: "{तालु|tālu}, the palate", correct: false, why: "The palate gives tālavya, the ca row." },
      ],
    },
    {
      kind: "exercise", id: "q-groups", type: "match", prompt: "Match each sound group with its body word.",
      pairs: [["{कण्ठ्य|kaṇṭhya}", "{कण्ठः|kaṇṭhaḥ}"], ["{तालव्य|tālavya}", "{तालु|tālu}"], ["{मूर्धन्य|mūrdhanya}", "{मूर्धा|mūrdhā}"], ["{दन्त्य|dantya}", "{दन्तः|dantaḥ}"]],
    },
    {
      kind: "exercise", id: "q-dentist", type: "choice", prompt: "What is a {दन्तवैद्यः|dantavaidyaḥ}?",
      options: [
        { text: "a dentist", correct: true, why: "Yes: {दन्त|danta} (tooth) + vaidya (doctor)." },
        { text: "an eye doctor", correct: false, why: "That would start with {नेत्र|netra}." },
        { text: "a signature", correct: false, why: "That is {हस्ताक्षरम्|hastākṣaram}." },
      ],
    },
    {
      kind: "exercise", id: "q-fingers", type: "choice", prompt: "✋ How many fingers ({अङ्गुलिः|aṅguliḥ}) on one hand?",
      options: [
        { text: "{पञ्च|pañca}", correct: true, why: "Yes: five." },
        { text: "{द्वे|dve}", correct: false, why: "That is two." },
        { text: "{दश|daśa}", correct: false, why: "That is both hands." },
      ],
    },
    {
      kind: "exercise", id: "q-where", type: "tiles", prompt: "Say “My foot is here.”",
      tiles: ["{मम|mama}", "{पादः|pādaḥ}", "{अत्र|atra}", "{कुत्र|kutra}", "{हस्तः|hastaḥ}"],
      answer: ["{मम|mama}", "{पादः|pādaḥ}", "{अत्र|atra}"],
      why: "my + foot + here.",
    },
  ],
};
