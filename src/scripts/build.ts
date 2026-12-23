import { isRight, type Build, type Tile } from '../data/build.ts';
import { shuffle } from '../lib/quiz.ts';
import { button, h, pair, show } from './cards.ts';

const sentence = (tiles: Tile[]) => pair(tiles.map((t) => t.my).join(''), tiles.map((t) => t.say).join(' '));

/** Tap tiles to put a sentence in order. Tapping one in the sentence takes it back out. */
export function order(b: Build, done: (right: boolean) => void): void {
  const line = h('div', { class: 'line', role: 'group', 'aria-label': 'Your sentence' });
  const bank = h('div', { class: 'bank', role: 'group', 'aria-label': 'Tiles to choose from' });
  const feedback = h('div', { role: 'status', class: 'stack' });
  const picked: Tile[] = [];
  const check = button('Check', () => {
    const right = isRight(b, picked);
    for (const el of [...line.children, ...bank.children]) (el as HTMLButtonElement).disabled = true;
    line.classList.add(right ? 'right' : 'wrong');
    feedback.append(h('p', {}, right ? 'Correct.' : 'Not quite. You’ll see it again soon. It goes like this:'));
    if (!right) feedback.append(sentence(b.tiles));
    const next = button('Continue', () => done(right));
    check.replaceWith(next);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  });
  check.disabled = true;

  const tiles = [...b.tiles, ...(b.extra ? [b.extra] : [])];
  for (const at of shuffle(tiles.map((_, i) => i))) {
    const tile = tiles[at]!;
    const el = h('button', { type: 'button', class: 'piece' }, pair(tile.my, tile.say));
    if (at < b.tiles.length) el.dataset['at'] = String(at);
    el.addEventListener('click', () => {
      if (el.parentElement === bank) {
        picked.push(tile);
        line.append(el);
      } else {
        picked.splice([...line.children].indexOf(el), 1);
        bank.append(el);
      }
      el.focus({ preventScroll: true });
      check.disabled = picked.length === 0;
    });
    bank.append(el);
  }

  show(
    h('h2', {}, 'Build the sentence'),
    h('div', { class: 'tile' }, h('span', { class: 'means' }, b.en)),
    line,
    bank,
    b.extra ? h('p', { class: 'small quiet' }, 'One tile doesn’t belong.') : null,
    feedback,
    check,
  );
}
