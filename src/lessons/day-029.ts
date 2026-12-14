import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 29,
  title: "Good morning, Sītā",
  concept: "daily-routine",
  teaser: "☀️ Rāma knocks at Sītā’s door and says “सुप्रभातम्”. Can you answer him in Sanskrit?",
  rhythm: "new",
  minutes: 6,
  prerequisites: [2, 3],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: [
    "सुप्रभातम्, प्रातः, उत्तिष्ठति / उत्तिष्ठामि, आम्, न and the vocatives सीते and राम. Words are written apart, without sandhi, as in earlier weeks; a reviewer should check",
  ],
  steps: [
    {
      kind: "explain", id: "hook", title: "A day with Sītā and Rāma",
      body: [
        "This week is one story: a whole day with **{सीता|sītā}** and her friend **{रामः|rāmaḥ}**. You play along, one scene a day.",
        "☀️ It is morning. Rāma is at the door.",
      ].join("\n"),
      callout: {
        tone: "note",
        text: "When you call someone, the name changes: {सीता|sītā} becomes {सीते|sīte}, and {रामः|rāmaḥ} becomes {राम|rāma}. Also, before a vowel, {अहं|ahaṃ} is written {अहम्|aham}.",
      },
    },
    {
      kind: "demo", id: "door", title: "At the door", widget: "chat",
      prompt: "You are Sītā. Choose your reply.", requiredInteractions: 3,
      turns: [
        {
          from: "Rāma", says: "{सुप्रभातं सीते|suprabhātaṃ sīte}!", english: "Good morning, Sītā!",
          replies: [
            { text: "{सुप्रभातं राम|suprabhātaṃ rāma}!", correct: true, why: "Good morning, Rāma! {सुप्रभातम्|suprabhātam} means “a good dawn”." },
            { text: "{पुनः मिलामः|punaḥ milāmaḥ}!", correct: false, why: "That is goodbye. He has only just arrived!" },
            { text: "{धन्यवादाः|dhanyavādāḥ}!", correct: false, why: "That is thank you. Greet him back." },
          ],
        },
        {
          from: "Rāma", says: "{भवती किं करोति|bhavatī kiṃ karoti}?", english: "What are you doing?",
          replies: [
            { text: "{अहम् उत्तिष्ठामि|aham uttiṣṭhāmi}", correct: true, why: "I am getting up. With “I”, the verb ends in -मि." },
            { text: "{अहम् उत्तिष्ठति|aham uttiṣṭhati}", correct: false, why: "-ति is for someone else. You are “I”: use -मि." },
            { text: "{मम नाम सीता|mama nāma sītā}", correct: false, why: "That answers “What is your name?”" },
          ],
        },
        {
          from: "Rāma", says: "{भवती जलं पिबति|bhavatī jalaṃ pibati}?", english: "Are you drinking water?",
          replies: [
            { text: "{आम्, अहं जलं पिबामि|ām, ahaṃ jalaṃ pibāmi}", correct: true, why: "{आम्|ām} means yes." },
            { text: "{आम्, अहं जलं पिबति|ām, ahaṃ jalaṃ pibati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
            { text: "{आम्, भवती जलं पिबति|ām, bhavatī jalaṃ pibati}", correct: false, why: "That says “you are drinking”. Talk about yourself with {अहं|ahaṃ}." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-morning", type: "choice", guided: true,
      prompt: "☀️ What do you say in the morning?",
      hint: "It starts with su-, “good”, as in svāgatam.",
      options: [
        { text: "{सुप्रभातम्|suprabhātam}", correct: true, why: "Yes: good morning." },
        { text: "{धन्यवादाः|dhanyavādāḥ}", correct: false, why: "That means thank you." },
        { text: "{क्षम्यताम्|kṣamyatām}", correct: false, why: "That means sorry." },
      ],
    },
    {
      kind: "exercise", id: "q-getup", type: "choice", reviewItem: true,
      prompt: "⏰ Rāma gets up. Which word fits: {रामः प्रातः …|rāmaḥ prātaḥ …}",
      options: [
        { text: "{उत्तिष्ठति|uttiṣṭhati}", correct: true, why: "Yes: Rāma is “he”, so -ति. {प्रातः|prātaḥ} means in the morning." },
        { text: "{उत्तिष्ठामि|uttiṣṭhāmi}", correct: false, why: "-मि is only for “I”." },
        { text: "{पिबामि|pibāmi}", correct: false, why: "That is “I drink”." },
      ],
    },
    {
      kind: "exercise", id: "q-tiles", type: "tiles", reviewItem: true,
      prompt: "Say “I get up in the morning.”",
      tiles: ["{अहं|ahaṃ}", "{प्रातः|prātaḥ}", "{उत्तिष्ठामि|uttiṣṭhāmi}", "{उत्तिष्ठति|uttiṣṭhati}", "{कुत्र|kutra}"],
      answer: ["{अहं|ahaṃ}", "{प्रातः|prātaḥ}", "{उत्तिष्ठामि|uttiṣṭhāmi}"],
      why: "I + in the morning + get up.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each word with its meaning.",
      pairs: [["{सुप्रभातम्|suprabhātam}", "good morning"], ["{प्रातः|prātaḥ}", "in the morning"], ["{आम्|ām}", "yes"], ["{न|na}", "no, not"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{सुप्रभातम्|suprabhātam} good morning · {प्रातः|prātaḥ} in the morning · {उत्तिष्ठामि|uttiṣṭhāmi} I get up · {आम्|ām} yes · {न|na} no",
      example: { dev: "अहं प्रातः उत्तिष्ठामि।", iast: "ahaṃ prātaḥ uttiṣṭhāmi." },
    },
  ],
};
