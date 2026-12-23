import assert from 'node:assert/strict';
import { test } from 'node:test';
import { COOKIE, cookieFor, decode, emptyProgress, encode, MAX_ENCODED, readCookie, recordDay } from '../src/lib/progress.ts';
import { afterReview, dayNumber, firstLearned, MAX_STAGE } from '../src/lib/schedule.ts';
import { items } from '../src/lib/catalog.ts';
import { lessons } from '../src/data/course.ts';

const full = () => {
  const p = emptyProgress();
  p.hideSay = true;
  p.saves = 4_000_000_000;
  p.lastDay = 356;
  p.daysStudied = 90;
  for (const l of lessons) p.lessons.add(l.bit);
  for (const n of items.keys()) p.items.set(n, { stage: (n % MAX_STAGE) + 1, due: 300 + n });
  return p;
};

test('saves and reads back unchanged', () => {
  assert.deepEqual(decode(encode(emptyProgress())), emptyProgress());
  assert.deepEqual(decode(encode(full())), full());
});

// If this fails, existing learners would lose their progress. Do not update the
// text: raise VERSION and keep reading version 1.
test('still reads a version 1 save', () => {
  const p = decode('AQAAAgAAAAIBZAABAQAAAAAAAAAhZWFrwhE54A');
  assert.ok(p);
  assert.deepEqual([...p.lessons], [0]);
  assert.deepEqual([...p.items], [[0, { stage: 1, due: 357 }], [1, { stage: 3, due: 363 }]]);
});

test('everything learned fits in one cookie', () => {
  const size = encode(full()).length;
  console.log(`finished learner: ${size} characters`);
  assert.ok(size < 1_000 && cookieFor(encode(full()), '/').split(';')[0]!.length < 4_096);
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

test('reviews move out on success and restart on a miss', () => {
  let s = firstLearned(10);
  assert.deepEqual(s, { stage: 1, due: 11 });
  assert.deepEqual(afterReview(s, true, 10), s, 'answering early changes nothing');
  const gaps = [];
  for (let today = s.due; gaps.length < 7; today = s.due) {
    s = afterReview(s, true, today);
    gaps.push(s.due - today);
  }
  assert.deepEqual(gaps, [3, 7, 14, 30, 60, 60, 60]);
  assert.deepEqual(afterReview(s, false, 500), { stage: 1, due: 501 });
});

test('days follow the local calendar and count once', () => {
  assert.equal(dayNumber(new Date(2026, 0, 1, 23, 59)), 0);
  assert.equal(dayNumber(new Date(2026, 0, 2, 0, 1)), 1);
  assert.equal(dayNumber(new Date(2026, 11, 23)), 356);
  const p = emptyProgress();
  recordDay(p, 0); recordDay(p, 0); recordDay(p, 9);
  assert.equal(p.daysStudied, 2);
});
