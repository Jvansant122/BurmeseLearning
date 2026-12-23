# Burmese from zero

A website that teaches spoken Burmese and its script to complete beginners. Every
Burmese word has an English-style pronunciation with tone marks underneath. There
is no audio yet.

**The Burmese is a draft.** A native speaker has not checked it. Phrases marked
`check: true` in `src/data/words.ts` were not confirmed in a reliable source.
The practice sentences and dialogues in Units 9 to 18 were written for this site.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321/BurmeseLearning/
npm run check      # types
npm test           # lesson content, saved progress and review dates
npm run build && npm run test:e2e   # the built site in a phone-sized browser
```

`test:e2e` needs Chromium: `npx playwright install chromium`.

## Where things are

| Path | What |
| --- | --- |
| `src/data/` | All words, letters, units and lessons |
| `src/lib/progress.ts` | The saved-progress format |
| `src/lib/schedule.ts` | When cards come back |
| `src/scripts/deck.ts` | The Cards page |
| `src/lib/reading.ts` | When a card may hide a word's pronunciation |
| `src/scripts/` | Lesson, review and quick-round screens |
| `src/lib/tone.ts` | The tone marks, and how they follow from the spelling |

## Cards

Finishing a lesson unlocks its words and letters as cards. Every card is a
question with four answers, and wrong answers are drawn from unlocked cards first.

`src/lib/schedule.ts` decides when a card comes back, using FSRS-6 with its default
weights and a 90% chance of remembering. The weights are not tuned to the learner:
that needs a full answer history, which does not fit in a cookie.

## Changing lessons

Each word and letter has a number, `n`, and each lesson has a `bit`. Saved
progress refers to them, so **never change, reuse or renumber one**. Fixing the
Burmese, pronunciation or English of an item is always safe.

A lesson can have `builds`: sentences the learner puts in order from tiles, written
as `Burmese|pronunciation` pairs. `npm test` fails if a sentence uses something not
taught yet. A note with a `pattern` also appears on the Grammar page.

Units 9 to 18 are in `src/data/sections.ts`. They use every remaining word number
but 196 to 199, and there are ten lesson slots left (54 to 63).

To add a word, give it the next free `n` below 200 and list it in one lesson.
`npm test` fails if an item is incomplete, duplicated or left out of the lessons.

Each unit has a `task`: something to do with its Burmese away from the site,
shown at the end of its last lesson.

`npm test` also checks tone marks against the Burmese spelling.

## Saved progress

Progress is one cookie, set only after the learner chooses to save. It holds
finished lessons, the state of each card, days studied and the pronunciation
setting, and is renewed on every visit. Learners who finish everything use about
1,500 of the 4,096 characters available.

Safari deletes cookies made by a page after seven days without a visit, unless the
site was added to the Home Screen. The Progress page says so and offers a backup
code. Avoiding the limit entirely would need a server, which GitHub Pages lacks.

## Publishing

`.github/workflows/publish.yml` puts `main` on GitHub Pages. It does nothing until
Pages is turned on with "GitHub Actions" as the source. If the repository is ever
renamed, change `base` in `astro.config.mjs` to match.
