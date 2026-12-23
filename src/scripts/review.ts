import { items, type Item } from '../lib/catalog.ts';
import { dueItems, REVIEW_SIZE } from '../lib/due.ts';
import { recordDay } from '../lib/progress.ts';
import { shuffle } from '../lib/quiz.ts';
import { afterReview, dayNumber } from '../lib/schedule.ts';
import { button, choose, h, recall, setTrack, setupSayToggle, show } from './cards.ts';
import { to } from '../lib/url.ts';
import { current, load, save } from './store.ts';

const today = () => dayNumber(new Date());
const progress = current();

function start(list: number[], counts: boolean): void {
  document.getElementById('review-top')!.hidden = false;
  const queue = list.map((n) => ({ item: items.get(n)!, first: true }));
  let at = 0;
  const step = (): void => {
    setTrack(at, queue.length);
    const card = queue[at++];
    if (!card) return finish(counts);
    const { item, first } = card;
    const answer = (right: boolean) => {
      // Only the first answer counts. Repeats in the same sitting are practice.
      if (first && counts) {
        save((p) => {
          const state = p.items.get(item.n);
          if (state) p.items.set(item.n, afterReview(state, right, today()));
          recordDay(p, today());
        });
      }
      if (!right) queue.push({ item, first: false });
      step();
    };
    if (harder(item)) recall(item, answer);
    else choose(item, first ? Math.random() < 0.5 : false, answer);
  };
  step();
}

/** Words move from picking an answer to recalling it once they are familiar. */
const harder = (item: Item) => item.type === 'word' && (progress.items.get(item.n)?.stage ?? 0) >= 2;

function finish(counted: boolean): void {
  setTrack(1, 1);
  const more = counted ? dueItems(current(), today()).length : 0;
  show(
    h('h1', {}, 'Review done'),
    h('p', {}, more ? 'That’s plenty for one sitting. There is a little more whenever you want it.' : 'Anything you missed comes back tomorrow. The rest will wait longer.'),
    h('a', { class: 'button', href: to() }, 'Back to lessons'),
    more ? h('a', { class: 'button plain', href: to('review/') }, 'Keep going') : null,
  );
}

const due = dueItems(progress, today()).slice(0, REVIEW_SIZE);
const known = [...progress.items.keys()].filter((n) => items.has(n));

setupSayToggle();
if (load().state !== 'ok' || known.length === 0) {
  show(
    h('h1', {}, 'Nothing to review yet'),
    h('p', {}, 'Finish a lesson and save your progress. The words come back here just before you’re likely to forget them.'),
    h('a', { class: 'button', href: to() }, 'Go to lessons'),
  );
} else if (due.length) {
  start(shuffle(due), true);
} else {
  const next = Math.min(...known.map((n) => progress.items.get(n)!.due)) - today();
  show(
    h('h1', {}, 'You’re up to date'),
    h('p', {}, `Your next review is ${next === 1 ? 'tomorrow' : `in ${next} days`}.`),
    h('a', { class: 'button', href: to() }, 'Go to lessons'),
    button('Practise anyway', () => start(shuffle(known).slice(0, 10), false), true),
  );
}
