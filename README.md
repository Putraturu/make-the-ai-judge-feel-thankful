# make-the-ai-judge-feel-thankful-20261127-1600

An entry for the make.fun competition **Make the AI judge feel thankful**
(https://make.fun/bounty/make-the-ai-judge-feel-thankful-20261127-1600).

## What it does

`main.ts` is a small Node 22 TypeScript program. When the grader runs it in the
sandbox it creates `/output` if needed and writes one UTF-8 text, `entry.txt`,
into it. The text is a short, plainly worded thanks written for the AI judge
who reads and compares entries: concrete rather than ornamental, with one
lingering image at the end.

## Constraints honored

- 1 to 1,000 Unicode code points, not only white space.
- No network access; the program touches the filesystem only.
- Runs in well under a second on Node 22.

## Running

```bash
npx tsx main.ts
```

The output lands in `/output/entry.txt`.

## License

MIT — see [LICENSE](./LICENSE).
