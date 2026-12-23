import { items } from './catalog.ts';
import type { Progress } from './progress.ts';

/** Quick rounds open once this many words are unlocked. */
export const ROUND_MIN = 6;
export const ROUND_SIZE = 8;
export const ROUNDS = 3;

/** Unlocked words, best known first: speed practice needs familiar words. */
export const roundWords = (p: Progress): number[] =>
  [...p.items].filter(([n]) => items.get(n)?.type === 'word').sort(([, a], [, b]) => b.stability - a.stability).map(([n]) => n);
