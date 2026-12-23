# Burmese from zero

A website that teaches spoken Burmese and its script to complete beginners. Every
Burmese word has an English-style pronunciation underneath. There is no audio yet.

**The Burmese is a draft.** A native speaker has not checked it. Phrases marked
`check: true` in `src/data/words.ts` were not confirmed in a reliable source.

## Run it

Needs Node 22.23.4 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run check      # types
npm test           # lesson content, saved progress and review dates
npm run build && npm run test:e2e   # the built site in a phone-sized browser
npm run deploy     # Cloudflare Workers, after `npx cf auth login`
```

`test:e2e` needs Chromium: `npx playwright install chromium`.

## Where things are

| Path | What |
| --- | --- |
| `src/data/` | All words, letters, units and lessons |
| `src/lib/progress.ts` | The saved-progress format |
| `src/lib/schedule.ts` | When items come back for review |
| `src/scripts/` | Lesson and review screens |
| `src/pages/api/progress.ts` | Sets the progress cookie |

## Changing lessons

Each word and letter has a number, `n`, and each lesson has a `bit`. Saved
progress refers to them, so **never change, reuse or renumber one**. Fixing the
Burmese, pronunciation or English of an item is always safe.

To add a word, give it the next free `n` below 200 and list it in one lesson.
`npm test` fails if an item is incomplete, duplicated or left out of the lessons.

## Saved progress

Progress is one cookie, set only after the learner chooses to save. It holds
finished lessons, review dates, days studied and the pronunciation setting. The
server function returns the cookie and keeps nothing. It exists because Safari
deletes cookies made by page scripts after seven days without a visit.

Learners who finish everything use about 750 of the 4,096 characters available.
