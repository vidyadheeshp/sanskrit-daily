/**
 * Runs after build-share-pages. Draws three flashcards (1080 x 1350: hook, quiz, answer) for the newest lessons in
 * the build, using headless Chrome so Devanagari is shaped correctly, and lists them in daily-posts.json for the
 * morning email. Text comes straight from the lesson files. Skips with a warning if no Chrome is found.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { parseInline } from "../src/lib/markup";
import type { ChoiceStep, Lesson } from "../src/lib/schema";
import { publishThrough } from "../src/lib/schedule";
import { seededShuffle } from "../src/lib/shuffle";
import { esc, loadLessons, readSchedule, root, siteUrl, todayUTC } from "./lib";

/** Cards are drawn only for the last few lessons in the build, to keep builds quick. */
const NEWEST = 5;

const chrome = [
  process.env.CHROME_PATH,
  "/usr/bin/google-chrome",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
].find((p) => p && existsSync(p));

const dist = join(root, "dist");
const schedule = readSchedule();
const site = siteUrl(schedule);
const postsPath = join(dist, "daily-posts.json");

/** Lesson markup to HTML: Sanskrit shows as Devanagari with the romanisation after it. */
function rich(src: string): string {
  return parseInline(src)
    .map((t) => {
      if (t.t === "sk") return `<span class="sk">${esc(t.dev)}</span> <span class="iast">(${esc(t.iast)})</span>`;
      if (t.t === "b") return `<b>${rich(t.text)}</b>`;
      if (t.t === "i") return `<i>${rich(t.text)}</i>`;
      return esc(t.text);
    })
    .join("");
}

/** The first choice question short enough to fit on a card, preferring one without a hint. */
function quizOf(l: Lesson): ChoiceStep | undefined {
  const fits = l.steps.filter(
    (s): s is ChoiceStep =>
      s.kind === "exercise" &&
      s.type === "choice" &&
      s.options.length <= 4 &&
      s.prompt.length <= 140 &&
      s.options.every((o) => o.text.length <= 80),
  );
  return fits.find((s) => !s.guided) ?? fits[0];
}

function page(n: number, tag: string, content: string, foot: string): string {
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { width: 1080px; height: 1350px; overflow: hidden; background: #fbf6ec; color: #2b2118;
    font-family: "Segoe UI", "Noto Sans", "Noto Sans Devanagari", "Nirmala UI", sans-serif; }
  .card { height: 1350px; padding: 64px 72px; display: flex; flex-direction: column; border: 18px solid #8a3b12; }
  header { display: flex; justify-content: space-between; font-size: 34px; color: #8a3b12; font-weight: 700; }
  main { flex: 1; min-height: 0; display: flex; flex-direction: column; justify-content: center; gap: 36px; }
  .tag { align-self: flex-start; background: #8a3b12; color: #fffdf8; border-radius: 99px; padding: 10px 30px; font-size: 30px; }
  h1 { font-size: 72px; line-height: 1.25; }
  .big { font-size: 48px; line-height: 1.45; }
  .opt { background: #fffdf8; border: 3px solid #e2d4bd; border-radius: 22px; padding: 22px 32px; font-size: 42px; line-height: 1.4; }
  .right { background: #e3f1e4; border-color: #2b6a37; }
  .sk { font-family: "Noto Sans Devanagari", "Nirmala UI", sans-serif; }
  .iast { color: #6e5f4e; font-size: 0.8em; }
  footer { border-top: 3px solid #e2d4bd; padding-top: 24px; font-size: 30px; line-height: 1.5; color: #6e5f4e; text-align: center; }
  </style></head><body><div class="card">
  <header><span><span class="sk">दिने दिने</span> · Dine Dine</span><span>Lesson ${n}</span></header>
  <main><div class="tag">${esc(tag)}</div>${content}</main>
  <footer>${foot}</footer></div></body></html>`;
}

function cardsFor(l: Lesson): string[] {
  const link = esc(site.replace(/^https?:\/\//, "").replace(/\/$/, ""));
  const foot = `Sanskrit, one small lesson a day · Free, no login<br>${link}`;
  const cards = [page(l.number, "Today", `<h1>${rich(l.title)}</h1><p class="big">${rich(l.teaser)}</p>`, foot)];
  const quiz = quizOf(l);
  if (quiz) {
    const options = seededShuffle(quiz.options, `card-${l.number}`);
    const letter = (i: number) => "ABCD"[i];
    const list = options.map((o, i) => `<div class="opt"><b>${letter(i)}.</b> ${rich(o.text)}</div>`).join("");
    cards.push(page(l.number, "Quiz: what is your answer?", `<p class="big">${rich(quiz.prompt)}</p>${list}`, foot));
    const i = options.findIndex((o) => o.correct);
    cards.push(
      page(
        l.number,
        "Answer",
        `<p class="big">${rich(quiz.prompt)}</p><div class="opt right"><b>${letter(i)}.</b> ${rich(options[i].text)}</div><p class="big">${rich(options[i].why)}</p>`,
        foot,
      ),
    );
  }
  return cards;
}

if (!chrome) {
  console.warn("[cards] no Chrome or Edge found (set CHROME_PATH); no flashcards drawn.");
} else if (!site || !existsSync(postsPath)) {
  console.warn("[cards] no daily-posts.json (is SITE_URL set?); no flashcards drawn.");
} else {
  const through = publishThrough(todayUTC(), schedule);
  const lessons = (await loadLessons()).filter((l) => l.number <= through).slice(-NEWEST);
  const data = JSON.parse(readFileSync(postsPath, "utf8"));
  const work = mkdtempSync(join(tmpdir(), "cards-"));
  let drawn = 0;
  for (const l of lessons) {
    const dir = join(dist, "cards", String(l.number));
    mkdirSync(dir, { recursive: true });
    const urls = cardsFor(l).map((html, i) => {
      const source = join(work, `${l.number}-${i + 1}.html`);
      const target = join(dir, `${i + 1}.png`);
      writeFileSync(source, html);
      execFileSync(
        chrome,
        [
          "--headless=new",
          "--disable-gpu",
          "--hide-scrollbars",
          "--force-device-scale-factor=1",
          "--window-size=1080,1350",
          `--user-data-dir=${join(work, "profile")}`,
          `--screenshot=${target}`,
          pathToFileURL(source).href,
        ],
        { stdio: "ignore", timeout: 60_000 },
      );
      if (!existsSync(target)) throw new Error(`[cards] Chrome did not write ${target}`);
      drawn++;
      return `${site}cards/${l.number}/${i + 1}.png`;
    });
    const post = data.posts.find((p: { number: number }) => p.number === l.number);
    if (post) Object.assign(post, { cards: urls, reviewed: l.reviewed });
  }
  writeFileSync(postsPath, JSON.stringify(data));
  try {
    rmSync(work, { recursive: true, force: true });
  } catch {
    /* Windows can keep the browser profile locked for a moment; it is in the temp folder. */
  }
  console.log(`[cards] drew ${drawn} flashcard(s) for lessons ${lessons[0]?.number}–${lessons.at(-1)?.number}`);
}
