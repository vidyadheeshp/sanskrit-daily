# Curriculum & Roadmap

## Weekly rhythm

A fixed rhythm gives variety without randomness and makes each lesson's *type* predictable.

| Day | Rhythm tag | What the learner does |
|---|---|---|
| Mon | `new` | Meets one new idea (explain + demo) |
| Tue | `recognize` | Spots the idea in examples (match / choice) |
| Wed | `build` | Constructs forms from parts (tiles) |
| Thu | `new` | Second new idea, usually building on Monday |
| Fri | `review` | Mixed recall from the past two weeks |
| Sat | `culture` | A verse, a numeral system, a word-origin story |
| Sun | `challenge` | A light puzzle (e.g. a prahelika) — optional |

Because lessons are numbered from launch day, not from Monday, the rhythm is a *content
design guide*, not enforced in code. (`rhythm` is metadata used for the Archive filter.)

## Learning arc

Two tracks run side by side so beginners get something usable on day 1 *and* a foundation:

- **Conversation track** — everyday phrases, taught as tiny sentences whose pieces you can see
  (greetings, "What is your name?", "What are you doing?"). Inspired by the Samskrita Bharati
  "simple Sanskrit sentences" leaflet; see [CONTENT-REVIEW.md](CONTENT-REVIEW.md) on permission.
- **Foundations track** — sounds and letters, then sandhi, then words, sentences and verse.

Days 1–7 are all conversation; after that the two tracks alternate.

## First 28 days (draft — subject to scholar review)

| # | Rhythm | Lesson idea | Status |
|---|---|---|---|
| 1 | new | **Say hello** — namaste, svāgatam, dhanyavādāḥ, kṛpayā, kṣamyatām, punaḥ milāmaḥ | built |
| 2 | new | **"What is your name?"** — *bhavataḥ nāma kim?* / *mama nāma …* (no word for "is") | built |
| 3 | new | **"What are you doing?"** — *ahaṃ* / *bhavān* and the **-ti → -mi** switch | built |
| 4 | new | **Read, drink, go** — *paṭhāmi, pibāmi, gacchāmi* and the hidden "stretch" pattern | built |
| 5 | build | **Answer by tweaking the question** — *bhavān kiṃ pibati? → ahaṃ jalaṃ pibāmi* | built |
| 6 | new | **The little dot** — the -ṃ ending: the thing the action lands on (*jalaṃ, pustakaṃ, devālayaṃ*) | built |
| 7 | review | **Week 1** — a whole conversation, hello to "what are you reading?" | built |
| 8 | new | The five places in the mouth | draft written |
| 9 | recognize | Sort letters by place | draft written |
| 10 | build | Build the varga chart: 5 groups × 5 letters | draft written |
| 11 | new | **Why *tat + ca* → *tac ca*?** — final dental meets a palatal | draft written (was the unpublished sandhi draft) |
| 12 | recognize | Predict the joined form | draft written |
| 13 | build | Build the joined form | draft written |
| 14 | review | Fortnight review (weeks 1 and 2 mixed) | draft written |
| 15 | new | **What is this?** *etat kim?* and everyday objects | draft written |
| 16 | recognize | This or that: *etat / tat* | draft written |
| 17 | new | **Where?** *kutra, atra, tatra* | draft written |
| 18 | build | **Where are you going?** | draft written |
| 19 | new | **Numbers 1 to 10**, with a number game | draft written |
| 20 | challenge | Number games and big numbers (100 to a crore) | draft written |
| 21 | review | Week 3 review | draft written |
| 22 | new | **Your face:** mukham, netram, karṇaḥ, nāsikā, jihvā, dantaḥ (with emoji) | draft written |
| 23 | culture | The sound groups are named after body parts (kaṇṭhya, tālavya…) | draft written |
| 24 | new | **Head, hands and feet:** śiraḥ, keśaḥ, bāhuḥ, hastaḥ, hṛdayam, pādaḥ | draft written |
| 25 | recognize | Point and name: a picture game | draft written |
| 26 | build | Count your body (with the number game) | draft written |
| 27 | challenge | Body words in everyday words (netradāna, hastākṣara…) | draft written |
| 28 | review | Week 4 review | draft written |
| 29 | new | A day with Sītā and Rāma: good morning, getting up (chat) | draft written |
| 30 | build | Breakfast: khādati, dugdham, annam (memory game) | draft written |
| 31 | challenge | On the way to school: paśyati, animals and trees (riddles) | draft written |
| 32 | build | In the classroom: likhati, vadati, pāṭhaḥ (chat) | draft written |
| 33 | recognize | Playtime: krīḍati, dhāvati, hasati, mitram | draft written |
| 34 | culture | Evening and good night: āgacchati, śubharātriḥ, moon and stars | draft written |
| 35 | review | Week 5 review: one whole day | draft written |
| 36 | new | Who is he? eṣaḥ kaḥ? pitā, bhrātā, putraḥ | draft written |
| 37 | build | Who is she? eṣā kā? mātā, bhaginī, śikṣikā (riddles) | draft written |
| 38 | build | He and she: saḥ, sā | draft written |
| 39 | build | We: vayam, -māḥ verbs | draft written |
| 40 | recognize | Family game day | draft written |
| 41 | culture | Mother tongue, motherland: mātṛ-, pitṛ- in compounds | draft written |
| 42 | review | Week 6 review: my family | draft written |
| 43 | new | Let's go to town: उद्यानम्, आपणः, नदी, पुस्तकालयः | draft written |
| 44 | build | At the shop: इच्छामि, विक्रेता | draft written |
| 45 | new | Colours of the town: रक्तम्, पीतम्, नीलम्, हरितम्, श्वेतम् | draft written |
| 46 | build | Where is it? तत्र, अत्र, अस्ति | draft written |
| 47 | recognize | Town game day | draft written |
| 48 | culture | A home for everything: -आलय words, हिमालयः | draft written |
| 49 | review | Week 7 review: around town | draft written |

