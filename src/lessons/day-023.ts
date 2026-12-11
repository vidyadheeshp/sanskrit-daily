import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 23,
  title: "The alphabet is named after your body",
  concept: "body-parts",
  teaser: "कण्ठ्य, तालव्य, दन्त्य, ओष्ठ्य: in week 2 these were sound groups. Can you find the body part hiding in each name?",
  rhythm: "culture",
  minutes: 6,
  prerequisites: [8, 22],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "The sthāna names of the varga chart and the nouns they come from (kaṇṭha, tālu, mūrdhan, danta, oṣṭha). The derivation is simplified to “word + -ya”; a reviewer should check the wording",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "A hidden link",
      body: [
        "In week 2 you met five places where sounds are made, each with a Sanskrit name.",
        "Each name is a body word with **-य** (-ya) added, meaning “belonging to”. So a {दन्त्य|dantya} sound “belongs to the teeth”.",
      ].join("\n"),
      callout: { tone: "caution", text: "Each group also holds a few sounds outside these rows, such as the vowel {अ|a} with the throat group. Here we only look at the five rows." },
    },
    {
      kind: "demo", id: "places", title: "From body word to sound group", widget: "reveal-cards",
      prompt: "Tap each body word to see the sound group named after it.", requiredInteractions: 5,
      cards: [
        { word: "{कण्ठः|kaṇṭhaḥ}", parts: [{ text: "{कण्ठ|kaṇṭha}", meaning: "throat" }, { text: "{य|ya}", meaning: "belonging to" }], meaning: "{कण्ठ्य|kaṇṭhya}: the {क|ka} row", use: "Sounds from the back of the mouth, near the throat." },
        { word: "{तालु|tālu}", parts: [{ text: "{तालु|tālu}", meaning: "palate" }, { text: "{य|ya}", meaning: "belonging to" }], meaning: "{तालव्य|tālavya}: the {च|ca} row", use: "The u becomes av before -ya." },
        { word: "{मूर्धा|mūrdhā}", parts: [{ text: "{मूर्धन्|mūrdhan}", meaning: "head, top" }, { text: "{य|ya}", meaning: "belonging to" }], meaning: "{मूर्धन्य|mūrdhanya}: the {ट|ṭa} row", use: "The tongue curls up toward the top of the mouth." },
        { word: "🦷 {दन्तः|dantaḥ}", parts: [{ text: "{दन्त|danta}", meaning: "tooth" }, { text: "{य|ya}", meaning: "belonging to" }], meaning: "{दन्त्य|dantya}: the {त|ta} row", use: "The tongue touches the teeth." },
        { word: "👄 {ओष्ठः|oṣṭhaḥ}", parts: [{ text: "{ओष्ठ|oṣṭha}", meaning: "lip" }, { text: "{य|ya}", meaning: "belonging to" }], meaning: "{ओष्ठ्य|oṣṭhya}: the {प|pa} row", use: "The lips close." },
      ],
    },
    {
      kind: "exercise", id: "q-lip", type: "choice", guided: true,
      prompt: "👄 {ओष्ठः|oṣṭhaḥ} means “lip”. Which sounds are called {ओष्ठ्य|oṣṭhya}?",
      hint: "Which row did you make with your lips?",
      options: [
        { text: "{प|pa} {फ|pha} {ब|ba} {भ|bha} {म|ma}", correct: true, why: "Yes: the lip row." },
        { text: "{त|ta} {थ|tha} {द|da} {ध|dha} {न|na}", correct: false, why: "Those are {दन्त्य|dantya}: the teeth row." },
        { text: "{क|ka} {ख|kha} {ग|ga} {घ|gha} {ङ|ṅa}", correct: false, why: "Those are {कण्ठ्य|kaṇṭhya}: the throat row." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each body word with its meaning.",
      pairs: [["{कण्ठः|kaṇṭhaḥ}", "throat"], ["{तालु|tālu}", "palate"], ["{मूर्धा|mūrdhā}", "head, top"], ["{दन्तः|dantaḥ}", "tooth"], ["{ओष्ठः|oṣṭhaḥ}", "lip"]],
    },
    {
      kind: "exercise", id: "q-groups", type: "match", reviewItem: true,
      prompt: "Match each sound group with the first letter of its row.",
      pairs: [["{कण्ठ्य|kaṇṭhya}", "{क|ka}"], ["{तालव्य|tālavya}", "{च|ca}"], ["{मूर्धन्य|mūrdhanya}", "{ट|ṭa}"], ["{दन्त्य|dantya}", "{त|ta}"], ["{ओष्ठ्य|oṣṭhya}", "{प|pa}"]],
    },
    {
      kind: "exercise", id: "q-ya", type: "choice",
      prompt: "What does the ending **-य** add in {दन्त्य|dantya}?",
      options: [
        { text: "“belonging to”: a sound of the teeth", correct: true, why: "Yes: danta (tooth) + ya." },
        { text: "“many”: lots of teeth", correct: false, why: "It does not count anything. It says what the sound belongs to." },
        { text: "Nothing: it is just spelling", correct: false, why: "It changes the meaning: from “tooth” to “of the teeth”." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "Body word + -य = sound group: {कण्ठः|kaṇṭhaḥ} → {कण्ठ्य|kaṇṭhya} · {तालु|tālu} → {तालव्य|tālavya} · {मूर्धा|mūrdhā} → {मूर्धन्य|mūrdhanya} · {दन्तः|dantaḥ} → {दन्त्य|dantya} · {ओष्ठः|oṣṭhaḥ} → {ओष्ठ्य|oṣṭhya}",
      example: { dev: "दन्त + य = दन्त्य", iast: "danta + ya = dantya" },
    },
  ],
};
