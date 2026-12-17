# One Line: The Funniest Excuse for Being Late to Work

[![make.fun · u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/ttksdhz/late-to-work-excuse/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/ttksdhz/late-to-work-excuse/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

> My alarm clock was abducted by a time-traveling squirrel; it returned just as I was about to leave, demanding a nut as ransom.

126 characters (limit: 140).

## How it works

- `generator.js` — holds the entry text and exports `generateEntry()`. Deterministic: no randomness, no network, no clock.
- `main.ts` — Node 22 entrypoint. Validates the entry is 1–140 characters, then writes it to `/output/entry.txt`.
- `submission.txt` — the entry text, exactly one line.
- `LICENSE` — MIT License.

## Run

```sh
node --check generator.js
node main.ts
node generator.js
```
