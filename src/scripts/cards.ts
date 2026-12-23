/** Screens shared by lessons and card reviews. */
import { face, meaning, wordByN, type Item } from '../lib/catalog.ts';
import { choices } from '../lib/quiz.ts';
import { canRead } from '../lib/reading.ts';
import { h, pair, type Child } from './dom.ts';
import { current, load, save } from './store.ts';

export { h, pair };

export const button = (text: string, onClick: () => void, plain = false) => {
  const b = h('button', { type: 'button', class: plain ? 'button plain' : 'button' }, text);
  b.addEventListener('click', onClick);
  return b;
};

const stage = document.getElementById('stage')!;

/** Replaces the screen and moves focus to its heading for screen readers. */
export function show(...children: Child[]): void {
  stage.replaceChildren(...children.filter((c): c is Node | string => !!c));
  const heading = stage.querySelector<HTMLElement>('h1, h2');
  heading?.setAttribute('tabindex', '-1');
  heading?.focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
}

export function setTrack(done: number, total: number): void {
  const track = document.querySelector<HTMLElement>('.track')!;
  const percent = Math.round((done / Math.max(total, 1)) * 100);
  track.setAttribute('aria-valuenow', String(percent));
  track.querySelector('span')!.style.width = `${percent}%`;
}

export function setupSayToggle(): void {
  const toggle = document.getElementById('toggle-say')!;
  const label = () => {
    toggle.textContent = document.body.classList.contains('hide-say') ? 'Show pronunciation' : 'Hide pronunciation';
  };
  label();
  toggle.addEventListener('click', () => {
    const hideSay = document.body.classList.toggle('hide-say');
    label();
    // Only remembered for someone who has already chosen to save progress.
    if (load().state === 'ok') save((p) => { p.hideSay = hideSay; });
  });
}

const revealSay = () => stage.querySelectorAll('.say').forEach((el) => el.classList.add('shown'));

function question(item: Item, toBurmese: boolean): string {
  if (item.type === 'word') return toBurmese ? 'How do you say this?' : 'What does this mean?';
  if (item.kind === 'mark') return toBurmese ? 'Which mark does this?' : 'What does this mark do?';
  return toBurmese ? 'Which one makes this sound?' : 'What sound is this?';
}

/**
 * Multiple choice. `toBurmese` asks for the Burmese; otherwise for the meaning.
 * Letter questions leave out the pronunciation, because it is the answer.
 * On a card, `known` holds the unlocked items. Cards also offer "I don't know",
 * because a lucky guess would hide the card for longer than it should.
 */
export function choose(item: Item, toBurmese: boolean, done: (right: boolean) => void, known?: ReadonlySet<number>): void {
  const letter = item.type === 'letter';
  const front = (i: Item) => (i.type === 'letter' ? h('span', { lang: 'my' }, i.show) : pair(face(i), i.say));
  const feedback = h('p', { role: 'status' });
  const list = h('div', { class: 'options' });
  let answered = false;
  let unsure: HTMLElement | null = null;
  let hint: HTMLElement | null = null;

  const answer = (picked: HTMLElement | null) => {
    if (answered) return;
    answered = true;
    const correct = list.querySelector<HTMLElement>('[data-right]')!;
    const right = picked === correct;
    for (const other of list.querySelectorAll('button')) other.disabled = true;
    correct.classList.add('right');
    correct.querySelector('.mark')!.textContent = right ? 'Correct' : 'This one';
    if (picked && !right) { picked.classList.add('wrong'); picked.querySelector('.mark')!.textContent = 'Not this'; }
    feedback.textContent = right ? 'Correct.' : `It’s “${toBurmese ? item.say : meaning(item)}”. You’ll see it again soon.`;
    revealSay();
    unsure?.remove();
    hint?.remove();
    const next = button('Continue', () => done(right));
    stage.append(next);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  };

  choices(item, Math.random, known).forEach((option) => {
    const b = h('button', { type: 'button', class: 'option' },
      toBurmese ? front(option) : h('span', {}, meaning(option)), h('span', { class: 'mark' }));
    b.addEventListener('click', () => answer(b));
    if (option.n === item.n) b.dataset['right'] = '';
    list.append(b);
  });

  if (known) unsure = button('I don’t know', () => answer(null), true);

  // On a card, recall comes before the choices, so spotting the answer isn't enough.
  let first: HTMLElement | null = null;
  if (known && toBurmese) {
    list.hidden = true;
    unsure!.hidden = true;
    first = h('div', { class: 'stack' },
      h('p', {}, letter ? 'Picture it in your head first.' : 'Say it out loud first.'),
      button('See the choices', () => {
        first!.remove();
        list.hidden = false;
        unsure!.hidden = false;
        list.querySelector('button')!.focus({ preventScroll: true });
      }));
  }

  // Once every letter in a word is known, its pronunciation waits for a tap.
  if (known && !toBurmese && canRead(item, current())) {
    hint = h('button', { type: 'button', class: 'link' }, 'Show how it’s said');
    hint.addEventListener('click', () => { revealSay(); hint!.remove(); });
  }
  show(
    h('h2', {}, question(item, toBurmese)),
    h('div', { class: hint ? 'tile veiled' : 'tile' }, toBurmese
      ? h('span', { class: 'means' }, meaning(item))
      : letter ? h('span', { class: 'pair big' }, h('span', { lang: 'my' }, item.show)) : pair(face(item), item.say, true), hint),
    first,
    list,
    unsure,
    feedback,
  );
}

