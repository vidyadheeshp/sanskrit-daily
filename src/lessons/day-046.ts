import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 46,
  title: "Where is it?",
  concept: "where-is-it",
  teaser: "👉 The shop is there. The garden is here. Can you point things out in Sanskrit?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [24, 43, 44],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "तत्र (there) with अत्र (here), कुत्र (where) and अस्ति (is). The thing that is somewhere is the doer, so it takes no -ṃ. Words are written apart without sandhi (in running text आपणः तत्र becomes आपणस्तत्र). A reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "Here, there, where",
      body: [
        "You know {अत्र|atra} (here) and {कुत्र|kutra} (where). Today you add **{तत्र|tatra}**, “there”.",
        "To ask where something is, use {अस्ति|asti} (is): **{आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}?** “Where is the shop?” Answer: {आपणः तत्र अस्ति|āpaṇaḥ tatra asti}, “The shop is there.”",
      ].join("\n"),
      callout: {
        tone: "caution",
        text: "No one is going anywhere, so the place has no -ṃ: {आपणः|āpaṇaḥ}, not {आपणं|āpaṇaṃ}. The dot was for the place you go to. Also, in real writing words join: {आपणः तत्र|āpaṇaḥ tatra} becomes {आपणस्तत्र|āpaṇastatra}. Here they stay apart.",
      },
    },
    {
      kind: "demo", id: "places", title: "Pointing things out", widget: "reveal-cards",
      prompt: "Tap each place to see where it is.", requiredInteractions: 4,
      cards: [
        { word: "🌳 {उद्यानम्|udyānam}", parts: [{ text: "{उद्यानम्|udyānam}", meaning: "garden" }, { text: "{अत्र|atra}", meaning: "here" }, { text: "{अस्ति|asti}", meaning: "is" }], meaning: "The garden is here.", use: "You are standing in it. 👇" },
        { word: "🏪 {आपणः|āpaṇaḥ}", parts: [{ text: "{आपणः|āpaṇaḥ}", meaning: "shop" }, { text: "{तत्र|tatra}", meaning: "there" }, { text: "{अस्ति|asti}", meaning: "is" }], meaning: "The shop is there.", use: "You point away from you. 👉" },
        { word: "🌊 {नदी|nadī}", parts: [{ text: "{नदी|nadī}", meaning: "river" }, { text: "{तत्र|tatra}", meaning: "there" }, { text: "{अस्ति|asti}", meaning: "is" }], meaning: "The river is there.", use: "Far from here." },
        { word: "📚 {पुस्तकालयः|pustakālayaḥ}", parts: [{ text: "{पुस्तकालयः|pustakālayaḥ}", meaning: "library" }, { text: "{अत्र|atra}", meaning: "here" }, { text: "{अस्ति|asti}", meaning: "is" }], meaning: "The library is here.", use: "Close to you. 👇" },
      ],
    },
    {
      kind: "demo", id: "chat", title: "Asking the way", widget: "chat",
      prompt: "You are Rāma. Sītā asks where things are.", requiredInteractions: 2,
      turns: [
        {
          from: "Sītā", says: "{विद्यालयः कुत्र अस्ति|vidyālayaḥ kutra asti}? (it is far away)", english: "Where is the school?",
          replies: [
            { text: "{विद्यालयः तत्र अस्ति|vidyālayaḥ tatra asti}", correct: true, why: "The school is there." },
            { text: "{विद्यालयं तत्र अस्ति|vidyālayaṃ tatra asti}", correct: false, why: "The dot is for a place you go to. Nobody is going, so {विद्यालयः|vidyālayaḥ}." },
            { text: "{विद्यालयः कुत्र अस्ति|vidyālayaḥ kutra asti}", correct: false, why: "That asks the question again. Give an answer." },
          ],
        },
        {
          from: "Sītā", says: "{नदी कुत्र अस्ति|nadī kutra asti}? (you are standing beside it)", english: "Where is the river?",
          replies: [
            { text: "{नदी अत्र अस्ति|nadī atra asti}", correct: true, why: "The river is here." },
            { text: "{नदी तत्र अस्ति|nadī tatra asti}", correct: false, why: "{तत्र|tatra} is “there”, away from you. You are standing beside it." },
            { text: "{नदीं अत्र अस्ति|nadīṃ atra asti}", correct: false, why: "No dot is needed: nobody is going to the river." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-ask", type: "choice", guided: true,
      prompt: "🏪 How do you ask “Where is the shop?”",
      hint: "shop + where + is.",
      options: [
        { text: "{आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}?", correct: true, why: "Yes: shop + where + is." },
        { text: "{आपणः किम् अस्ति|āpaṇaḥ kim asti}?", correct: false, why: "{किम्|kim} asks “what”, not “where”." },
        { text: "{आपणं कुत्र गच्छामि|āpaṇaṃ kutra gacchāmi}?", correct: false, why: "That says “Where do I go to the shop?”" },
      ],
    },
    {
      kind: "exercise", id: "q-there", type: "choice", reviewItem: true,
      prompt: "Which word means “there”?",
      options: [
        { text: "{तत्र|tatra}", correct: true, why: "Yes: there." },
        { text: "{अत्र|atra}", correct: false, why: "That is “here”." },
        { text: "{कुत्र|kutra}", correct: false, why: "That is “where”." },
      ],
    },
    {
      kind: "exercise", id: "q-garden", type: "tiles", reviewItem: true,
      prompt: "Say “The garden is there.”",
      tiles: ["{उद्यानं|udyānaṃ}", "{तत्र|tatra}", "{अस्ति|asti}", "{अत्र|atra}", "{कुत्र|kutra}"],
      answer: ["{उद्यानं|udyānaṃ}", "{तत्र|tatra}", "{अस्ति|asti}"],
      why: "garden + there + is.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its meaning.",
      pairs: [["{अत्र|atra}", "here"], ["{तत्र|tatra}", "there"], ["{कुत्र|kutra}", "where"], ["{अस्ति|asti}", "is"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{अत्र|atra} here · {तत्र|tatra} there · {कुत्र|kutra} where · {अस्ति|asti} is. {आपणः कुत्र अस्ति|āpaṇaḥ kutra asti}? {आपणः तत्र अस्ति|āpaṇaḥ tatra asti}. No going, so no dot on the place.",
      example: { dev: "आपणः कुत्र अस्ति? आपणः तत्र अस्ति।", iast: "āpaṇaḥ kutra asti? āpaṇaḥ tatra asti." },
    },
  ],
};
