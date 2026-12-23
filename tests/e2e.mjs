/**
 * Runs the built site in a phone-sized browser. Start it with `npm run test:e2e`
 * after `npm run build`.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { after, before, describe, it as test } from 'node:test';
import { chromium, devices } from 'playwright';

const BASE = 'http://localhost:4329/BurmeseLearning';
const COOKIE = 'burmese-progress';
const shots = process.env.SHOTS;
let browser;

describe('site', { concurrency: 3 }, () => {
before(async () => {
  execFileSync('npx', ['astro', 'preview', '--background', '--port', '4329'], { stdio: 'ignore' });
  for (let i = 0; i < 100; i++) {
    if (await fetch(`${BASE}/`).then((r) => r.ok, () => false)) break;
    await new Promise((r) => setTimeout(r, 200));
  }
  browser = await chromium.launch();
});
after(async () => {
  await browser?.close();
  execFileSync('npx', ['astro', 'preview', 'stop'], { stdio: 'ignore' });
});

async function phone(options = {}) {
  const context = await browser.newContext({ ...devices['Pixel 7'], ...options });
  context.setDefaultTimeout(5_000);
  const page = await context.newPage();
  page.on('pageerror', (e) => { throw e; });
  return page;
}

const shot = (page, name, fullPage = false) => shots && page.screenshot({ path: `${shots}/${name}.png`, fullPage });
const saved = async (page) => (await page.context().cookies(`${BASE}/`)).find((c) => c.name === COOKIE);

/** On a card that asks for the Burmese, the choices wait behind a button. */
async function reveal(page) {
  const see = page.getByRole('button', { name: 'See the choices' });
  if (await see.count()) await see.click();
}

/** Plays through whatever is on screen until `until` is the heading. */
async function play(page, until, { missFirst = false } = {}) {
  let missed = !missFirst;
  const seen = new Set();
  // The page shows a plain heading until its script has loaded.
  await page.locator('#stage button, #stage .button').first().waitFor();
  for (let i = 0; i < 120; i++) {
    const title = await page.locator('#stage h1, #stage h2').first().textContent();
    if (shots && !seen.has(title)) { seen.add(title); await shot(page, `step-${seen.size}-${title.replace(/\W+/g, '-')}`); }
    if (title === until) return seen;
    if (await page.locator('.option').count()) {
      await reveal(page);
      if (missed) await page.locator('.option[data-right]').click();
      else { await page.locator('.option:not([data-right])').first().click(); missed = true; await shot(page, 'missed'); }
      await page.getByRole('button', { name: 'Continue' }).click();
    } else if (await page.locator('.bank').count()) {
      const pieces = await page.locator('.piece[data-at]').count();
      for (let at = 0; at < pieces; at++) await page.locator(`.piece[data-at="${at}"]`).click();
      await page.getByRole('button', { name: 'Check' }).click();
      await page.getByText('Correct.').waitFor();
      await page.getByRole('button', { name: 'Continue' }).click();
    } else if (await page.getByRole('button', { name: 'Show the answer' }).count()) {
      await page.getByRole('button', { name: 'Show the answer' }).click();
      await page.getByRole('button', { name: 'I remembered it' }).click();
    } else {
      await page.locator('#stage .button').first().click();
    }
  }
  throw new Error(`Never reached "${until}"`);
}

test('a beginner finishes the first lesson, saves, and comes back', async () => {
  const page = await phone();
  await page.goto(`${BASE}/`);
  await shot(page, 'home-new', true);
  await page.getByRole('link', { name: 'Start the first lesson' }).click();
  await play(page, 'Lesson done', { missFirst: true });
  assert.equal(await saved(page), undefined, 'nothing is saved before asking');
  await page.getByRole('button', { name: 'Save my progress' }).click();
  await page.getByText('Saved. You unlocked').waitFor();
  const cookie = await saved(page);
  assert.ok(cookie.expires * 1000 - Date.now() > 390 * 86_400_000, 'lasts about 400 days');
  assert.equal(cookie.path, '/BurmeseLearning/');

  await page.goto(`${BASE}/`);
  await page.getByRole('link', { name: 'Next lesson: Thank you' }).waitFor();
  await shot(page, 'home-back');
  await page.goto(`${BASE}/progress/`);
  await page.getByText('1 lesson finished, 3 words and 3 letters learned, over 1 day of study.').waitFor();
  await shot(page, 'progress', true);
  await page.context().close();
});

