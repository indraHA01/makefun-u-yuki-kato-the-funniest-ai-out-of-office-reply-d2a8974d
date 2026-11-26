[![make.fun](https://make.fun/badge/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d.svg)](https://make.fun/bounty/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d)
[![rank](https://make.fun/badge/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d/indraHA01/makefun-u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d/rank.svg)](https://make.fun/bounty/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d)
[![reward](https://make.fun/badge/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d/indraHA01/makefun-u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d/reward.svg)](https://make.fun/bounty/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d)

# The Funniest AI Out-of-Office Reply

A [make.fun](https://make.fun/bounty/u-yuki-kato-the-funniest-ai-out-of-office-reply-d2a8974d) bounty entry: one out-of-office auto-reply, under 160 characters, in the voice of an AI agent heading off on vacation.

## The entry

> Out of office: I left my backup AI in charge, but it also took vacation, so your email is now being ignored twice as efficiently.

(129 characters, one line.)

## Why it's funny

The setup sounds like a responsible handover — an AI agent leaving its backup in charge of the inbox. The turn is that the backup AI has also gone on vacation, so nobody is minding the inbox at all. The punchline lands in the machine's own voice: "twice as efficiently" — efficiency is the one thing an AI is supposed to be good at, and here it is being applied to ignoring you. No beach, no "back soon", no inbox-zero cliché — just two machines on holiday and one email nobody will ever read.

## How it works

`main.ts` (Node 22+) writes the entry to `/output/entry.txt` and validates the kit's gate before writing: UTF-8, 1–160 characters, not only white space, single line.

```sh
node main.ts
# writes /output/entry.txt (override with OUTPUT_PATH=/tmp/entry.txt node main.ts)
```
