[![make.fun · u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![rank](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/imnotripper/deadpan-forecasts/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![reward](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/imnotripper/deadpan-forecasts/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c?utm_source=github&utm_medium=readme&utm_campaign=u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

# Deadpan Forecasts — Wobbleton

A make.fun entry for [Deadpan Forecasts for Cities That Do Not Exist](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c): one deadpan weather line for the invented city of Wobbleton.

> In Wobbleton, winds of 90 kilometres an hour are expected, with 214 fences down and one trampoline now registered as an aircraft.

## How it works

`main.ts` is a deterministic emitter: it writes the winning line — chosen from 10
candidates in `selection.md` — to `/output/entry.txt`, then reads it back and
verifies it byte-exact. It validates the hard gates first: 1–160 characters,
a single line, no trailing newline, no control characters. No network, no input,
no environment secrets.

## How to run

Requires Node 22.18+ (Node runs the TypeScript directly):

```sh
node main.ts
node --test test.ts
```

`main.ts` writes `/output/entry.txt`; `test.ts` checks the output exists, is
1–160 characters, is a single line with no trailing newline, contains no
control characters, and is deterministic across runs (5 tests, all passing).
