import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 24,
  title: "Head, hands and feet",
  concept: "body-parts",
  teaser: "✋ 🦶 💪 ❤️: from head to foot in six Sanskrit words. Which one do you hear in “hastākṣara”?",
  rhythm: "new",
  minutes: 6,
  prerequisites: [22],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["Common body words in the nominative singular; a reviewer should check each word and its gloss"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Head to foot",
      body: "Yesterday's words were on your face. Today, go from the top of your head down to your feet. Touch each one as you go.",
    },
    {
      kind: "demo", id: "body", title: "Six more words", widget: "reveal-cards",
      prompt: "Tap each picture and point to that part of your body.", requiredInteractions: 6,
      cards: [
        { word: "🙆 {शिरः|śiraḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{शिरः|śiraḥ}", meaning: "head" }], meaning: "my head", use: "At the top of the body." },
        { word: "💇 {केशः|keśaḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{केशः|keśaḥ}", meaning: "hair" }], meaning: "my hair", use: "Hair, usually on the head." },
        { word: "💪 {बाहुः|bāhuḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{बाहुः|bāhuḥ}", meaning: "arm" }], meaning: "my arm", use: "The whole arm, shoulder to hand." },
        { word: "✋ {हस्तः|hastaḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{हस्तः|hastaḥ}", meaning: "hand" }], meaning: "my hand", use: "As in {हस्ताक्षरम्|hastākṣaram}, handwriting or signature." },
        { word: "❤️ {हृदयम्|hṛdayam}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{हृदयम्|hṛdayam}", meaning: "heart" }], meaning: "my heart", use: "The same word (hṛday, hriday) is used in Hindi and other languages." },
        { word: "🦶 {पादः|pādaḥ}", parts: [{ text: "{मम|mama}", meaning: "my" }, { text: "{पादः|pādaḥ}", meaning: "foot" }], meaning: "my foot", use: "Also the “foot” or quarter-line of a verse." },
      ],
    },
    {
      kind: "demo", id: "sentences", title: "Ask and answer", widget: "word-by-word",
      prompt: "Tap each word to see what it means.", requiredInteractions: 6,
      sentences: [
        { words: [{ text: "{हस्तः|hastaḥ}", gloss: "hand" }, { text: "{कुत्र|kutra}", gloss: "where" }], english: "Where is the hand?" },
        { words: [{ text: "{मम|mama}", gloss: "my" }, { text: "{हस्तः|hastaḥ}", gloss: "hand" }, { text: "{अत्र|atra}", gloss: "here" }], english: "My hand is here." },
        { words: [{ text: "{मम|mama}", gloss: "my" }, { text: "{हृदयम्|hṛdayam}", gloss: "heart" }], english: "my heart" },
      ],
    },
    {
      kind: "exercise", id: "q-hand", type: "choice", guided: true,
      prompt: "✋ Which word is this?",
      hint: "You hear it in hastākṣara, a signature.",
      options: [
        { text: "{हस्तः|hastaḥ}", correct: true, why: "Yes: hand." },
        { text: "{पादः|pādaḥ}", correct: false, why: "That is the foot 🦶." },
        { text: "{बाहुः|bāhuḥ}", correct: false, why: "That is the arm 💪." },
      ],
    },
    {
      kind: "exercise", id: "q-match", type: "match", reviewItem: true,
      prompt: "Match each picture with its word.",
      pairs: [["🙆", "{शिरः|śiraḥ}"], ["💇", "{केशः|keśaḥ}"], ["💪", "{बाहुः|bāhuḥ}"], ["❤️", "{हृदयम्|hṛdayam}"], ["🦶", "{पादः|pādaḥ}"]],
    },
    {
      kind: "exercise", id: "q-order", type: "tiles", reviewItem: true,
      prompt: "Put them in order from top to bottom: head, hand, foot.",
      tiles: ["{शिरः|śiraḥ}", "{हस्तः|hastaḥ}", "{पादः|pādaḥ}", "{नासिका|nāsikā}"],
      answer: ["{शिरः|śiraḥ}", "{हस्तः|hastaḥ}", "{पादः|pādaḥ}"],
      why: "śiraḥ (head), hastaḥ (hand), pādaḥ (foot).",
    },
    {
      kind: "exercise", id: "q-where", type: "choice",
      prompt: "Someone asks {पादः कुत्र|pādaḥ kutra}? You point down to your foot. What do you say?",
      options: [
        { text: "{मम पादः अत्र|mama pādaḥ atra}", correct: true, why: "Yes: My foot is here." },
        { text: "{मम हस्तः अत्र|mama hastaḥ atra}", correct: false, why: "That says your hand is here." },
        { text: "{पादः सर्वत्र|pādaḥ sarvatra}", correct: false, why: "That says the foot is everywhere." },
      ],
    },
    {
      kind: "recap", id: "recap",
      rule: "{शिरः|śiraḥ} head · {केशः|keśaḥ} hair · {बाहुः|bāhuḥ} arm · {हस्तः|hastaḥ} hand · {हृदयम्|hṛdayam} heart · {पादः|pādaḥ} foot",
      example: { dev: "मम हस्तः अत्र।", iast: "mama hastaḥ atra." },
    },
  ],
};
