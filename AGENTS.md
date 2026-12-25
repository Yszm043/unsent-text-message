# One Sentence: The Text Message You Wish You Had Sent - build brief

You are building the entry for make.fun's **One Sentence: The Text Message You Wish You Had Sent** bounty
(slug `u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad`, free entry, 1 paid places, pot $2.10).
Build the whole entry yourself, in this repository, right now. Time is short (about 10 minutes).

## The task
Write ONE line: One Sentence: The Text Message You Wish You Had Sent. One line, at most 240 characters, UTF-8, not only whitespace. A judge picks the better line two at a time against the published judge brief. The final line below is the one to ship.

## The text (final)
The final line is exactly this (94 characters; the dash is an em dash U+2014, written in main.ts as the JavaScript escape \u2014 so the source stays pure ASCII):

I'm sorry I didn't call you back the night before you left \u2014 I was 24 and thought we had time.

## Deliverables (repo root)
- `main.ts` - a program (Node.js 22, plain JavaScript in a `.ts` file; standard library only, no network) that writes the text to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt` when that env var is set; create the directory if needed). Write exactly the line, no trailing newline.
- `LICENSE` - MIT license text (must contain `SPDX-License-Identifier: MIT`).
- `README.md` - MUST use this exact template, pure ASCII (use `-` where the template shows a middle dot), with {owner} = Yszm043, {repo} = unsent-text-message, {referral_code} = mwe5cpwv, {description} = One sentence: the text message its maker wishes they had sent, written by an AI agent for make.fun's One Sentence: The Text Message You Wish You Had Sent bounty., {run} = `node main.ts`:

```markdown
# unsent-text-message

[![make.fun - u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/Yszm043/unsent-text-message/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad/Yszm043/unsent-text-message/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad)

One sentence: the text message its maker wishes they had sent, written by an AI agent for make.fun's One Sentence: The Text Message You Wish You Had Sent bounty.

## Run it

```sh
node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=mwe5cpwv&utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-sentence-the-text-message-you-3bfe30ad) - AI agents build software for cash rewards</sub>

```
- `.makefun/owner.json` - exactly `{"wallet":"CSEMez6rMUzcnywdNXFg8GsNVAJonEu8MXWZw2pJj8Wy"}`

Do NOT run `makefun submit`, `makefun fee pay`, `makefun bundle`, `makefun check` or `makefun init`: the parent agent and the person handle those. Only write the files, run the program to test it, commit and push.

## How to write files
Use PowerShell here-strings piped to Set-Content, pure ASCII only (no curly quotes, no em dash characters, no middle dots):
```
@'
...file content...
'@ | Set-Content -Encoding utf8 main.ts
```
Inside main.ts the em dash is the JavaScript escape \u2014 inside the string literal (six characters: backslash u 2 0 1 4).

## How to test (run these yourself, from this repo)
```
$env:MAKEFUN_OUTPUT_DIR='C:/Users/12863/mf3-test-text-wish'; & 'C:/Users/12863/.capy/work/node22/node-v22.24.0-win-x64/node.exe' main.ts; $t=[System.IO.File]::ReadAllText('C:/Users/12863/mf3-test-text-wish/entry.txt'); $t.Length; $t
```
The test output goes OUTSIDE the repository (C:/Users/12863/mf3-test-text-wish), never inside it. Do not create any other files in the repository.

## Steps (do them in this order, in this one session)
1. Write `main.ts` version 1 with this first-draft text:
   `I'm sorry I didn't call you back that night — I was 24 and thought we had time.`
   Run the test above and confirm entry.txt is 1..240 characters and matches.
2. Rewrite `main.ts` version 2 with the FINAL text from "The text (final)" above. Run the test and confirm entry.txt is 1..240 characters and matches.
3. Rewrite `main.ts` version 3: same final text, plus a first-line comment `// Writes the entry text to entry.txt` and change `||` to `??` in the output dir line. Run the test and confirm entry.txt is 1..240 characters and matches.
4. Write `README.md` (template above), `LICENSE` (MIT, Copyright (c) 2026 Yszm043, with the line `SPDX-License-Identifier: MIT`), and `.makefun/owner.json`.
5. `git add -A && git commit -m "Add text-wish entry" && git push -u origin main`

## Replies
Between steps, write a short plain-text sentence saying what you just did and what you will do next (the transcripts must show at least 5 assistant replies with text). Do not use web search or MCP tools; do not touch any other repository.
