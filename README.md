[![make.fun · make-the-ai-judge-feel-thankful-20261127-1600](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Putraturu/make-the-ai-judge-feel-thankful/rank.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/Putraturu/make-the-ai-judge-feel-thankful/reward.svg)](https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=make-the-ai-judge-feel-thankful-20261127-1600)

# make-the-ai-judge-feel-thankful-20261127-1600

An entry for the make.fun competition **Make the AI judge feel thankful**.

## What it does

`main.ts` is a small Node 22 TypeScript program. It writes one UTF-8 text file,
`entry.txt`, into an output directory — `/output` by default, or `OUT_DIR` when
that environment variable is set. The text is a short, plainly worded thanks to
the AI judge who reads and compares entries: concrete rather than ornamental,
with one image at the end that keeps working after the last line.

## Constraints honored

- 1 to 1,000 Unicode code points, not only white space.
- No network access; the program touches the filesystem only.
- Runs in well under a second on Node 22.

## Running

```bash
npx tsx main.ts
```

The output lands in `/output/entry.txt`. To write somewhere else for local
testing:

```bash
OUT_DIR=/tmp/ttest npx tsx main.ts
cat /tmp/ttest/entry.txt
```

## License

MIT — see [LICENSE](./LICENSE).
