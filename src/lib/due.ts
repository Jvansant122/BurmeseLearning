import type { Progress } from './progress.ts';
import { items } from './catalog.ts';

/** A review never shows more than this, so a long break isn't punished. */
export const REVIEW_SIZE = 20;

/** Items due today or earlier, weakest first. */
export function dueItems(p: Progress, today: number): number[] {
  return [...p.items]
    .filter(([n, state]) => state.due <= today && items.has(n))
    .sort(([, a], [, b]) => a.stage - b.stage || a.due - b.due)
    .map(([n]) => n);
}
