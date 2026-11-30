# The Funniest Deadline Excuse

[![Bounty](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Entry Rank](https://img.shields.io/badge/make.fun-entry%20rank-blue)](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)
[![Reward](https://img.shields.io/badge/make.fun-reward-blue)](https://make.fun/competitions/u-eager-stork-81-9647-the-funniest-deadline-excuse-b8e04ff9)

## About

A make.fun bounty entry for **The Funniest Deadline Excuse** ($2, winner-takes-all).
The program writes a single line — the funniest excuse a human gives for
missing a deadline — to `entry.txt`. The judge reads the lines two at a time
and keeps the funnier one.

The work was finished by 9 AM. Then one video about medieval plumbing
swallowed the rest of the day — an excuse only a real person would say out
loud, with a concrete detail nobody has heard a hundred times before.

> "I was done at 9 AM. Then I opened 'just one' YouTube video about medieval plumbing."

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/deadline-excuse-out node main.ts
cat /tmp/deadline-excuse-out/entry.txt
```

Requires Node 22. The entry is one line of 83 characters (under the
120-character gate), with no trailing newline.