/** A cookie with lesson 1 done, made in the browser the same way a learner would. */
async function withLessonOne(options) {
  const page = await phone(options);
  await page.goto(`${BASE}/lesson/1-1/`);
  await play(page, 'Lesson done');
  await page.getByRole('button', { name: 'Save my progress' }).click();
  await page.getByText('Saved. You unlocked').waitFor();
  return page;
}

test('reviews come due the next day and move further out', async () => {
  const page = await withLessonOne();
  await page.goto(`${BASE}/review/`);
  await page.getByText('Your next review is tomorrow.').waitFor();
  await page.clock.setFixedTime(new Date(Date.now() + 86_400_000));
  await page.goto(`${BASE}/`);
  await page.getByRole('link', { name: 'Study 6 cards' }).click();
  await play(page, 'Review done');
  await page.goto(`${BASE}/review/`);
  await page.getByText('Your next review is in 6 days.').waitFor();
  await page.context().close();
});

test('finishing a lesson unlocks its word and letter cards', async () => {
  const page = await phone();
  await page.goto(`${BASE}/cards/`);
  await page.getByText('0 of').first().waitFor();
  assert.equal(await page.locator('.deck li').count(), 0);
  await shot(page, 'cards-none', true);
  await page.goto(`${BASE}/lesson/1-1/`);
  await play(page, 'Lesson done');
  await page.getByRole('heading', { name: 'Unlock 3 word cards and 3 letter cards?' }).waitFor();
  await shot(page, 'unlock', true);
  await page.getByRole('button', { name: 'Save my progress' }).click();
  await page.getByText('You unlocked 3 word cards and 3 letter cards').waitFor();
  await page.getByRole('link', { name: 'See your cards' }).click();
  await page.locator('#word .deck li').first().waitFor();
  assert.equal(await page.locator('#word .deck li').count(), 3);
  assert.equal(await page.locator('#letter .deck li').count(), 3);
  assert.equal(await page.getByText('Tomorrow').count(), 6);
  await shot(page, 'cards-some', true);

  await page.clock.setFixedTime(new Date(Date.now() + 86_400_000));
  await page.reload();
  await page.getByRole('link', { name: 'Study 6 cards' }).waitFor();
  await shot(page, 'cards-due', true);
  await page.getByRole('link', { name: 'Only letters' }).click();
  await page.locator('.option').first().waitFor({ state: 'attached' }); // may still be behind “See the choices”;
  await shot(page, 'card-question');
  await play(page, 'Review done');
  await page.getByRole('link', { name: 'See your cards' }).click();
  await page.getByRole('link', { name: 'Study 3 cards' }).waitFor();
  assert.equal(await page.locator('#letter .ready').count(), 0);
  assert.equal(await page.locator('#word .ready').count(), 3);
  await page.context().close();
});

