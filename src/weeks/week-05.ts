import type { Week } from "../lib/schema";

/**
 * Week 5 check — lessons 29–35: one day with Sītā and Rāma, from getting up to good night.
 * Only words taught in those lessons appear here (a test enforces it).
 */
export const week: Week = {
  number: 5,
  title: "Week 5 check",
  reviewed: false,
  credits: ["Draft written with Claude; awaiting review"],
  next: "Next week: more words, more puzzles, and new people to talk to.",
  questions: [
    {
      kind: "exercise", id: "q-morning", type: "choice", prompt: "Rāma says {सुप्रभातं सीते|suprabhātaṃ sīte}. What time is it?",
      options: [
        { text: "☀️ morning", correct: true, why: "Yes: {सुप्रभातम्|suprabhātam} is good morning." },
        { text: "🌙 night", correct: false, why: "At night you would say {शुभरात्रिः|śubharātriḥ}." },
        { text: "🌇 evening", correct: false, why: "Evening is {सायम्|sāyam}." },
      ],
    },
    {
      kind: "exercise", id: "q-verbs", type: "match", prompt: "Match each picture with its word.",
      pairs: [["✍️", "{लिखति|likhati}"], ["🗣️", "{वदति|vadati}"], ["🏃", "{धावति|dhāvati}"], ["😄", "{हसति|hasati}"]],
    },
    {
      kind: "exercise", id: "q-animals", type: "match", prompt: "Match each picture with its word.",
      pairs: [["🐘", "{गजः|gajaḥ}"], ["🐈", "{मार्जारः|mārjāraḥ}"], ["🐕", "{शुनकः|śunakaḥ}"], ["🌳", "{वृक्षः|vṛkṣaḥ}"]],
    },
    {
      kind: "exercise", id: "q-i", type: "choice", prompt: "🥛 “I drink milk.” Which is right?",
      options: [
        { text: "{अहं दुग्धं पिबामि|ahaṃ dugdhaṃ pibāmi}", correct: true, why: "Yes: -मि for “I”." },
        { text: "{अहं दुग्धं पिबति|ahaṃ dugdhaṃ pibati}", correct: false, why: "-ति is for he or she." },
        { text: "{अहं दुग्धं खादामि|ahaṃ dugdhaṃ khādāmi}", correct: false, why: "Milk is not eaten." },
      ],
    },
    {
      kind: "exercise", id: "q-see", type: "tiles", prompt: "Say “I see a cat.”",
      tiles: ["{अहं|ahaṃ}", "{मार्जारं|mārjāraṃ}", "{पश्यामि|paśyāmi}", "{पश्यति|paśyati}", "{गजं|gajaṃ}"],
      answer: ["{अहं|ahaṃ}", "{मार्जारं|mārjāraṃ}", "{पश्यामि|paśyāmi}"],
      why: "I + cat (with -ṃ) + see.",
    },
    {
      kind: "exercise", id: "q-friend", type: "choice", prompt: "🤝 What does {एतत् मम मित्रम्|etat mama mitram} mean?",
      options: [
        { text: "This is my friend.", correct: true, why: "Yes: {मित्रम्|mitram} is friend." },
        { text: "Where is my friend?", correct: false, why: "That would use kutra." },
        { text: "That is my book.", correct: false, why: "That would use tat and pustakam." },
      ],
    },
    {
      kind: "exercise", id: "q-time", type: "match", prompt: "Match each word with its meaning.",
      pairs: [["{प्रातः|prātaḥ}", "in the morning"], ["{सायम्|sāyam}", "in the evening"], ["{चन्द्रः|candraḥ}", "moon"], ["{तारा|tārā}", "star"]],
    },
    {
      kind: "exercise", id: "q-come", type: "tiles", prompt: "Say “Sītā comes home.”",
      tiles: ["{सीता|sītā}", "{गृहम्|gṛham}", "{आगच्छति|āgacchati}", "{आगच्छामि|āgacchāmi}"],
      answer: ["{सीता|sītā}", "{गृहम्|gṛham}", "{आगच्छति|āgacchati}"],
      why: "Sītā + home + comes.",
    },
    {
      kind: "exercise", id: "q-night", type: "choice", prompt: "🌙 The last word of the day. Which one?",
      options: [
        { text: "{शुभरात्रिः|śubharātriḥ}", correct: true, why: "Yes: good night." },
        { text: "{स्वागतम्|svāgatam}", correct: false, why: "That is welcome." },
        { text: "{सुप्रभातम्|suprabhātam}", correct: false, why: "That is good morning, the first word of the day." },
      ],
    },
  ],
};
