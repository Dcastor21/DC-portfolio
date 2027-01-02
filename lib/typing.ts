export type TypingFrame = { text: string; delay: number };

const HOLD_MS = 2000;
const DELETE_MS = 28;
const TYPE_MS = 58;

/**
 * Every step of the headline animation: hold a phrase, delete it, type the
 * next. It plays once and ends where it started, so the headline is complete
 * both before and after. `delay` is the wait before a frame is shown.
 */
export function typingFrames(phrases: string[]): TypingFrame[] {
  if (phrases.length < 2) return [];

  return phrases.flatMap((phrase, i) => {
    const from = Array.from(phrase);
    const to = Array.from(phrases[(i + 1) % phrases.length]);
    return [
      ...from.map((_, n) => ({
        text: from.slice(0, from.length - n - 1).join(""),
        delay: n === 0 ? HOLD_MS : DELETE_MS,
      })),
      ...to.map((_, n) => ({ text: to.slice(0, n + 1).join(""), delay: TYPE_MS })),
    ];
  });
}
