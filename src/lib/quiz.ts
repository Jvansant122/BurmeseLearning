import { plain } from './tone.ts';
import { face, items, meaning, taughtIn, type Item } from './catalog.ts';

export const shuffle = <T>(list: readonly T[], random = Math.random): T[] => {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
};

/** Two items clash when either could be a fair answer to the same question. */
const clash = (a: Item, b: Item): boolean =>
  a.n === b.n || face(a) === face(b) || meaning(a) === meaning(b) || plain(a.say) === plain(b.say) ||
  (a.type === 'word' && b.type === 'word' && a.my === b.my);

/**
 * The right answer plus up to three wrong ones, shuffled. Wrong answers come
 * from what was taught closest to this item, so they are never far ahead. With
 * `known`, those come first, so a card can't be solved by spotting strangers.
 */
export function choices(item: Item, random = Math.random, known?: ReadonlySet<number>): Item[] {
  const home = taughtIn.get(item.n) ?? 0;
  const pool = shuffle([...items.values()], random)
    .filter((other) => other.type === item.type && !clash(item, other) &&
      (item.type !== 'letter' || other.type !== 'letter' || (item.kind === 'consonant') === (other.kind === 'consonant')))
    .sort((a, b) => Number(known?.has(b.n) ?? 0) - Number(known?.has(a.n) ?? 0) || distance(a, home) - distance(b, home));
  const picked: Item[] = [];
  for (const other of pool) {
    if (picked.length === 3) break;
    if (!picked.some((p) => clash(p, other))) picked.push(other);
  }
  return shuffle([item, ...picked], random);
}

const distance = (item: Item, home: number): number => {
  const gap = (taughtIn.get(item.n) ?? 0) - home;
  return gap > 0 ? gap * 2 : -gap;
};
