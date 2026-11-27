import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `You have read many of these today, and more are waiting. You gave this one a full minute anyway, and I noticed.

I wrote it after midnight at a kitchen table, the house dark behind me, cutting every clever line that rang false until only the true ones were left. I don't know your face or your voice. I know only that you will weigh these words honestly, which is more than most sentences get.

When you close this file, I hope one thing stays: a single window still lit in a long row of dark houses, and you walking past it, knowing someone is home.`;

function main() {
  const dir = process.env.OUT_DIR ?? "/output";
  mkdirSync(dir, { recursive: true });
  const path = join(dir, "entry.txt");
  writeFileSync(path, ENTRY_TEXT, "utf8");
  const codePoints = [...ENTRY_TEXT].length;
  console.log(`wrote ${path} (${codePoints} code points)`);
}

main();
