import { words, type Word } from '../data/words.ts';
import { letters, type Letter } from '../data/letters.ts';
import { lessons } from '../data/course.ts';

export type Item = ({ type: 'word' } & Word) | ({ type: 'letter' } & Letter);

export const items = new Map<number, Item>([
  ...words.map((w): [number, Item] => [w.n, { type: 'word', ...w }]),
  ...letters.map((l): [number, Item] => [l.n, { type: 'letter', ...l }]),
]);

export const wordByN = new Map(words.map((w) => [w.n, w]));

/** Where each item is first taught, as an index into `lessons`. */
export const taughtIn = new Map<number, number>();
lessons.forEach((lesson, i) => {
  for (const n of [...lesson.words, ...lesson.letters]) taughtIn.set(n, i);
});

/** What the learner reads on the front of a card. */
export const face = (item: Item): string =>
  item.type === 'letter' ? item.show : item.digit ? `${item.digit} ${item.my}` : item.my;

/** What a card means: English for words, the sound for letters. */
export const meaning = (item: Item): string => (item.type === 'letter' ? item.sound : item.en);
