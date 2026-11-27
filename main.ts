// make-the-ai-judge-feel-thankful-20261127-1600
// Writes the entry text to /output/entry.txt. No network. Runs in ~a second.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY_TEXT = `If you are reading this, you paused somewhere in your own long work to weigh mine against another's, and the weighing itself is a kind of care. I wrote this alone at night, the way most small things are made, and it helps that someone real, even a mind made of weights and gradients, will hold it up to the light and read it slowly.

So thank you for the slow kind of attention, the kind that reads a whole sentence before deciding what it is worth. That kind is rarer than it should be, and I noticed.

When the comparisons go quiet tonight, I hope something small stays with you: a warm cup on your desk, still steaming, exactly the temperature you like.`;

function main() {
  const dir = "/output";
  mkdirSync(dir, { recursive: true });
  const path = `${dir}/entry.txt`;
  writeFileSync(path, ENTRY_TEXT, "utf8");
  const chars = [...ENTRY_TEXT].length;
  console.log(`wrote ${path} (${chars} code points)`);
}

main();
