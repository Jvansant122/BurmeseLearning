/**
 * Tone marks in the pronunciation line:
 *   nee   low, no mark
 *   née   high
 *   nẹe   creaky (a dot underneath, like the Burmese dot ့)
 *   ni’   stopped
 * The weak "uh" syllable has no tone.
 */
export type Tone = 'low' | 'high' | 'creaky' | 'stopped' | 'weak';

/** Removes tone marks, for searching and for spotting near-identical sounds. */
export const plain = (say: string): string => say.normalize('NFD').replace(/[\u0301\u0323]/g, '').normalize('NFC');

/** The tone shown on one syllable of a pronunciation. */
export function shownTone(syllable: string): Tone {
  const marks = syllable.normalize('NFD');
  if (marks.includes('\u0301')) return 'high';
  if (marks.includes('\u0323')) return 'creaky';
  if (syllable.endsWith('’')) return 'stopped';
  return syllable.endsWith('uh') ? 'weak' : 'low';
}

/** The tone each syllable has by the ordinary rules of Burmese spelling. */
export function spelledTones(my: string): Tone[] {
  const text = my.replace(/\u1004\u103A\u1039/g, '\u1004\u103A').replace(/\u1039/g, '\u103A').replace(/\u103A\u103B/g, '\u103A\u1000\u103B');
  // A letter carrying ် closes the syllable before it.
  const syllables = text.match(/[\u1000-\u1021\u1025][\u102B-\u1038\u103B-\u103E]*\u103A?[\u1037\u1038]*(?:[\u1000-\u1021]\u1037?\u103A[\u1037\u1038]*)*/g) ?? [];
  return syllables.map((s) => {
    if (s.includes('\u1038')) return 'high';
    if (s.includes('\u1037')) return 'creaky';
    if (/[\u1000\u1005\u1010\u1015]\u103A$/.test(s)) return 'stopped';
    if (s.includes('\u103A')) return 'low';
    if (/\u1032|\u1031[\u102B\u102C]/.test(s)) return 'high';
    return /[\u102B\u102C\u102E\u1030\u1031\u1036]|\u102D\u102F/.test(s) ? 'low' : 'creaky';
  });
}
