import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 34,
  title: "Evening and good night",
  concept: "daily-routine",
  teaser: "🌙 The day is ending and Sītā is heading home. How do you say “good night” in Sanskrit?",
  rhythm: "culture",
  minutes: 6,
  prerequisites: [18, 29],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["आगच्छति / आगच्छामि, सायम्, रात्रिः, चन्द्रः, तारा and the greeting शुभरात्रिः. A reviewer should check"],
  steps: [
    {
      kind: "explain", id: "hook", title: "Going home",
      body: [
        "{गच्छति|gacchati} means goes. Put **आ** (ā) in front and it turns around: **{आगच्छति|āgacchati}**, comes.",
        "**{सायम्|sāyam}** means in the evening.",
      ].join("\n"),
      callout: { tone: "note", text: "Before a vowel, -ṃ is written -म्: {गृहं गच्छामि|gṛhaṃ gacchāmi}, but {गृहम् आगच्छामि|gṛham āgacchāmi}." },
    },
    {
      kind: "demo", id: "home", title: "At home", widget: "chat",
      prompt: "You are Sītā. Choose your reply.", requiredInteractions: 3,
      turns: [
        {
          from: "Rāma", says: "{भवती कुत्र गच्छति|bhavatī kutra gacchati}?", english: "Where are you going?",
          replies: [
            { text: "{अहं गृहं गच्छामि|ahaṃ gṛhaṃ gacchāmi}", correct: true, why: "I am going home." },
            { text: "{अहं विद्यालयं गच्छामि|ahaṃ vidyālayaṃ gacchāmi}", correct: false, why: "School is over for today!" },
            { text: "{अहं गृहं गच्छति|ahaṃ gṛhaṃ gacchati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
          ],
        },
        {
          from: "Mother", says: "{सीता कुत्र|sītā kutra}?", english: "Where is Sītā?",
          replies: [
            { text: "{अहम् आगच्छामि|aham āgacchāmi}", correct: true, why: "I am coming!" },
            { text: "{अहम् आगच्छति|aham āgacchati}", correct: false, why: "With “I” use -मि." },
            { text: "{मम नाम सीता|mama nāma sītā}", correct: false, why: "That gives your name. Answer that you are coming." },
          ],
        },
        {
          from: "Mother", says: "{शुभरात्रिः|śubharātriḥ}!", english: "Good night!",
          replies: [
            { text: "{शुभरात्रिः|śubharātriḥ}!", correct: true, why: "{शुभ|śubha} (good) + {रात्रिः|rātriḥ} (night)." },
            { text: "{सुप्रभातम्|suprabhātam}!", correct: false, why: "That is for the morning." },
            { text: "{धन्यवादाः|dhanyavādāḥ}!", correct: false, why: "That is thank you. Say good night back." },
          ],
        },
      ],
    },
    {
      kind: "demo", id: "sky", title: "Look up", widget: "riddle",
      prompt: "Three riddles about the sky.", requiredInteractions: 3,
      riddles: [
        {
          clues: ["I rise in the morning.", "I give light and warmth.", "I am a star, but a very close one."],
          options: ["☀️ {सूर्यः|sūryaḥ}", "🌙 {चन्द्रः|candraḥ}", "⭐ {तारा|tārā}"],
          answer: "☀️ {सूर्यः|sūryaḥ}", why: "{सूर्यः|sūryaḥ} is the sun.",
        },
        {
          clues: ["I come out at night.", "Some nights I am round, some nights thin."],
          options: ["🌙 {चन्द्रः|candraḥ}", "☀️ {सूर्यः|sūryaḥ}", "⭐ {तारा|tārā}"],
          answer: "🌙 {चन्द्रः|candraḥ}", why: "{चन्द्रः|candraḥ} is the moon.",
        },
        {
          clues: ["I am tiny from where you stand.", "There are too many of me to count.", "I twinkle."],
          options: ["⭐ {तारा|tārā}", "🌙 {चन्द्रः|candraḥ}", "☀️ {सूर्यः|sūryaḥ}"],
          answer: "⭐ {तारा|tārā}", why: "{तारा|tārā} is a star.",
        },
      ],
    },
    {
      kind: "exercise", id: "q-night", type: "choice", guided: true,
      prompt: "🌙 How do you say “good night”?",
      hint: "The first part, śubha, means good.",
      options: [
        { text: "{शुभरात्रिः|śubharātriḥ}", correct: true, why: "Yes: good night." },
        { text: "{सुप्रभातम्|suprabhātam}", correct: false, why: "That is good morning." },
        { text: "{स्वागतम्|svāgatam}", correct: false, why: "That is welcome." },
      ],
    },
    {
      kind: "exercise", id: "q-come", type: "choice", reviewItem: true,
      prompt: "🏠 {गच्छति|gacchati} is “goes”. What is {आगच्छति|āgacchati}?",
      options: [
        { text: "comes", correct: true, why: "Yes: the आ turns “go” into “come”." },
        { text: "runs", correct: false, why: "“Runs” is {धावति|dhāvati}." },
        { text: "stops", correct: false, why: "The आ changes the direction, not the movement." },
      ],
    },
    {
      kind: "exercise", id: "q-home", type: "tiles", reviewItem: true,
      prompt: "Say “I come home in the evening.”",
      tiles: ["{अहं|ahaṃ}", "{सायं|sāyaṃ}", "{गृहम्|gṛham}", "{आगच्छामि|āgacchāmi}", "{प्रातः|prātaḥ}"],
      answer: ["{अहं|ahaṃ}", "{सायं|sāyaṃ}", "{गृहम्|gṛham}", "{आगच्छामि|āgacchāmi}"],
      why: "I + in the evening + home + come.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its picture.",
      pairs: [["🌙", "{चन्द्रः|candraḥ}"], ["⭐", "{तारा|tārā}"], ["☀️", "{सूर्यः|sūryaḥ}"], ["🏠", "{गृहम्|gṛham}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{आगच्छति|āgacchati} comes · {सायम्|sāyam} in the evening · {शुभरात्रिः|śubharātriḥ} good night · {चन्द्रः|candraḥ} moon · {तारा|tārā} star",
      example: { dev: "अहं सायं गृहम् आगच्छामि।", iast: "ahaṃ sāyaṃ gṛham āgacchāmi." },
    },
  ],
};
