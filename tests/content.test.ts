import assert from 'node:assert/strict';
import { test } from 'node:test';
import { emptyProgress } from '../src/lib/progress.ts';
import { canRead, lettersIn } from '../src/lib/reading.ts';
import { words } from '../src/data/words.ts';
import { letters, rareLetters } from '../src/data/letters.ts';
import { lessons, units, type Lesson } from '../src/data/course.ts';
import { items, wordByN } from '../src/lib/catalog.ts';
import { isRight } from '../src/data/build.ts';
import { choices } from '../src/lib/quiz.ts';
import { plain, shownTone, spelledTones } from '../src/lib/tone.ts';

const tilesOf = (l: Lesson) => (l.builds ?? []).flatMap((b) => [...b.tiles, ...(b.extra ? [b.extra] : [])]);

const unique = (list: unknown[]) => new Set(list).size === list.length;

test('every item has its own slot', () => {
  assert.ok(unique([...words, ...letters].map((i) => i.n)));
  assert.ok(words.every((w) => w.n < 200));
});

test('every item is complete and uses Unicode Burmese in standard order', () => {
  for (const w of words) {
    assert.match(w.my, /^[\u1000-\u109F]+$/, `word ${w.n}`);
    assert.equal(w.my, w.my.normalize('NFC'), `word ${w.n}`);
    assert.ok(w.say && w.en, `word ${w.n}`);
    assert.doesNotMatch(plain(w.say), /[^a-z’ -]/, `word ${w.n} pronunciation`);
  }
  for (const l of letters) assert.ok(l.show && l.say && l.sound, `letter ${l.n}`);
});

test('every word and letter is taught exactly once', () => {
  assert.deepEqual(lessons.flatMap((l) => l.words).sort((a, b) => a - b), words.map((w) => w.n));
  assert.deepEqual(lessons.flatMap((l) => l.letters).sort((a, b) => a - b), letters.map((l) => l.n));
});

test('each letter example contains that letter or sign', () => {
  for (const l of letters) {
    const eg = wordByN.get(l.eg);
    assert.ok(eg, `letter ${l.n} example`);
    const parts = l.kind === 'consonant' ? [l.show] : [...l.show].slice(1);
    for (const part of parts) assert.ok(eg.my.includes(part), `${l.show} in ${eg.my}`);
  }
});

test('all 33 consonants are covered', () => {
  const all = [...letters.filter((l) => l.kind === 'consonant'), ...rareLetters].map((l) => l.show);
  assert.equal(new Set(all).size, 33);
});

test('lessons have unique ids and cookie slots', () => {
  assert.ok(unique(lessons.map((l) => l.id)));
  assert.ok(unique(lessons.map((l) => l.bit)));
  assert.ok(lessons.every((l) => l.bit >= 0 && l.bit < 64));
  assert.ok(units.every((u) => u.lessons.every((l) => l.id.startsWith(`${u.id}-`))));
});

test('card answers come from unlocked cards when there are enough', () => {
  const known = new Set(lessons.slice(0, 4).flatMap((l) => [...l.words, ...l.letters]));
  for (const n of known) {
    const options = choices(items.get(n)!, Math.random, known);
    assert.equal(options.length, 4, `item ${n}`);
    if (items.get(n)!.type === 'word') assert.ok(options.every((o) => known.has(o.n)), `item ${n}`);
  }
});

test('every question has four different, unambiguous answers', () => {
  for (const item of items.values()) {
    const options = choices(item);
    assert.equal(options.length, 4, `item ${item.n}`);
    assert.ok(options.includes(item));
    assert.ok(unique(options.map((o) => plain(o.say))), `item ${item.n} sounds`);
  }
});

test('tone marks agree with the Burmese spelling', () => {
  const odd = new Set(words.filter((w) => w.irregular).map((w) => w.my));
  const lines = [
    ...words.filter((w) => !w.irregular),
    ...lessons.flatMap((l) => [...(l.dialogue ?? []), ...(l.note.parts ?? []), ...tilesOf(l)]).filter((t) => !odd.has(t.my)),
    ...letters.filter((l) => l.say !== 'k').map((l) => ({ my: l.show, say: l.say })),
  ];
  for (const { my, say } of lines) {
    const shown = say.split(/[- ]/).map(shownTone);
    const spelled = spelledTones(my).map((tone, i) => (shown[i] === 'weak' ? 'weak' : tone));
    assert.deepEqual(shown, spelled, `${my} ${say}`);
  }
});

test('words that differ only by tone look different', () => {
  const say = (n: number) => wordByN.get(n)!.say;
  assert.notEqual(say(68), say(77)); // red, near
});

test('every unit ends with a task in plain English', () => {
  for (const u of units) {
    assert.ok(u.task.trim(), `unit ${u.id}`);
    assert.doesNotMatch(u.task, /[\u1000-\u109F]/, `unit ${u.id}`);
  }
});

test('a word can be read once each of its letters is known, from Unit 4 on', () => {
  assert.deepEqual(lettersIn('ကို'), [200, 247]);
  assert.deepEqual(lettersIn('ပေါ'), [203, 245]);
  assert.equal(lettersIn('မင်္ဂလာပါ'), null, 'stacked letters are never taught');
  const p = emptyProgress();
  const card = { stability: 5, difficulty: 5, last: 1 };
  const water = items.get(25)!; // ရေ
  for (const n of [207, 241]) p.items.set(n, card);
  assert.ok(!canRead(water, p), 'too early');
  p.lessons.add(lessons.find((l) => l.unit.id === 4)!.bit);
  assert.ok(canRead(water, p));
  p.items.delete(241);
  assert.ok(!canRead(water, p), 'one sign is still unknown');
});

test('sentences use only what has been taught, and check correctly', () => {
  let taught = '';
  for (const l of lessons) {
    taught += [...l.words.map((n) => wordByN.get(n)!), ...(l.note.parts ?? [])].map((x) => x.my).join(' ') + ' ';
    for (const b of l.builds ?? []) {
      for (const t of [...b.tiles, ...(b.extra ? [b.extra] : [])]) {
        assert.ok(t.my && t.say, `${l.id} ${b.en}`);
        assert.ok(taught.includes(t.my), `${l.id}: ${t.my} is not taught yet`);
      }
      assert.ok(b.tiles.length > 2, `${l.id} ${b.en}`);
      assert.ok(isRight(b, b.tiles));
      assert.ok(!isRight(b, [...b.tiles].reverse()), `${l.id} ${b.en}`);
      assert.ok(!b.extra || !b.tiles.some((t) => t.my === b.extra!.my), `${l.id} ${b.en} extra`);
      for (const order of b.also ?? []) {
        assert.deepEqual([...order].sort((x, y) => x - y), b.tiles.map((_, i) => i), `${l.id} ${b.en}`);
      }
    }
  }
});

test('from Unit 9, each unit is a ten-word section that practises a pattern', () => {
  const sections = units.filter((u) => u.id > 8);
  assert.equal(sections.length, 10);
  for (const u of sections) {
    assert.equal(u.lessons.flatMap((l) => l.words).length, 10, `unit ${u.id}`);
    assert.ok(u.lessons.every((l) => l.builds), `unit ${u.id}`);
    assert.ok(u.lessons.some((l) => l.note.pattern), `unit ${u.id}`);
  }
});
