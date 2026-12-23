/** Works out when a learner knows enough letters to read a word unaided. */
import { lessons } from '../data/course.ts';
import { letters } from '../data/letters.ts';
import type { Item } from './catalog.ts';
import type { Progress } from './progress.ts';

/** Before this unit, the pronunciation always shows. */
export const READ_FROM_UNIT = 4;

/** Each letter or sign on its own, longest first so ို is found before ိ. */
const parts = letters
  .map((l): [string, number] => [l.kind === 'consonant' ? l.show : [...l.show].slice(1).join(''), l.n])
  .concat([['\u102B', 240], ['\u1031\u102B', 245]]) // the tall shape of ာ
  .sort(([a], [b]) => b.length - a.length);

/** The letters a word is written with, or null if one of them is never taught. */
export function lettersIn(my: string): number[] | null {
  const found: number[] = [];
  let rest = my;
  while (rest) {
    const part = parts.find(([text]) => rest.startsWith(text));
    if (!part) return null;
    found.push(part[1]);
    rest = rest.slice(part[0].length);
  }
  return found;
}

/** Whether to ask the learner to read this word before showing how it is said. */
export function canRead(item: Item, p: Progress): boolean {
  if (item.type !== 'word' || !lessons.some((l) => l.unit.id >= READ_FROM_UNIT && p.lessons.has(l.bit))) return false;
  return lettersIn(item.my)?.every((n) => p.items.has(n)) ?? false;
}