/** See the English, say the Burmese, then check. The learner marks themselves. */
export function recall(item: Item, done: (right: boolean) => void): void {
  const tile = h('div', { class: 'tile' }, h('span', { class: 'means' }, meaning(item)));
  const reveal = button('Show the answer', () => {
    tile.append(pair(face(item), item.say, true));
    revealSay();
    const yes = button('I remembered it', () => done(true));
    reveal.replaceWith(yes, button('Not yet', () => done(false), true));
    yes.focus({ preventScroll: true });
  });
  show(h('h2', {}, 'Say it out loud in Burmese'), tile, reveal);
}

export function meet(item: Item, next: () => void): void {
  const again = button('Continue', next);
  if (item.type === 'word') {
    show(
      h('h2', {}, item.digit ? 'New number' : 'New word'),
      h('div', { class: 'tile' }, pair(face(item), item.say, true), h('span', { class: 'means' }, item.en)),
      h('p', { class: 'quiet' }, 'Say it out loud twice before you continue.'),
      again,
    );
    return;
  }
  const eg = wordByN.get(item.eg)!;
  show(
    h('h2', {}, item.kind === 'consonant' ? 'New letter' : 'New sign'),
    h('div', { class: 'tile' }, tracer(item.show), h('span', { class: 'say shown' }, item.say), h('span', { class: 'means' }, item.sound)),
    item.note ? h('p', {}, item.note) : null,
    h('div', {}, h('p', { class: 'small quiet' }, 'Seen in'), h('div', { class: 'row' }, pair(eg.my, eg.say), h('span', {}, eg.en))),
    again,
  );
}

/** A faint letter to draw over with a finger, pen or mouse. Always optional. */
function tracer(text: string): HTMLElement {
  const canvas = h('canvas', { 'aria-hidden': 'true' });
  const box = h('div', { class: text.length > 1 ? 'trace' : 'trace single' }, h('span', { lang: 'my' }, text), canvas);
  const clear = h('button', { type: 'button', class: 'link small' }, 'Clear');
  clear.hidden = true;
  const hint = h('p', { class: 'small quiet' }, 'Trace it if you like. Pen and paper works too.');

  const start = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const scale = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(rect.width * scale)) {
      canvas.width = Math.round(rect.width * scale);
      canvas.height = Math.round(rect.height * scale);
    }
    const pen = canvas.getContext('2d')!;
    pen.setTransform(scale, 0, 0, scale, 0, 0);
    pen.lineWidth = 9;
    pen.lineCap = pen.lineJoin = 'round';
    pen.strokeStyle = getComputedStyle(box).getPropertyValue('color');
    pen.beginPath();
    const at = (p: PointerEvent): [number, number] => [p.clientX - rect.left, p.clientY - rect.top];
    pen.moveTo(...at(e));
    pen.lineTo(...at(e));
    pen.stroke();
    clear.hidden = false;
    const move = (p: PointerEvent) => { pen.lineTo(...at(p)); pen.stroke(); };
    const stop = () => {
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', stop);
      canvas.removeEventListener('pointercancel', stop);
    };
    canvas.setPointerCapture(e.pointerId);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', stop);
    canvas.addEventListener('pointercancel', stop);
  };
  canvas.addEventListener('pointerdown', start);
  clear.addEventListener('click', () => {
    canvas.getContext('2d')!.clearRect(0, 0, canvas.width, canvas.height);
    clear.hidden = true;
  });
  return h('div', { class: 'stack', style: 'justify-items:center;gap:0.25rem' }, box, hint, clear);
}

// Number keys pick an answer.
document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || !/^[1-4]$/.test(e.key)) return;
  stage.querySelectorAll<HTMLButtonElement>('.options:not([hidden]) .option')[Number(e.key) - 1]?.click();
});
