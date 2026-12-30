import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 42,
  title: "Week 6 review: my family",
  concept: "review-week-6",
  teaser: "Who is he, who is she, and what do we do together? How much of the family do you remember?",
  rhythm: "review",
  minutes: 7,
  prerequisites: [36, 37, 38, 39, 40, 41],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Material from lessons 36 to 41"],
  steps: [
    {
      kind: "explain", id: "hook", title: "The whole family",
      body: "This week you met the family, asked who is who, and said “he”, “she” and “we”. Today mixes it all up. Nothing is new.",
    },
    {
      kind: "demo", id: "memory", title: "Words and meanings", widget: "memory",
      prompt: "Flip two cards at a time. Match each Sanskrit word with its meaning.", requiredInteractions: 6,
      pairs: [
        ["he", "{सः|saḥ}"],
        ["she", "{सा|sā}"],
        ["we", "{वयम्|vayam}"],
        ["I", "{अहम्|aham}"],
        ["mother", "{माता|mātā}"],
        ["father", "{पिता|pitā}"],
      ],
    },
    {
      kind: "demo", id: "chat", title: "Family photos", widget: "chat",
      prompt: "You are Sītā. Rāma asks about your family.", requiredInteractions: 3,
      turns: [
        {
          from: "Rāma", says: "{एषः कः|eṣaḥ kaḥ}? (a photo of your father)", english: "Who is this?",
          replies: [
            { text: "{एषः मम पिता|eṣaḥ mama pitā}", correct: true, why: "This is my father." },
            { text: "{एषा मम पिता|eṣā mama pitā}", correct: false, why: "{एषा|eṣā} is for a woman. Your father is a man." },
            { text: "{एतत् मम पिता|etat mama pitā}", correct: false, why: "{एतत्|etat} is for things." },
          ],
        },
        {
          from: "Rāma", says: "{एषा का|eṣā kā}? (a photo of your mother)", english: "Who is this?",
          replies: [
            { text: "{एषा मम माता|eṣā mama mātā}", correct: true, why: "This is my mother." },
            { text: "{एषः मम माता|eṣaḥ mama mātā}", correct: false, why: "{एषः|eṣaḥ} is for a man." },
            { text: "{एषा मम भगिनी|eṣā mama bhaginī}", correct: false, why: "That says “sister”." },
          ],
        },
        {
          from: "Rāma", says: "{वयं कुत्र गच्छामः|vayaṃ kutra gacchāmaḥ}?", english: "Where are we going?",
          replies: [
            { text: "{वयं गृहं गच्छामः|vayaṃ gṛhaṃ gacchāmaḥ}", correct: true, why: "We are going home." },
            { text: "{वयं गृहं गच्छामि|vayaṃ gṛhaṃ gacchāmi}", correct: false, why: "-मि is only for “I”." },
            { text: "{सः गृहं गच्छति|saḥ gṛhaṃ gacchati}", correct: false, why: "That says “he goes home”." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-ask", type: "choice", guided: true,
      prompt: "👩 You point at a woman. Which question do you ask?",
      hint: "For a woman, the word for “this” is एषा.",
      options: [
        { text: "{एषा का|eṣā kā}?", correct: true, why: "Yes: who is this (a woman)?" },
        { text: "{एषः कः|eṣaḥ kaḥ}?", correct: false, why: "That is for a man." },
        { text: "{एतत् किम्|etat kim}?", correct: false, why: "That is for things." },
      ],
    },
    {
      kind: "exercise", id: "q-we", type: "choice", reviewItem: true,
      prompt: "⚽ Rāma and Sītā say “We play.” Which sentence?",
      options: [
        { text: "{वयं क्रीडामः|vayaṃ krīḍāmaḥ}", correct: true, why: "Yes: we + play (-मः)." },
        { text: "{वयं क्रीडामि|vayaṃ krīḍāmi}", correct: false, why: "-मि is only for “I”." },
        { text: "{सा क्रीडति|sā krīḍati}", correct: false, why: "That says “she plays”." },
      ],
    },
    {
      kind: "exercise", id: "q-she", type: "tiles", reviewItem: true,
      prompt: "Say “She is my sister.”",
      tiles: ["{सा|sā}", "{मम|mama}", "{भगिनी|bhaginī}", "{सः|saḥ}", "{भ्राता|bhrātā}"],
      answer: ["{सा|sā}", "{मम|mama}", "{भगिनी|bhaginī}"],
      why: "she + my + sister.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["👨", "{पिता|pitā}"], ["👩", "{माता|mātā}"], ["👨‍🦱", "{भ्राता|bhrātā}"], ["👧", "{भगिनी|bhaginī}"], ["👦", "{पुत्रः|putraḥ}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "Who: {एषः कः|eṣaḥ kaḥ}? man · {एषा का|eṣā kā}? woman · {एतत् किम्|etat kim}? thing. I {अहम्|aham} -मि · we {वयम्|vayam} -मः · he {सः|saḥ} and she {सा|sā} -ति.",
      example: { dev: "एषा का? एषा मम माता।", iast: "eṣā kā? eṣā mama mātā." },
    },
  ],
};
