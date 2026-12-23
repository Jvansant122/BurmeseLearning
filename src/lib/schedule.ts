/**
 * When a card comes back. This is FSRS-6 with its published default weights:
 * https://github.com/open-spaced-repetition/awesome-fsrs/wiki/The-Algorithm
 *
 * Each card has a stability (days until the chance of remembering it falls to
 * 90%) and a difficulty (1 to 10). A card comes back when that chance reaches
 * 90%, so its next gap is simply its stability.
 *
 * Cards are multiple choice, so there are two grades: a right answer is "Good"
 * and a wrong one is "Again". Same-day repeats are practice and never reach this
 * file, so the same-day part of FSRS is left out. `npm test` compares the result
 * with the ts-fsrs package.
 */
export interface ItemState {
  stability: number;
  difficulty: number;
  /** Day number (see `dayNumber`) of the last answer that counted. */
  last: number;
}

const W = [
  0.212, 1.2931, 2.3065, 8.2956, 6.4133, 0.8334, 3.0194, 0.001, 1.8722, 0.1666, 0.796,
  1.4835, 0.0614, 0.2629, 1.6483, 0.6014, 1.8729, 0.5425, 0.0912, 0.0658, 0.1542,
] as const;
const AGAIN = 1;
const GOOD = 3;
const EASY = 4;

export const MIN_STABILITY = 0.001;
export const MAX_STABILITY = 36_500;
/** However well a card is known, it comes back at least once a year. */
export const MAX_INTERVAL = 365;

const clamp = (x: number, low: number, high: number) => Math.min(Math.max(x, low), high);
const startingDifficulty = (grade: number) => W[4] - Math.exp((grade - 1) * W[5]) + 1;

const EPOCH = Date.UTC(2026, 0, 1);

/** Whole days since 1 January 2026 on the learner's own calendar. */
export function dayNumber(now: Date): number {
  const local = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((local - EPOCH) / 86_400_000));
}

export const interval = (state: ItemState): number => clamp(Math.round(state.stability), 1, MAX_INTERVAL);
export const dueDay = (state: ItemState): number => state.last + interval(state);

/** The chance of remembering a card `days` after its last answer. */
export const chance = (stability: number, days: number): number =>
  (1 + (0.9 ** (-1 / W[20]) - 1) * (days / stability)) ** -W[20];

/**
 * A card just unlocked by a lesson. It was seen moments before it was answered,
 * so it starts at the "Hard" stability and first comes back tomorrow, not after
 * the two days that "Good" would give.
 */
export function unlocked(today: number, missed = false): ItemState {
  const grade = missed ? AGAIN : GOOD;
  return { stability: missed ? W[0] : W[1], difficulty: clamp(startingDifficulty(grade), 1, 10), last: today };
}

export function afterReview(state: ItemState, right: boolean, today: number): ItemState {
  // Another tab may have answered this card already. Only a card that is due counts.
  if (dueDay(state) > today) return state;
  const { stability: s, difficulty: d } = state;
  const r = chance(s, today - state.last);
  const stability = right
    ? s * (1 + Math.exp(W[8]) * (11 - d) * s ** -W[9] * (Math.exp((1 - r) * W[10]) - 1))
    : Math.min(
        W[11] * d ** -W[12] * ((s + 1) ** W[13] - 1) * Math.exp((1 - r) * W[14]),
        s / Math.exp(W[17] * W[18]),
      );
  const change = -W[6] * ((right ? GOOD : AGAIN) - GOOD);
  const moved = d + (change * (10 - d)) / 9;
  return {
    stability: clamp(stability, MIN_STABILITY, MAX_STABILITY),
    difficulty: clamp(W[7] * startingDifficulty(EASY) + (1 - W[7]) * moved, 1, 10),
    last: today,
  };
}

/** Saves from before FSRS had a stage from 1 to 6 with these fixed gaps in days. */
const OLD_GAPS = [0, 1, 3, 7, 14, 30, 60, 60];

/** Carries an old save over with the same due day. */
export function fromStage(stage: number, due: number): ItemState {
  const gap = OLD_GAPS[stage]!;
  return { stability: gap, difficulty: startingDifficulty(GOOD), last: Math.max(0, due - gap) };
}