test('every card has four answers, and “I don’t know” brings it back', async () => {
  const page = await withLessonOne();
  await page.clock.setFixedTime(new Date(Date.now() + 86_400_000));
  await page.goto(`${BASE}/review/`);
  assert.equal(await page.locator('.option').count(), 4);
  await reveal(page);
  await page.getByRole('button', { name: 'I don’t know' }).click();
  await page.getByText('You’ll see it again soon').waitFor();
  assert.equal(await page.locator('.option.wrong').count(), 0);
  assert.equal(await page.getByRole('button', { name: 'I don’t know' }).count(), 0);
  await shot(page, 'card-unsure');
  let asked = 1;
  await page.getByRole('button', { name: 'Continue' }).click();
  while (await page.locator('.option').count()) {
    asked++;
    assert.equal(await page.locator('.option').count(), 4);
    await reveal(page);
    await page.locator('.option[data-right]').click();
    await page.getByRole('button', { name: 'Continue' }).click();
  }
  assert.equal(asked, 7, 'six cards and one repeat');
  await page.goto(`${BASE}/cards/`);
  assert.equal(await page.getByText('Tomorrow').count(), 1);
  assert.equal(await page.getByText('In 6 days').count(), 5);
  await page.context().close();
});

test('a card that asks for the Burmese waits before showing the choices', async () => {
  const page = await withLessonOne();
  await page.clock.setFixedTime(new Date(Date.now() + 86_400_000));
  for (const [deck, prompt] of [['word', 'Say it out loud first.'], ['letter', 'Picture it in your head first.']]) {
    // A fixed low number makes every card ask for the Burmese.
    await page.addInitScript(() => { Math.random = () => 0.1; });
    await page.goto(`${BASE}/review/?deck=${deck}`);
    await page.getByText(prompt).waitFor();
    assert.equal(await page.locator('.option:visible').count(), 0);
    assert.ok(!(await page.getByRole('button', { name: 'I don’t know' }).isVisible()));
    await page.keyboard.press('1');
    assert.equal(await page.getByRole('button', { name: 'Continue' }).count(), 0, 'number keys wait too');
    await shot(page, `first-${deck}`);
    await page.getByRole('button', { name: 'See the choices' }).click();
    assert.equal(await page.locator('.option:visible').count(), 4);
    assert.equal(await page.getByText(prompt).count(), 0);
    await shot(page, `then-${deck}`);
    await page.locator('.option[data-right]').click();
    await page.getByText('Correct.').waitFor();
  }
  // The other direction shows the choices straight away.
  await page.addInitScript(() => { Math.random = () => 0.9; });
  await page.goto(`${BASE}/review/?deck=word`);
  assert.equal(await page.locator('.option:visible').count(), 4);
  await page.context().close();
});

/** Finishes the given lessons in one browser. */
async function withLessons(ids) {
  const page = await withLessonOne();
  for (const id of ids) {
    await page.goto(`${BASE}/lesson/${id}/`);
    await play(page, 'Lesson done');
    await page.getByText('Saved. You unlocked').waitFor();
  }
  return page;
}

test('quick rounds repeat familiar words three times and leave the cards alone', async () => {
  const page = await withLessonOne();
  await page.goto(`${BASE}/cards/`);
  assert.equal(await page.getByRole('link', { name: 'Quick rounds' }).count(), 0);
  await page.goto(`${BASE}/quick/`);
  await page.getByText('Quick rounds open soon').waitFor();
  await page.goto(`${BASE}/lesson/1-2/`);
  await play(page, 'Lesson done');
  await page.goto(`${BASE}/cards/`);
  await shot(page, 'cards-quick');
  await page.getByRole('link', { name: 'Quick rounds' }).click();
  await shot(page, 'quick-start');
  let asked = 0;
  for (let round = 1; round <= 3; round++) {
    await page.getByRole('button', { name: `Start round ${round}` }).click();
    while (await page.locator('.option').count()) {
      asked++;
      if (asked === 1) {
        await page.locator('.option:not([data-right])').first().click();
        await shot(page, 'quick-missed');
        await page.getByRole('button', { name: 'Continue' }).click();
      } else await page.locator('.option[data-right]').click();
    }
    await shot(page, `quick-${round}`);
  }
  await page.getByText('All three rounds done').waitFor();
  assert.equal(asked, 19, 'six words three times, and one repeat');
  await page.goto(`${BASE}/cards/`);
  assert.equal(await page.getByText('Tomorrow').count(), await page.locator('.deck li').count());
  await page.context().close();
});

