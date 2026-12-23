/**
 * Quick rounds: the same few familiar words three times, faster each time. They
 * build speed, so they never change when a card comes back.
 */
import { face, items, meaning, type Item } from '../lib/catalog.ts';
import { recordDay } from '../lib/progress.ts';
import { choices, shuffle } from '../lib/quiz.ts';
import { ROUND_MIN, ROUND_SIZE, ROUNDS, roundWords } from '../lib/rounds.ts';
import { dayNumber } from '../lib/schedule.ts';
import { to } from '../lib/url.ts';
import { button, h, pair, setTrack, setupSayToggle, show } from './cards.ts';
import { current, save } from './store.ts';

const progress = current();
const known = new Set(progress.items.keys());
const pool = roundWords(progress);
const seconds = (n: number) => `${n} second${n === 1 ? '' : 's'}`;

function start(): void {
  // Chosen from the best-known words, with some variety between visits.
  const picked = shuffle(pool.slice(0, ROUND_SIZE * 2)).slice(0, ROUND_SIZE).map((n) => items.get(n)!);
  const times: number[] = []; // whole seconds

  const round = (): void => {
    const queue = shuffle(picked);
    const began = performance.now();
    let at = 0;
    const step = (): void => {
      setTrack(at, queue.length);
      const item = queue[at++];
      if (item) return ask(item, (right) => { if (!right) queue.push(item); step(); });
      times.push(Math.max(1, Math.round((performance.now() - began) / 1000)));
      if (times.length < ROUNDS) between(times, round);
      else finish(times);
    };
    step();
  };
  round();
}

/** A right answer moves straight on. A wrong one stops to show the answer. */
function ask(item: Item, done: (right: boolean) => void): void {
  let answered = false;
  const feedback = h('p', { role: 'status' });
  const list = h('div', { class: 'options' }, ...choices(item, Math.random, known).map((option) => {
    const mark = h('span', { class: 'mark' });
    const b = h('button', { type: 'button', class: 'option' }, h('span', {}, meaning(option)), mark);
    if (option.n === item.n) b.dataset['right'] = '';
    b.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      if (option.n === item.n) return done(true);
      for (const other of list.querySelectorAll('button')) other.disabled = true;
      b.classList.add('wrong');
      mark.textContent = 'Not this';
      const correct = list.querySelector<HTMLElement>('[data-right]')!;
      correct.classList.add('right');
      correct.querySelector('.mark')!.textContent = 'This one';
      feedback.textContent = `It’s “${meaning(item)}”. You’ll see it again this round.`;
      const next = button('Continue', () => done(false));
      feedback.after(next);
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest' });
    });
    return b;
  }));
  show(h('h2', {}, 'What does this mean?'), h('div', { class: 'tile' }, pair(face(item), item.say, true)), list, feedback);
}

const results = (times: number[]) =>
  h('ul', { class: 'words' }, ...times.map((t, i) => h('li', {}, `Round ${i + 1}: `, h('strong', {}, seconds(t)))));

function between(times: number[], next: () => void): void {
  show(
    h('h1', {}, `Round ${times.length} done`),
    results(times),
    h('p', {}, 'Same words again, in a new order. Try to answer without stopping to translate.'),
    button(`Start round ${times.length + 1}`, next),
  );
}

function finish(times: number[]): void {
  setTrack(1, 1);
  save((p) => recordDay(p, dayNumber(new Date())));
  const gain = times[0]! - times.at(-1)!;
  show(
    h('h1', {}, 'All three rounds done'),
    results(times),
    h('p', {}, gain > 0
      ? `You were ${seconds(gain)} faster by the end.`
      : 'Speed comes with repetition, so a slow round is still good practice.'),
    button('Go again', start),
    h('a', { class: 'button plain', href: to('cards/') }, 'Back to your cards'),
  );
}

setupSayToggle();
if (pool.length < ROUND_MIN) {
  show(
    h('h1', {}, 'Quick rounds open soon'),
    h('p', {}, `They use words you already know. Finish lessons until you have ${ROUND_MIN} word cards, then come back.`),
    h('a', { class: 'button', href: to() }, 'Go to lessons'),
  );
} else {
  show(
    h('h1', {}, 'Quick rounds'),
    h('p', {}, `Meet ${Math.min(pool.length, ROUND_SIZE)} words you know, three times over. See if each round is quicker than the last.`),
    h('p', { class: 'quiet' }, 'There’s no time limit, and this doesn’t change when your cards come back.'),
    button('Start round 1', start),
  );
}
