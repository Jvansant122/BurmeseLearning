/** The Cards page: what is unlocked, when it comes back and what unlocks next. */
import { lessons } from '../data/course.ts';
import { face, items, meaning, taughtIn } from '../lib/catalog.ts';
import { dueItems, REVIEW_SIZE, type Deck } from '../lib/due.ts';
import { ROUND_MIN, roundWords } from '../lib/rounds.ts';
import { dayNumber, dueDay } from '../lib/schedule.ts';
import { to } from '../lib/url.ts';
import { h, pair } from './dom.ts';
import { current, load } from './store.ts';

const today = dayNumber(new Date());
const progress = current();
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? '' : 's'}`;

const when = (due: number) => {
  const days = due - today;
  return days <= 0 ? 'Ready now' : days === 1 ? 'Tomorrow' : `In ${days} days`;
};

const study = document.getElementById('study')!;
const due = { word: dueItems(progress, today, 'word').length, letter: dueItems(progress, today, 'letter').length };
const all = Math.min(due.word + due.letter, REVIEW_SIZE);
if (all) {
  study.append(h('a', { class: 'button', href: to('review/') }, `Study ${count(all, 'card')}`));
  if (due.word && due.letter) {
    study.append(h('div', { class: 'row' },
      h('a', { href: to('review/?deck=word') }, 'Only words'),
      h('a', { href: to('review/?deck=letter') }, 'Only letters')));
  }
} else if (progress.items.size) {
  study.append(h('p', {}, 'Nothing is due today.'), h('a', { class: 'button plain', href: to('review/') }, 'Practise anyway'));
} else if (load().state === 'none') {
  study.append(h('a', { class: 'button', href: to(`lesson/${lessons[0]!.id}/`) }, 'Start the first lesson'));
}

if (roundWords(progress).length >= ROUND_MIN) {
  study.append(h('p', {}, h('a', { href: to('quick/') }, 'Quick rounds'), ' build speed with words you know.'));
}

for (const deck of ['word', 'letter'] as const) show(deck);

function show(deck: Deck): void {
  const section = document.getElementById(deck)!;
  const cards = [...items.values()].filter((i) => i.type === deck);
  const open = cards.filter((i) => progress.items.has(i.n)).sort((a, b) => taughtIn.get(a.n)! - taughtIn.get(b.n)!);
  section.append(h('p', { class: 'quiet' }, `${open.length} of ${cards.length} unlocked`));

  if (open.length) {
    section.append(h('ul', { class: 'deck' }, ...open.map((item) => {
      const day = dueDay(progress.items.get(item.n)!);
      return h('li', day <= today ? { class: 'ready' } : {},
        pair(face(item), item.say), h('span', {}, meaning(item)), h('span', { class: 'small quiet' }, when(day)));
    })));
  }

  const locked = cards.filter((i) => !progress.items.has(i.n));
  const next = lessons.find((_, at) => locked.some((i) => taughtIn.get(i.n) === at));
  if (!next) return;
  const soon = locked.filter((i) => lessons[taughtIn.get(i.n)!] === next).length;
  const rest = locked.length - soon;
  section.append(h('div', { class: 'locked stack' },
    h('p', {}, 'Finish “', h('a', { href: to(`lesson/${next.id}/`) }, next.title), `” to unlock ${count(soon, open.length ? 'more card' : 'card')}.`),
    rest ? h('p', { class: 'small quiet' }, `${count(rest, 'card')} after that, a few with each lesson.`) : null));
}
