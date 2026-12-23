import { lessons } from '../data/course.ts';
import { items, type Item } from '../lib/catalog.ts';
import { dueItems } from '../lib/due.ts';
import { shuffle } from '../lib/quiz.ts';
import { recordDay } from '../lib/progress.ts';
import { afterReview, dayNumber, unlocked } from '../lib/schedule.ts';
import { button, choose, h, meet, pair, recall, setTrack, setupSayToggle, show } from './cards.ts';
import { to } from '../lib/url.ts';
import { order } from './build.ts';
import type { Build } from '../data/build.ts';
import { toneGuide } from './tones.ts';
import { current, load, save } from './store.ts';

type Step = (next: () => void) => void;

const id = document.getElementById('stage')!.dataset['lesson'];
const index = lessons.findIndex((l) => l.id === id);
const lesson = lessons[index]!;
const words = lesson.words.map((n) => items.get(n)!);
const letters = lesson.letters.map((n) => items.get(n)!);
const today = () => dayNumber(new Date());
const count = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

const steps: Step[] = [];
/** Items answered wrongly in this lesson. Their cards start out weaker. */
const missed = new Set<number>();
let at = 0;

function advance(): void {
  setTrack(at, steps.length);
  steps[at++]?.(advance);
}

/** A missed question comes back after the others in its group. */
const ask = (run: (item: Item, done: (right: boolean) => void) => void, item: Item, groupEnd: () => number): Step =>
  (next) => run(item, (right) => {
    if (!right) {
      missed.add(item.n);
      steps.splice(Math.max(groupEnd(), at), 0, ask(run, item, groupEnd));
    }
    next();
  });

/** Adds a group of questions; repeats are inserted before the next group. */
function addGroup(run: (item: Item, done: (right: boolean) => void) => void, group: Item[]): void {
  const marker: Step = (next) => next();
  const end = () => steps.indexOf(marker);
  for (const item of shuffle(group)) steps.push(ask(run, item, end));
  steps.push(marker);
}

/** A sentence that went wrong comes back after the others. */
const arrange = (b: Build, groupEnd: () => number): Step => (next) => order(b, (right) => {
  if (!right) steps.splice(Math.max(groupEnd(), at), 0, arrange(b, groupEnd));
  next();
});

function addBuilds(builds: Build[]): void {
  const marker: Step = (next) => next();
  for (const b of builds) steps.push(arrange(b, () => steps.indexOf(marker)));
  steps.push(marker);
}

const toMeaning = (item: Item, done: (right: boolean) => void) => choose(item, false, done);
const toBurmese = (item: Item, done: (right: boolean) => void) => choose(item, true, done);

function intro(next: () => void): void {
  const what = [words.length ? count(words.length, 'word', 'words') : '', letters.length ? count(letters.length, 'letter', 'letters') : ''].filter(Boolean).join(' and ');
  show(
    h('p', { class: 'quiet' }, `Unit ${lesson.unit.id}: ${lesson.unit.title}`),
    h('h1', {}, lesson.title),
    h('p', {}, `You’ll learn ${what}. Read the line under the Burmese out loud, even if it feels odd.`),
    button('Start', next),
  );
}

function tones(next: () => void): void {
  show(
    h('h2', {}, 'Four ways to say a syllable'),
    h('p', {}, 'Burmese uses tone to tell words apart. The line under each word shows which tone to use.'),
    toneGuide(),
    h('p', { class: 'quiet' }, 'You don’t need to memorise these now. “Uh” is always quick and weak, with no tone.'),
    button('Continue', next),
  );
}

function note(next: () => void): void {
  const { title, body, parts } = lesson.note;
  show(
    h('p', { class: 'quiet' }, 'How it works'),
    h('h2', {}, title),
    parts ? h('div', { class: 'tile' }, h('ul', { class: 'parts' }, ...parts.map((p) => h('li', {}, pair(p.my, p.say), h('span', { class: 'small' }, p.en))))) : null,
    h('p', {}, ...withBurmese(body)),
    button('Continue', next),
  );
}

/** Marks up the Burmese inside an English sentence so it gets the right font. */
const withBurmese = (text: string) =>
  text.split(/([\u1000-\u109F]+)/).map((part, i) => (i % 2 ? h('span', { lang: 'my' }, part) : part));