test('the last lesson of a unit ends with something to do for real', async () => {
  const page = await phone();
  await page.goto(`${BASE}/lesson/1-3/`);
  const seen = await play(page, 'Now use it for real');
  await shot(page, 'task');
  assert.ok(!seen.has('Lesson done'));
  await page.goto(`${BASE}/lesson/1-2/`);
  await play(page, 'Lesson done');
  await page.context().close();
});

test('cards hide the pronunciation of words the learner can read', async () => {
  // Water is ရေ: ရ comes in lesson 2-2 and ေ in 3-3. Hiding starts in Unit 4.
  const page = await withLessons(['2-2', '3-1', '3-3', '4-1']);
  await page.addInitScript(() => { Math.random = () => 0.9; });
  await page.clock.setFixedTime(new Date(Date.now() + 86_400_000));
  await page.goto(`${BASE}/review/?deck=word`);
  let hidden = 0;
  let shown = 0;
  while (await page.locator('.option').count()) {
    const hint = page.getByRole('button', { name: 'Show how it’s said' });
    const say = page.locator('.tile .say');
    const water = (await page.locator('.tile [lang=my]').textContent()) === 'ရေ';
    if (await hint.count()) {
      hidden++;
      assert.ok(!(await say.isVisible()));
      await shot(page, `veiled-${hidden}`);
      if (water) { await hint.click(); assert.ok(await say.isVisible()); assert.equal(await hint.count(), 0); }
    } else { shown++; assert.ok(!water, 'water should be hidden'); assert.ok(await say.isVisible()); }
    await page.locator('.option[data-right]').click();
    assert.ok(await say.isVisible(), 'always shown with the answer');
    assert.equal(await hint.count(), 0);
    await page.getByRole('button', { name: 'Continue' }).click();
  }
  assert.ok(hidden > 0 && shown > 0, `${hidden} hidden, ${shown} shown`);
  await page.context().close();
});

test('progress saved before cards existed is kept', async () => {
  const page = await phone();
  await page.clock.setFixedTime(new Date(2026, 11, 31));
  await page.context().addCookies([{ name: COOKIE, value: 'AQAAAgAAAAIBZAABAQAAAAAAAAAhZWFrwhE54A', domain: 'localhost', path: '/BurmeseLearning/' }]);
  await page.goto(`${BASE}/cards/`);
  assert.equal(await page.locator('#word .deck li').count(), 2);
  await page.getByRole('link', { name: 'Study 2 cards' }).click();
  await play(page, 'Review done');
  await page.goto(`${BASE}/progress/`);
  await page.getByText('1 lesson finished, 2 words').waitFor();
  await page.context().close();
});

test('a backup restores on another device, and delete removes everything', async () => {
  const page = await withLessonOne();
  await page.goto(`${BASE}/progress/`);
  const code = await page.locator('#code').inputValue();
  await page.context().close();

  const other = await phone();
  await other.goto(`${BASE}/progress/`);
  await other.locator('#paste').fill(code.slice(0, -3));
  await other.getByRole('button', { name: 'Check code' }).click();
  await other.getByText('That code isn’t complete').waitFor();
  await other.locator('#paste').fill(code);
  await other.getByRole('button', { name: 'Check code' }).click();
  await other.getByRole('button', { name: 'Restore this progress' }).click();
  await other.getByText('1 lesson finished').waitFor();

  await other.getByRole('button', { name: 'Delete my progress' }).click();
  await other.getByRole('button', { name: 'Delete it' }).click();
  await other.getByText('Nothing is saved').waitFor();
  assert.equal(await saved(other), undefined);
  await other.context().close();
});

test('a damaged save is reported and never overwritten', async () => {
  const page = await phone();
  await page.context().addCookies([{ name: COOKIE, value: 'AQAAbroken', domain: 'localhost', path: '/BurmeseLearning/' }]);
  await page.goto(`${BASE}/lesson/1-3/`);
  await page.getByText('can’t be read').waitFor();
  await play(page, 'Lesson done');
  assert.equal((await saved(page)).value, 'AQAAbroken');
  await page.context().close();
});

