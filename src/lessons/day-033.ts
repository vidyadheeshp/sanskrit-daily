import type { Lesson } from "../lib/schema";

export const lesson: Lesson = {
  number: 33,
  title: "Playtime with friends",
  concept: "daily-routine",
  teaser: "🏃 😄 ⚽ School is over. Who runs, who laughs, who plays? Find the pairs before you forget them.",
  rhythm: "recognize",
  minutes: 6,
  prerequisites: [15, 31],
  credits: ["Draft written with Claude; awaiting review"],
  reviewed: false,
  sources: ["क्रीडति, धावति, हसति and मित्रम् (neuter, used with एतत्). Words are written apart, without sandhi. A reviewer should check"],
  steps: [
    {
      kind: "explain", id: "hook", title: "School is over",
      body: [
        "Time to play! **{क्रीडति|krīḍati}** plays, **{धावति|dhāvati}** runs, **{हसति|hasati}** laughs.",
        "Sītā brings a friend: {एतत् मम मित्रम्|etat mama mitram}, “this is my friend”.",
        "{रामः धावति|rāmaḥ dhāvati}: Rāma runs. {सीता हसति|sītā hasati}: Sītā laughs.",
      ].join("\n"),
    },
    {
      kind: "demo", id: "memory", title: "Find the pairs", widget: "memory",
      prompt: "Flip two cards at a time. Match each picture with its word.", requiredInteractions: 6,
      pairs: [
        ["⚽", "{क्रीडति|krīḍati}"],
        ["🏃", "{धावति|dhāvati}"],
        ["😄", "{हसति|hasati}"],
        ["🤝", "{मित्रम्|mitram}"],
        ["🐕", "{शुनकः|śunakaḥ}"],
        ["🌳", "{वृक्षः|vṛkṣaḥ}"],
      ],
    },
    {
      kind: "demo", id: "chat", title: "Rāma asks", widget: "chat",
      prompt: "You are Sītā. Choose your reply.", requiredInteractions: 2,
      turns: [
        {
          from: "Rāma", says: "{भवती किं करोति|bhavatī kiṃ karoti}?", english: "What are you doing?",
          replies: [
            { text: "{अहं क्रीडामि|ahaṃ krīḍāmi}", correct: true, why: "I am playing." },
            { text: "{अहं क्रीडति|ahaṃ krīḍati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
            { text: "{मम नाम सीता|mama nāma sītā}", correct: false, why: "That gives your name, not what you are doing." },
          ],
        },
        {
          from: "Rāma", says: "{भवती हसति|bhavatī hasati}?", english: "Are you laughing?",
          replies: [
            { text: "{आम्, अहं हसामि|ām, ahaṃ hasāmi}", correct: true, why: "Yes, I am laughing." },
            { text: "{आम्, अहं हसति|ām, ahaṃ hasati}", correct: false, why: "With {अहं|ahaṃ} the verb ends in -मि." },
            { text: "{आम्, भवती हसति|ām, bhavatī hasati}", correct: false, why: "That says “you laugh”. Talk about yourself with {अहं|ahaṃ}." },
          ],
        },
      ],
    },
    {
      kind: "exercise", id: "q-run", type: "choice", guided: true,
      prompt: "🏃 {शुनकः …|śunakaḥ …} The dog runs.",
      hint: "The dog is “it”: the verb ends in -ti.",
      options: [
        { text: "{धावति|dhāvati}", correct: true, why: "Yes: runs." },
        { text: "{हसति|hasati}", correct: false, why: "That is laughs." },
        { text: "{धावामि|dhāvāmi}", correct: false, why: "That is “I run”. Is the dog talking?" },
      ],
    },
    {
      kind: "exercise", id: "q-friend", type: "choice", reviewItem: true,
      prompt: "🤝 How do you introduce your friend?",
      options: [
        { text: "{एतत् मम मित्रम्|etat mama mitram}", correct: true, why: "Yes: this is my friend." },
        { text: "{एतत् मम पात्रम्|etat mama pātram}", correct: false, why: "That says “this is my pot”!" },
        { text: "{तत् कुत्र|tat kutra}", correct: false, why: "That asks where that is." },
      ],
    },
    {
      kind: "exercise", id: "q-play", type: "tiles", reviewItem: true,
      prompt: "Say “I play.”",
      tiles: ["{अहं|ahaṃ}", "{क्रीडामि|krīḍāmi}", "{क्रीडति|krīḍati}", "{धावति|dhāvati}"],
      answer: ["{अहं|ahaṃ}", "{क्रीडामि|krīḍāmi}"],
      why: "With “I”, the verb ends in -मि.",
    },
    {
      kind: "exercise", id: "q-match", type: "match",
      prompt: "Match each “I” form with its meaning.",
      pairs: [["{क्रीडामि|krīḍāmi}", "I play"], ["{धावामि|dhāvāmi}", "I run"], ["{हसामि|hasāmi}", "I laugh"]],
    },
    {
      kind: "recap", id: "recap",
      rule: "{क्रीडति|krīḍati} plays · {धावति|dhāvati} runs · {हसति|hasati} laughs · {मित्रम्|mitram} friend. For “I”: क्रीडामि, धावामि, हसामि.",
      example: { dev: "एतत् मम मित्रम्।", iast: "etat mama mitram." },
    },
  ],
};
