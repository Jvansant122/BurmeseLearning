/** Days until the next review, by stage. Stage 0 means not learned yet. */
export const INTERVALS = [0, 1, 3, 7, 14, 30, 60] as const;
export const MAX_STAGE = INTERVALS.length - 1;

export interface ItemState {
  stage: number;
  /** Day number (see `dayNumber`) when the item should come back. */
  due: number;
}

const EPOCH = Date.UTC(2026, 0, 1);

/** Whole days since 1 January 2026 on the learner's own calendar. */
export function dayNumber(now: Date): number {
  const local = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((local - EPOCH) / 86_400_000));
}

export function firstLearned(today: number): ItemState {
  return { stage: 1, due: today + INTERVALS[1] };
}

export function afterReview(state: ItemState, remembered: boolean, today: number): ItemState {
  // An early or repeated answer on a day it isn't due must not push it further out.
  if (remembered && state.due > today) return state;
  const stage = remembered ? Math.min(state.stage + 1, MAX_STAGE) : 1;
  return { stage, due: today + INTERVALS[stage]! };
}