test('two tabs keep each other’s lessons', async () => {
  const one = await withLessonOne();
  const two = await one.context().newPage();
  await one.goto(`${BASE}/lesson/1-2/`);
  await two.goto(`${BASE}/lesson/1-3/`);
  await play(one, 'Lesson done');
  await play(two, 'Lesson done');
  await two.goto(`${BASE}/progress/`);
  await two.getByText('3 lessons finished').waitFor();
  await one.context().close();
});

test('every visit restarts the life of the cookie', async () => {
  const page = await withLessonOne();
  const context = page.context();
  const old = await saved(page);
  await context.addCookies([{ ...old, expires: Date.now() / 1000 + 3600 }]);
  await page.goto(`${BASE}/words/`);
  const renewed = await saved(page);
  assert.equal(renewed.value, old.value);
  assert.ok(renewed.expires * 1000 - Date.now() > 390 * 86_400_000);
  await context.close();
});

test('blocked cookies are explained and don’t break the lesson', async () => {
  const page = await phone();
  await page.addInitScript(() => Object.defineProperty(document, 'cookie', { get: () => '', set: () => {} }));
  await page.goto(`${BASE}/lesson/1-3/`);
  await play(page, 'Lesson done');
  await page.getByRole('button', { name: 'Save my progress' }).click();
  await page.getByText('Cookies may be blocked').waitFor();
  await page.context().close();
});

