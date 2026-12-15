import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 32,
  title: "In the classroom",
  concept: "daily-routine",
  teaser: "✍️ 🗣️ 📖 The teacher asks what you are doing. Can you say “I speak Sanskrit”?",
  rhythm: "build",
  minutes: 6,
  prerequisites: [4, 31],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["लिखति, वदति, पाठः, शिक्षकः and संस्कृतम्, with पठति from lesson 4. A reviewer should check"],
  steps: [
    {
      kind: "explain", id: "hook", title: "The teacher walks in",
      body: "Meet the {शिक्षकः|śikṣakaḥ}, the teacher. Two new actions: **{लिखति|likhati}** writes, and **{वदति|vadati}** speaks. You already know {पठति|paṭhati}, reads. **{पाठः|pāṭhaḥ}** is a lesson, and **{संस्कृतम्|saṃskṛtam}** is Sanskrit.",
    },
    {
      kind: "demo", id: "class", title: "Answer the teacher", widget: "chat",
      prompt: "You are Rāma. Choose your reply.", requiredInteractions: 3,
      turns: [
        {
          from: "Teacher", says: "{सुप्रभातं राम|suprabhātaṃ rāma}! {भवान् किं करोति|bhavān kiṃ karoti}?", english: "Good morning, Rāma! What are you doing?",
          replies: [
            { text: "{अहं लिखामि|ahaṃ likhāmi}", correct: true, why: "I am writing." },
            { text: "{अहं लिखति|ahaṃ likhati}", correct: false, why: "With {अहं|ahaṃ} use -मि." },
            { text: "{मम नाम रामः|mama nāma rāmaḥ}", correct: false, why: "That gives your name, not what you are doing." },
          ],
        },
        {
          from: "Teacher", says: "{भवान् किं पठति|bhavān kiṃ paṭhati}?", english: "What are you reading?",
          replies: [
            { text: "{अहं पाठं पठामि|ahaṃ pāṭhaṃ paṭhāmi}", correct: true, why: "I am reading the lesson." },
            { text: "{अहं पाठं खादामि|ahaṃ pāṭhaṃ khādāmi}", correct: false, why: "Please do not eat the lesson!" },
            { text: "{अहं पाठं पठति|ahaṃ pāṭhaṃ paṭhati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
          ],
        },
        {
          from: "Teacher", says: "{भवान् संस्कृतं वदति|bhavān saṃskṛtaṃ vadati}?", english: "Do you speak Sanskrit?",
          replies: [
            { text: "{आम्, अहं संस्कृतं वदामि|ām, ahaṃ saṃskṛtaṃ vadāmi}", correct: true, why: "Yes, I speak Sanskrit. And you just did!" },
            { text: "{आम्, अहं संस्कृतं पश्यामि|ām, ahaṃ saṃskṛtaṃ paśyāmi}", correct: false, why: "That says you see Sanskrit." },
            { text: "{आम्, भवान् संस्कृतं वदति|ām, bhavān saṃskṛtaṃ vadati}", correct: false, why: "That says “you speak”. Talk about yourself with {अहं|ahaṃ}." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-write", type: "choice", guided: true,
      prompt: "✍️ Which word means “writes”?",
      hint: "Think of lekh, as in lekhana (writing).",
      options: [
        { text: "{लिखति|likhati}", correct: true, why: "Yes: writes." },
        { text: "{वदति|vadati}", correct: false, why: "That is speaks." },
        { text: "{पठति|paṭhati}", correct: false, why: "That is reads." },
      ],
    },
    {
      kind: "exercise", id: "q-speak", type: "choice", reviewItem: true,
      prompt: "🗣️ How do you say “I speak Sanskrit”?",
      options: [
        { text: "{अहं संस्कृतं वदामि|ahaṃ saṃskṛtaṃ vadāmi}", correct: true, why: "Yes: I + Sanskrit (with -ṃ) + speak." },
        { text: "{अहं संस्कृतं वदति|ahaṃ saṃskṛtaṃ vadati}", correct: false, why: "-ति is for he or she." },
        { text: "{अहं संस्कृतं लिखामि|ahaṃ saṃskṛtaṃ likhāmi}", correct: false, why: "That says I write Sanskrit." },
      ],
    },
    {
      kind: "exercise", id: "q-read", type: "tiles", reviewItem: true,
      prompt: "Say “Sītā reads a book.”",
      tiles: ["{सीता|sītā}", "{पुस्तकं|pustakaṃ}", "{पठति|paṭhati}", "{पठामि|paṭhāmi}", "{लिखति|likhati}"],
      answer: ["{सीता|sītā}", "{पुस्तकं|pustakaṃ}", "{पठति|paṭhati}"],
      why: "Sītā + book (with -ṃ) + reads.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each picture with its word.",
      pairs: [["✍️", "{लिखति|likhati}"], ["🗣️", "{वदति|vadati}"], ["📖", "{पठति|paṭhati}"], ["🧑‍🏫", "{शिक्षकः|śikṣakaḥ}"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{लिखामि|likhāmi} I write · {वदामि|vadāmi} I speak · {पठामि|paṭhāmi} I read · {शिक्षकः|śikṣakaḥ} teacher · {पाठः|pāṭhaḥ} lesson",
      example: { dev: "अहं संस्कृतं वदामि।", iast: "ahaṃ saṃskṛtaṃ vadāmi." },
    },
  ],
};
