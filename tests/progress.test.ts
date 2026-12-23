import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COOKIE, cookieFor, decode, emptyProgress, encode, MAX_ENCODED, readCookie, recordDay } from '../src/lib/progress.ts';
import { FSRS6_DEFAULT_WEIGHTS, FSRS6Model } from 'ts-fsrs/models/fsrs-6';
import { afterReview, chance, dayNumber, dueDay, interval, MAX_INTERVAL, unlocked, type ItemState } from '../src/lib/schedule.ts';
import { items } from '../src/lib/catalog.ts';
import { lessons } from '../src/data/course.ts';

const full = () => {
  const p = emptyProgress();
  p.hideSay = true;
  p.saves = 4_000_000_000;
  p.lastDay = 356;
  p.daysStudied = 90;
  for (const l of lessons) p.lessons.add(l.bit);
  for (const n of items.keys()) p.items.set(n, { stability: 0.2 * 1.03 ** n, difficulty: 1 + (n % 10) * 0.9, last: 300 + n });
  return p;
};

test('saves and reads back unchanged', () => {
  assert.deepEqual(decode(encode(emptyProgress())), emptyProgress());
  const before = full();
  const after = decode(encode(before))!;
  assert.deepEqual({ ...after, items: 0 }, { ...before, items: 0 });
  assert.deepEqual([...after.items.keys()].sort(), [...before.items.keys()].sort());
  for (const [n, state] of before.items) {
    const kept = after.items.get(n)!;
    assert.equal(kept.last, state.last);
    assert.ok(Math.abs(kept.stability / state.stability - 1) < 0.005, `card ${n} stability`);
    assert.ok(Math.abs(kept.difficulty - state.difficulty) < 0.02, `card ${n} difficulty`);
  }
  assert.equal(encode(after), encode(before), 'saving again changes nothing');
});

// If this fails, existing learners would lose their progress. Do not update the
// text: raise VERSION and keep reading versions 1 and 2.
test('still reads a version 1 save', () => {
  const p = decode('AQAAAgAAAAIBZAABAQAAAAAAAAAhZWFrwhE54A');
  assert.ok(p);
  assert.deepEqual([...p.lessons], [0]);
  // Moved to FSRS with the same gaps and due days: 1 day and 7 days.
  assert.deepEqual([...p.items].map(([n, s]) => [n, interval(s), dueDay(s)]), [[0, 1, 357], [1, 7, 363]]);
  const again = decode(encode(p))!;
  assert.deepEqual([...again.items].map(([n, s]) => [n, interval(s), dueDay(s)]), [[0, 1, 357], [1, 7, 363]]);
});

test('still reads a version 2 save', () => {
  const p = decode('AgAAAgAAAAIBZAABAQAAAAAAAAALIQNLCvR03lOrEXg');
  assert.ok(p);
  assert.deepEqual([...p.lessons], [0]);
  assert.deepEqual([...p.items].map(([n, s]) => [n, s.last, interval(s), Math.round(s.difficulty)]), [[0, 356, 1, 2], [1, 350, 40, 6]]);
});

test('everything learned fits in one cookie', () => {
  const size = encode(full()).length;
  console.log(`finished learner: ${size} characters`);
  assert.ok(size < 2_000 && cookieFor(encode(full()), '/').split(';')[0]!.length < 4_096);
});

test('damaged, cut short, foreign or oversized saves are refused', () => {
  const good = encode(full());
  const swapped = good.slice(0, 40) + (good[40] === 'A' ? 'B' : 'A') + good.slice(41);
  for (const bad of ['', 'x', good.slice(0, -5), swapped, good + 'AAAA', '<script>', 'A'.repeat(MAX_ENCODED + 1)]) {
    assert.equal(decode(bad), null);
  }
});

test('finds its own cookie among others', () => {
  assert.equal(readCookie(`a=1; ${COOKIE}=abc; b=2`), 'abc');
  assert.equal(readCookie(`x${COOKIE}=abc`), null);
});

test('the schedule matches the FSRS-6 reference', () => {
  const model = FSRS6Model.create({ config: { weights: [...FSRS6_DEFAULT_WEIGHTS], enableShortTerm: true, numRelearningSteps: 0 } });
  for (const answers of ['RRRRRR', 'RWRRWR', 'WWWWWW', 'RRRRWR']) {
    for (const late of [0, 1, 25]) {
      let state: ItemState = unlocked(10);
      for (const answer of answers) {
        const today = dueDay(state) + late;
        const elapsedDays = today - state.last;
        const right = answer === 'R';
        const { stability, difficulty } = state;
        const want = model.step({ memoryState: { stability, difficulty }, rating: right ? 3 : 1, elapsedDays });
        assert.ok(Math.abs(chance(stability, elapsedDays) - model.forgettingCurve({ stability, difficulty }, elapsedDays)) < 1e-5);
        state = afterReview(state, right, today);
        assert.ok(Math.abs(state.stability / want.stability - 1) < 1e-4, `${answers}+${late}: ${state.stability}, not ${want.stability}`);
        assert.ok(Math.abs(state.difficulty - want.difficulty) < 1e-4);
        assert.equal(interval(state), Math.min(model.nextInterval(want, 0.9), MAX_INTERVAL));
      }
    }
  }
});

test('cards start tomorrow, wait longer when known and return soon when missed', () => {
  const fresh = unlocked(10);
  assert.equal(dueDay(fresh), 11);
  assert.equal(dueDay(unlocked(10, true)), 11);
  assert.deepEqual(afterReview(fresh, false, 10), fresh, 'an answer before the due day changes nothing');
  let s = fresh;
  const gaps = [];
  for (let i = 0; i < 7; i++) {
    s = afterReview(s, true, dueDay(s));
    gaps.push(interval(s));
  }
  console.log(`gaps after right answers: ${gaps.join(', ')} days`);
  assert.deepEqual(gaps, [...gaps].sort((a, b) => a - b));
  assert.equal(gaps.at(-1), MAX_INTERVAL);
  assert.ok(interval(afterReview(s, false, dueDay(s))) < 15);
  const weak = afterReview(unlocked(10, true), true, 11);
  assert.ok(weak.stability < afterReview(fresh, true, 11).stability, 'missed in the lesson grows slower');
});

test('days follow the local calendar and count once', () => {
  assert.equal(dayNumber(new Date(2026, 0, 1, 23, 59)), 0);
  assert.equal(dayNumber(new Date(2026, 0, 2, 0, 1)), 1);
  assert.equal(dayNumber(new Date(2026, 11, 23)), 356);
  const p = emptyProgress();
  recordDay(p, 0); recordDay(p, 0); recordDay(p, 9);
  assert.equal(p.daysStudied, 2);
});
