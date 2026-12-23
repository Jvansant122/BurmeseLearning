/**
 * Consonants, vowel signs and marks.
 *
 * `n` shares one number line with the words in words.ts, so letters start at
 * 200 to leave room for more words. The same rule applies: never renumber.
 *
 * `show` is what the learner sees. Signs are shown on က so their position is
 * clear. `sound` must be readable on its own, because quizzes use it as an
 * answer. `eg` is the `n` of a word that contains the letter.
 */
export type LetterKind = 'consonant' | 'vowel' | 'mark';

export interface Letter {
  n: number;
  kind: LetterKind;
  show: string;
  say: string;
  sound: string;
  note?: string;
  eg: number;
}

export const letters: Letter[] = [
  { n: 200, kind: 'consonant', show: 'က', say: 'kạh', sound: 'k, no puff of air', eg: 54 },
  { n: 201, kind: 'consonant', show: 'မ', say: 'mạh', sound: 'm, as in map', eg: 0 },
  { n: 202, kind: 'consonant', show: 'လ', say: 'lạh', sound: 'l, as in let', eg: 1 },
  { n: 203, kind: 'consonant', show: 'ပ', say: 'pạh', sound: 'p, no puff of air', eg: 5, note: 'Inside a phrase it often softens to b, as it does here.' },
  { n: 204, kind: 'consonant', show: 'တ', say: 'tạh', sound: 't, no puff of air', eg: 4, note: 'Inside a phrase it often softens to d. This phrase has both sounds.' },
  { n: 205, kind: 'consonant', show: 'န', say: 'nạh', sound: 'n, as in net', eg: 13 },
  { n: 206, kind: 'consonant', show: 'ခ', say: 'hkạh', sound: 'k with a puff of air', eg: 11 },
  { n: 207, kind: 'consonant', show: 'ရ', say: 'yạh', sound: 'y', eg: 5 },
  { n: 208, kind: 'consonant', show: 'ည', say: 'nyạh', sound: 'ny, as in canyon', eg: 45, note: 'At the end of a syllable it is not an ny sound. It changes the vowel instead.' },
  { n: 209, kind: 'consonant', show: 'ဒ', say: 'dạh', sound: 'd', eg: 22 },
  { n: 210, kind: 'consonant', show: 'ဘ', say: 'bạh', sound: 'b', eg: 23 },
  { n: 211, kind: 'consonant', show: 'ထ', say: 'htạh', sound: 't with a puff of air', eg: 26 },
  { n: 212, kind: 'consonant', show: 'ဖ', say: 'hpạh', sound: 'p with a puff of air', eg: 17, note: 'This is never an f sound.' },
  { n: 213, kind: 'consonant', show: 'ဆ', say: 'hsạh', sound: 's with a puff of air', eg: 32 },
  { n: 214, kind: 'consonant', show: 'င', say: 'ngạh', sound: 'ng, as in sing', eg: 28 },
  { n: 215, kind: 'consonant', show: 'စ', say: 'sạh', sound: 's', eg: 47 },
  { n: 216, kind: 'consonant', show: 'သ', say: 'thạh', sound: 'th, as in thin', eg: 36 },
  { n: 217, kind: 'consonant', show: 'ယ', say: 'yạh', sound: 'y', eg: 20 },
  { n: 218, kind: 'consonant', show: 'ဈ', say: 'zạh', sound: 'z', eg: 60 },
  { n: 219, kind: 'consonant', show: 'ဇ', say: 'zạh', sound: 'z', eg: 4 },
  { n: 220, kind: 'consonant', show: 'ဝ', say: 'wạh', sound: 'w', eg: 78 },
  { n: 221, kind: 'consonant', show: 'အ', say: 'ạh', sound: 'no consonant, it holds a vowel', eg: 16 },
  { n: 222, kind: 'consonant', show: 'ဟ', say: 'hạh', sound: 'h', eg: 80 },
  { n: 223, kind: 'consonant', show: 'ဂ', say: 'gạh', sound: 'g', eg: 0 },
  { n: 224, kind: 'consonant', show: 'ဗ', say: 'bạh', sound: 'b', eg: 11 },

  { n: 240, kind: 'vowel', show: 'ကာ', say: 'kah', sound: 'ah, held longer', note: 'After some letters it is written tall, as ါ, so it can’t be mistaken for another letter.', eg: 23 },
  { n: 241, kind: 'vowel', show: 'ကေ', say: 'kay', sound: 'ay', note: 'It is written before the letter but said after it.', eg: 25 },
  { n: 242, kind: 'vowel', show: 'ကဲ', say: 'kéh', sound: 'eh', eg: 24 },
  { n: 243, kind: 'vowel', show: 'ကိ', say: 'kẹe', sound: 'ee, short', eg: 53 },
  { n: 244, kind: 'vowel', show: 'ကု', say: 'kọo', sound: 'oo, short', eg: 63 },
  { n: 245, kind: 'vowel', show: 'ကော', say: 'káw', sound: 'aw', note: 'The two parts wrap around the letter.', eg: 88 },
  { n: 246, kind: 'vowel', show: 'ကူ', say: 'koo', sound: 'oo', eg: 55 },
  { n: 247, kind: 'vowel', show: 'ကို', say: 'koh', sound: 'oh', note: 'One part above and one below make a single sound.', eg: 80 },
  { n: 248, kind: 'vowel', show: 'ကီ', say: 'kee', sound: 'ee', eg: 68 },

  { n: 260, kind: 'mark', show: 'က\u1038', say: 'káh', sound: 'high tone (written á here)', note: 'The two dots come after the syllable.', eg: 1 },
  { n: 261, kind: 'mark', show: 'က\u1037', say: 'kạh', sound: 'creaky tone, short and tight (written ạ here)', note: 'One small dot underneath.', eg: 44 },
  { n: 262, kind: 'mark', show: 'က\u103A', say: 'k', sound: 'ends the syllable', note: 'It switches off the letter’s “ah”. A final k, t or p becomes a sudden stop, written ’ here.', eg: 34 },
  { n: 263, kind: 'mark', show: 'က\u103B', say: 'jạh', sound: 'adds y (with k it makes j)', eg: 59 },
  { n: 264, kind: 'mark', show: 'က\u103D', say: 'kwạh', sound: 'adds w', eg: 30 },
  { n: 265, kind: 'mark', show: 'မ\u103E', say: 'hmạh', sound: 'adds a breath before the sound', note: 'With ရ it makes sh, as in ရှ.', eg: 71 },
  { n: 266, kind: 'mark', show: 'က\u1036', say: 'kahn', sound: 'ends in a nasal n', eg: 81 },
  { n: 267, kind: 'mark', show: 'က\u103C', say: 'jạh', sound: 'adds y (with k it makes j)', note: 'It wraps around the front of the letter.', eg: 66 },
];

/** Shown on the letters page only. These are rare in everyday words. */
export const rareLetters = [
  { show: 'ဃ', sound: 'g' },
  { show: 'ဋ', sound: 't' },
  { show: 'ဌ', sound: 'ht' },
  { show: 'ဍ', sound: 'd' },
  { show: 'ဎ', sound: 'd' },
  { show: 'ဏ', sound: 'n' },
  { show: 'ဓ', sound: 'd' },
  { show: 'ဠ', sound: 'l' },
];

export const digits = ['၀', '၁', '၂', '၃', '၄', '၅', '၆', '၇', '၈', '၉'];
