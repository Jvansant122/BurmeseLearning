import type { Progress } from './progress.ts';
import { items, type Item } from './catalog.ts';
import { dueDay } from './schedule.ts';

/** A review never shows more than this, so a long break isn't punished. */
export const REVIEW_SIZE = 20;

export type Deck = Item['type'];

/** Cards due today or earlier, weakest first. Leave out `deck` for both decks. */
export function dueItems(p: Progress, today: number, deck?: Deck): number[] {
  return [...p.items]
    .filter(([n, state]) => dueDay(state) <= today && items.has(n) && (!deck || items.get(n)!.type === deck))
    .sort(([, a], [, b]) => a.stability - b.stability || dueDay(a) - dueDay(b))
    .map(([n]) => n);
}