> The separate voiced/unvoiced lesson is dropped for now (no audio is planned).

> Week 2 (lessons 8–14) is written as drafts (`reviewed: false`), to be reviewed one by one before each opens. The old sandhi draft is now lesson 11; `src/lessons/drafts/` is empty. The Week 2 weekly check (`src/weeks/week-02.ts`) is written as a draft too.

## Roadmap

**Now (prototype)**
- [x] Architecture & docs
- [x] Lesson player with explain / demo / exercise / recap steps
- [x] Lesson 1 (greetings) end to end
- [x] Sandhi lesson written as a draft (`src/lessons/drafts/`)
- [x] Lesson 2: "What is your name?" (introduces the reusable `word-by-word` widget)
- [x] Lessons 3–7: the rest of week 1 (conversation track)
- [x] Release schedule, date gating, scheduled deploy, share pages, visit counter
- [x] Local progress, notes, spaced review, export/import
- [ ] Scholar review of Lesson 1

**Next**
- [ ] Lessons 2–14 authored (conversation track first)
- [ ] Self-hosted, subsetted Noto Sans Devanagari
- [x] jsdom smoke test that plays Lesson 1 end to end
- [ ] Playwright test in a real browser at phone width
- [ ] Archive filter by rhythm / concept
- [ ] Printable "my notes" page

**Later** (from Future-Enhancements.md)
- [ ] Automatic transliteration + regional scripts (Telugu, Kannada, Grantha…)
- [ ] Culture threads (raga names, Aryabhata, Ayurveda terms)
- [ ] Bhagavad Gita and other literature threads (as one thread among several)
- [ ] Contributor recognition page generated from lesson `credits`
- [ ] Native wrapper (Capacitor) once the web app is stable
- [ ] Audio — deliberately deferred; only revisit with a reviewed source of pronunciation

> At the end of every seven lessons there is a weekly check with a thank-you badge. See [WEEKLY-CHECK.md](WEEKLY-CHECK.md).
