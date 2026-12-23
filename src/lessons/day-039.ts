import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 39,
  title: "All together: we say वयम्",
  concept: "family",
  teaser: "Rāma and Sītā say it together: वयं गच्छामः. What does the ending -मः do?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [4, 31, 38],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "वयम् (we) with the -आमः ending of regular verbs; करोति is left out on purpose, because its “we” form is irregular. A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "From “I” to “we”",
      body: [
        "In Lesson 31 you met {गच्छामः|gacchāmaḥ}, “we go”. Now the full picture.",
        "“I” is {अहम्|aham} and the verb ends in **-मि**: {गच्छामि|gacchāmi}. “We” is **{वयम्|vayam}** and the verb ends in **-मः**: {गच्छामः|gacchāmaḥ}.",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "{वयम्|vayam} becomes {वयं|vayaṃ} before a consonant, just like {अहम्|aham} becomes {अहं|ahaṃ}. The verb {करोति|karoti} has an irregular “we” form, so we leave it for later.",
      },
    },
    {
      kind: "demo", id: "cards", title: "I and we", widget: "reveal-cards",
      prompt: "Tap each verb to see the “we” form.", requiredInteractions: 4,
      cards: [
        { word: "🚶 {गच्छामि|gacchāmi}", parts: [{ text: "{वयं|vayaṃ}", meaning: "we" }, { text: "{गच्छामः|gacchāmaḥ}", meaning: "go" }], meaning: "We go.", use: "-मि (I) becomes -मः (we)." },
        { word: "😋 {खादामि|khādāmi}", parts: [{ text: "{वयं|vayaṃ}", meaning: "we" }, { text: "{खादामः|khādāmaḥ}", meaning: "eat" }], meaning: "We eat.", use: "The same change." },
        { word: "⚽ {क्रीडामि|krīḍāmi}", parts: [{ text: "{वयं|vayaṃ}", meaning: "we" }, { text: "{क्रीडामः|krīḍāmaḥ}", meaning: "play" }], meaning: "We play.", use: "Rāma and Sītā at playtime." },
        { word: "📖 {पठामि|paṭhāmi}", parts: [{ text: "{वयं|vayaṃ}", meaning: "we" }, { text: "{पठामः|paṭhāmaḥ}", meaning: "read" }], meaning: "We read.", use: "Rāma and Sītā at school." },
      ],
    },
    {
      kind: "demo", id: "chat", title: "Together", widget: "chat",
      prompt: "You are Rāma. You answer for both of you.", requiredInteractions: 2,
      turns: [
        {
          from: "Sītā", says: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}?", english: "Where are we going?",
          replies: [
            { text: "{वयं विद्यालयं गच्छामः|vayaṃ vidyālayaṃ gacchāmaḥ}", correct: true, why: "We are going to school." },
            { text: "{वयं विद्यालयं गच्छामि|vayaṃ vidyālayaṃ gacchāmi}", correct: false, why: "-मि is only for “I”. For “we” use -मः." },
            { text: "{सा विद्यालयं गच्छति|sā vidyālayaṃ gacchati}", correct: false, why: "That says “she goes”." },
          ],
        },
        {
          from: "Sītā", says: "{वयं किं खादामः|vayaṃ kiṃ khādāmaḥ}?", english: "What are we eating?",
          replies: [
            { text: "{वयं फलं खादामः|vayaṃ phalaṃ khādāmaḥ}", correct: true, why: "We are eating fruit." },
            { text: "{अहं फलं खादामः|ahaṃ phalaṃ khādāmaḥ}", correct: false, why: "{अहं|ahaṃ} is “I”. For “we” use {वयम्|vayam}." },
            { text: "{वयं फलं खादति|vayaṃ phalaṃ khādati}", correct: false, why: "-ति is for he or she." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-play", type: "choice", guided: true,
      prompt: "⚽ Rāma and Sītā say “We play.” Which verb?",
      hint: "“We” ends in -मः, as “I” ends in -मि.",
      options: [
        { text: "{क्रीडामः|krīḍāmaḥ}", correct: true, why: "Yes: we play." },
        { text: "{क्रीडामि|krīḍāmi}", correct: false, why: "That is “I play”." },
        { text: "{क्रीडति|krīḍati}", correct: false, why: "That is “he or she plays”." },
      ],
    },
    {
      kind: "exercise", id: "q-read", type: "choice", reviewItem: true,
      prompt: "📖 How do you say “We read a book”?",
      options: [
        { text: "{वयं पुस्तकं पठामः|vayaṃ pustakaṃ paṭhāmaḥ}", correct: true, why: "Yes: we + book (with -ṃ) + read." },
        { text: "{वयं पुस्तकं पठामि|vayaṃ pustakaṃ paṭhāmi}", correct: false, why: "-मि is only for “I”." },
        { text: "{अहं पुस्तकं पठामः|ahaṃ pustakaṃ paṭhāmaḥ}", correct: false, why: "{अहं|ahaṃ} is “I”, which goes with -मि." },
      ],
    },
    {
      kind: "exercise", id: "q-eat", type: "tiles", reviewItem: true,
      prompt: "Say “We eat fruit.”",
      tiles: ["{वयं|vayaṃ}", "{फलं|phalaṃ}", "{खादामः|khādāmaḥ}", "{खादामि|khādāmi}", "{खादति|khādati}"],
      answer: ["{वयं|vayaṃ}", "{फलं|phalaṃ}", "{खादामः|khādāmaḥ}"],
      why: "we + fruit + eat.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its meaning.",
      pairs: [["{अहम्|aham}", "I"], ["{वयम्|vayam}", "we"], ["{सः|saḥ}", "he"], ["{सा|sā}", "she"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{अहम्|aham} I → -मि · {वयम्|vayam} we → -मः · {सः|saḥ} he, {सा|sā} she → -ति. {गच्छामि|gacchāmi} I go, {गच्छामः|gacchāmaḥ} we go.",
      example: { dev: "वयं विद्यालयं गच्छामः।", iast: "vayaṃ vidyālayaṃ gacchāmaḥ." },
    },
  ],
};
