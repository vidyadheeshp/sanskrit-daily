/** Sharing helpers. Pure: nothing is sent anywhere — the text is copied or handed to the OS share sheet. */

/** URL of the per-lesson share page (static page with link-preview tags that opens the lesson). */
export function shareUrl(n: number, origin: string, base: string): string {
  try {
    return new URL(`d/${n}/`, new URL(base, origin)).href;
  } catch {
    return `${base}d/${n}/`;
  }
}

type Score = { right: number; total: number };

/** The teaser, plus the learner's own result when there is one. */
export function shareMessage(lesson: { teaser: string }, score?: Score): string {
  return score?.total ? `${lesson.teaser}\nI got ${score.right} of ${score.total} right on the first try.` : lesson.teaser;
}

export function shareText(lesson: { number: number; teaser: string }, url: string, score?: Score): string {
  return `Sanskrit Daily #${lesson.number} — ${shareMessage(lesson, score)}\n${url}`;
}
