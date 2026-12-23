import { toneRows } from '../data/tones.ts';
import { h, pair } from './cards.ts';

export const toneGuide = () => {
  const list = h('ul', { class: 'tones' }, ...toneRows.map((t) =>
    h('li', {}, pair(t.my, t.say), h('p', {}, h('strong', {}, `${t.name}. `), t.how, h('span', { class: 'quiet' }, ` This one means “${t.en}”.`)))));
  // The marks are the lesson here, so they stay visible even when hidden elsewhere.
  list.querySelectorAll('.say').forEach((el) => el.classList.add('shown'));
  return list;
};
