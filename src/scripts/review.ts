import { items } from '../lib/catalog.ts';
import { dueItems, REVIEW_SIZE, type Deck } from '../lib/due.ts';
import { recordDay } from '../lib/progress.ts';
import { shuffle } from '../lib/quiz.ts';
import { afterReview, dayNumber, dueDay } from '../lib/schedule.ts';
import { button, choose, h, setTrack, setupSayToggle, show } from './cards.ts';
import { to } from '../lib/url.ts';
import { current, load, save } from './store.ts';

const today = () => dayNumber(new Date());
const progress = current();
const asked = new URLSearchParams(location.search).get('deck');
const deck: Deck | undefined = asked === 'word' || asked === 'letter' ? asked : undefined;
const cards = [...progress.items.keys()].filter((n) => items.has(n) && (!deck || items.get(n)!.type === deck));
const known = new Set(progress.items.keys());

function start(list: number[], counts: boolean): void {
  document.getElementById('review-top')!.hidden = false;
  const queue = list.map((n) => ({ item: items.get(n)!, first: true }));
  let at = 0;
  const step = (): void => {
    setTrack(at, queue.length);
    const card = queue[at++];
    if (!card) return finish(counts);
    const { item, first } = card;
    choose(item, first ? Math.random() < 0.5 : false, (right) => {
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
    }, known);
  };
  step();
}

function finish(counted: boolean): void {
  setTrack(1, 1);
  const more = counted ? dueItems(current(), today(), deck).length : 0;
  show(
    h('h1', {}, 'Review done'),
    h('p', {}, more ? 'That’s plenty for one sitting. There is a little more whenever you want it.' : 'Cards you missed come back sooner. The rest will wait longer.'),
    h('a', { class: 'button', href: to() }, 'Back to lessons'),
    more
      ? h('a', { class: 'button plain', href: to(deck ? `review/?deck=${deck}` : 'review/') }, 'Keep going')
      : h('a', { class: 'button plain', href: to('cards/') }, 'See your cards'),
  );
}

const due = dueItems(progress, today(), deck).slice(0, REVIEW_SIZE);

setupSayToggle();
if (load().state !== 'ok' || cards.length === 0) {
  show(
    h('h1', {}, 'No cards unlocked yet'),
    h('p', {}, 'Finish a lesson and save your progress. Its words and letters become cards that come back just before you’re likely to forget them.'),
    h('a', { class: 'button', href: to() }, 'Go to lessons'),
  );
} else if (due.length) {
  start(shuffle(due), true);
} else {
  const next = Math.min(...cards.map((n) => dueDay(progress.items.get(n)!))) - today();
  show(
    h('h1', {}, 'You’re up to date'),
    h('p', {}, `Your next review is ${next === 1 ? 'tomorrow' : `in ${next} days`}.`),
    h('a', { class: 'button', href: to() }, 'Go to lessons'),
    button('Practise anyway', () => start(shuffle(cards).slice(0, 10), false), true),
  );
}