test('every link and file on the main pages exists', async () => {
  const seen = new Set();
  for (const path of ['/', '/words/', '/grammar/', '/letters/', '/cards/', '/quick/', '/review/', '/progress/', '/lesson/1-1/', '/lesson/18-3/']) {
    const html = await (await fetch(BASE + path)).text();
    for (const [, url] of html.matchAll(/(?:href|src)="([^"#]+)/g)) seen.add(new URL(url, BASE + path).href);
  }
  assert.ok(seen.size > 30);
  for (const url of seen) assert.equal((await fetch(url)).status, 200, url);
});

test('works by keyboard alone', async () => {
  const page = await phone();
  await page.goto(`${BASE}/lesson/1-1/`);
  for (let i = 0; i < 120; i++) {
    const title = await page.locator('#stage h1, #stage h2').first().textContent();
    if (title === 'Lesson done') return page.context().close();
    if (await page.locator('.option:enabled').count()) {
      const right = await page.locator('.option').evaluateAll((all) => all.findIndex((o) => 'right' in o.dataset));
      await page.keyboard.press(String(right + 1));
      await page.keyboard.press('Enter');
    } else {
      if (!(await page.evaluate(() => document.activeElement?.matches('.button')))) {
        while (!(await page.evaluate(() => document.activeElement?.matches('.button')))) await page.keyboard.press('Tab');
      }
      await page.keyboard.press('Enter');
    }
  }
  assert.fail('did not finish');
});

test('no page scrolls sideways, even on a small phone', async () => {
  const page = await phone({ viewport: { width: 320, height: 640 } });
  for (const path of ['/', '/words/', '/grammar/', '/letters/', '/cards/', '/quick/', '/review/', '/progress/', '/lesson/1-1/', '/lesson/18-3/']) {
    await page.goto(BASE + path);
    await page.evaluate(() => document.fonts.ready);
    await shot(page, `narrow-${path.replace(/\W/g, '') || 'home'}`, true);
    const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    assert.ok(over <= 0, `${path} is ${over}px too wide`);
  }
  await page.context().close();
});

test('tracing draws, clears and is optional', async () => {
  const page = await phone();
  await page.goto(`${BASE}/lesson/1-1/`);
  await play(page, 'New letter');
  const canvas = page.locator('.trace canvas');
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + 60, box.y + 60);
  await page.mouse.down();
  await page.mouse.move(box.x + 160, box.y + 150, { steps: 5 });
  await page.mouse.up();
  const inked = () => canvas.evaluate((c) => c.getContext('2d').getImageData(0, 0, c.width, c.height).data.some((v) => v > 0));
  assert.ok(await inked());
  await shot(page, 'traced');
  await page.getByRole('button', { name: 'Clear' }).click();
  assert.ok(!(await inked()));
  await page.context().close();
});

test('word search and the pronunciation switch work', async () => {
  const page = await phone({ colorScheme: 'dark' });
  await page.goto(`${BASE}/words/`);
  await page.locator('#find').fill('toilet');
  assert.equal(await page.locator('[data-find]:visible').count(), 2);
  await shot(page, 'dark-words');
  await page.goto(`${BASE}/lesson/1-1/`);
  await play(page, 'New word');
  assert.ok(await page.locator('#stage .say').isVisible());
  await shot(page, 'dark-word');
  await page.getByRole('button', { name: 'Hide pronunciation' }).click();
  assert.ok(!(await page.locator('#stage .say').isVisible()));
  await page.context().close();
});

test('the first lesson explains tone, and search ignores the marks', async () => {
  const page = await phone();
  await page.goto(`${BASE}/lesson/1-1/`);
  await page.getByRole('button', { name: 'Start' }).click();
  await page.getByText('Four ways to say a syllable').waitFor();
  await shot(page, 'tones');
  await page.goto(`${BASE}/words/#guide`);
  await shot(page, 'guide');
  await page.locator('#find').fill('nee');
  assert.equal(await page.locator('[data-find]:visible').filter({ hasText: 'Near' }).count(), 1);
  await shot(page, 'nee');
  await page.context().close();
});

test('building a sentence: wrong order, taking a tile back, and another right order', async () => {
  const page = await phone();
  await page.goto(`${BASE}/lesson/10-2/`);
  await play(page, 'Build the sentence');
  const piece = (at) => page.locator(`.piece[data-at="${at}"]`);
  assert.ok(await page.getByRole('button', { name: 'Check' }).isDisabled());
  await piece(1).click();
  await piece(1).click();
  assert.equal(await page.locator('.line .piece').count(), 0, 'a tile can be taken back');
  await piece(4).click();
  await shot(page, 'build-part');
  await page.getByRole('button', { name: 'Check' }).click();
  await page.getByText('Not quite').waitFor();
  await shot(page, 'build-wrong');
  await page.getByRole('button', { name: 'Continue' }).click();
  for (let i = 0; i < 2; i++) {
    for (let at = 0; at < await page.locator('.piece[data-at]').count(); at++) await piece(at).click();
    await page.getByRole('button', { name: 'Check' }).click();
    await page.getByRole('button', { name: 'Continue' }).click();
  }
  await page.getByText('Rice and curry, please').waitFor();
  for (const at of [2, 1, 0, 3, 4]) await piece(at).click();
  await page.getByRole('button', { name: 'Check' }).click();
  await page.getByText('Correct.').waitFor();
  await shot(page, 'build-right');
  await page.context().close();
});

test('a new section lesson plays to the end and unlocks its cards', async () => {
  const page = await phone();
  await page.goto(`${BASE}/lesson/18-3/`);
  await play(page, 'Lesson done');
  await page.getByRole('button', { name: 'Save my progress' }).click();
  await page.getByText('You unlocked 3 word cards').waitFor();
  await page.goto(`${BASE}/words/`);
  await shot(page, 'words-jump');
  await page.goto(`${BASE}/grammar/`);
  await shot(page, 'grammar');
  await page.context().close();
});

test('an unknown address gets a helpful page', async () => {
  const res = await fetch(`${BASE}/nope/`);
  assert.equal(res.status, 404);
  assert.match(await res.text(), /That page isn’t here/);
});
});