function dialogue(next: () => void): void {
  let before = '';
  const lines = lesson.dialogue!.map((line) => {
    const english = h('span', { class: 'small' }, line.en);
    english.hidden = true;
    const b = h('button', { type: 'button', 'aria-expanded': 'false' }, pair(line.my, line.say), english);
    b.addEventListener('click', () => {
      english.hidden = !english.hidden;
      b.setAttribute('aria-expanded', String(!english.hidden));
    });
    const li = h('li', { style: line.who === 'A' ? 'justify-self:start' : 'justify-self:end' }, b);
    if (line.who === before) li.classList.add('same');
    before = line.who;
    return li;
  });
  show(
    h('h2', {}, 'Read the conversation'),
    h('p', { class: 'quiet' }, 'Work out each line first, then tap it to check.'),
    h('ul', { class: 'talk' }, ...lines),
    button('Continue', next),
  );
}

function task(next: () => void): void {
  show(
    h('p', { class: 'quiet' }, `Unit ${lesson.unit.id} is done`),
    h('h2', {}, 'Now use it for real'),
    h('div', { class: 'tile' }, h('p', {}, lesson.unit.task)),
    h('p', { class: 'quiet' }, 'Nobody to practise with? Say it out loud to yourself. It still counts.'),
    button('Continue', next),
  );
}

const cards = [...lesson.words, ...lesson.letters];

const keep = () => save((p) => {
  recordDay(p, today());
  p.lessons.add(lesson.bit);
  for (const n of cards) {
    if (!p.items.has(n)) p.items.set(n, unlocked(today(), missed.has(n)));
  }
});

const unlockedText = (list: number[]) => {
  const letter = list.filter((n) => items.get(n)!.type === 'letter').length;
  const word = list.length - letter;
  return [word && count(word, 'word card', 'word cards'), letter && count(letter, 'letter card', 'letter cards')].filter(Boolean).join(' and ');
};

function finish(): void {
  const next = lessons[index + 1];
  const status = h('div', { role: 'status', class: 'stack' });
  const onward = h('div', { class: 'stack' },
    next ? h('a', { class: 'button', href: to(`lesson/${next.id}/`) }, `Next: ${next.title}`) : null,
    h('a', { class: 'button plain', href: to() }, 'Back to all lessons'));
  show(
    h('h1', {}, 'Lesson done'),
    h('p', {}, 'You can now recognise:'),
    h('ul', { class: 'words' }, ...words.map((w) => h('li', {}, pair(w.type === 'word' ? w.my : w.show, w.say), h('p', {}, w.type === 'word' ? w.en : w.sound)))),
    status,
    onward,
  );
  setTrack(1, 1);

  const before = current().items;
  const fresh = cards.filter((n) => !before.has(n));
  const kept = () => status.replaceChildren(h('p', {}, fresh.length
    ? `Saved. You unlocked ${unlockedText(fresh)}. They come back tomorrow for a short review.`
    : 'Saved.'), h('a', { href: to('cards/') }, 'See your cards'));
  const failed = () => status.replaceChildren(h('p', { class: 'notice bad' },
    'This browser didn’t keep your progress. Cookies may be blocked, or this may be a private window.'));
  const saved = load();
  if (saved.state === 'damaged') return;
  if (saved.state === 'ok') {
    if (keep()) kept();
    else failed();
    return;
  }
  const offer = h('div', { class: 'notice stack' },
    h('h2', {}, `Unlock ${unlockedText(fresh)}?`),
    h('p', {}, 'To keep your progress and cards, this saves one cookie on this device. It holds your lessons and how well you know each card. It has no name or tracking in it, and you can delete it any time.'),
    button('Save my progress on this device', () => {
      if (keep()) kept();
      else failed();
    }));
  status.append(offer);
}

function warmUp(): void {
  if (load().state !== 'ok') return;
  const known = new Set(current().items.keys());
  for (const n of dueItems(current(), today()).slice(0, 3)) {
    const item = items.get(n)!;
    steps.push((next) => choose(item, false, (right) => {
      save((p) => {
        const state = p.items.get(n);
        if (state) p.items.set(n, afterReview(state, right, today()));
      });
      next();
    }, known));
  }
}

steps.push(intro);
if (index === 0) steps.push(tones);
warmUp();
for (let i = 0; i < words.length; i += 2) {
  const few = words.slice(i, i + 2);
  for (const w of few) steps.push((next) => meet(w, next));
  addGroup(toMeaning, few);
}
steps.push(note);
addGroup(toBurmese, words);
for (const l of letters) steps.push((next) => meet(l, next));
if (letters.length) {
  addGroup(toMeaning, letters);
  addGroup(toBurmese, letters);
}
addGroup(recall, words);
if (lesson.builds) addBuilds(lesson.builds);
if (lesson.dialogue) steps.push(dialogue);
if (lesson.unit.lessons.at(-1)!.id === lesson.id) steps.push(task);
steps.push(() => void finish());

setupSayToggle();
advance();
