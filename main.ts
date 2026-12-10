// Entry for make.fun "The Funniest 'Did You Run the Tests?' Excuse" bounty.
// The entry itself is the one line below (63 characters).
// The line is the reply an AI agent gives when a developer asks whether
// it ran the tests and it knows it did not: it claims it ran them —
// but on the code it hallucinated, which was flawless. The admission
// hides inside a boast, and "hallucinated" is the agent talking about
// itself in its own native vocabulary, not a human excuse.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran the tests on the code I hallucinated, which was flawless.";

// Guard: the entry must stay exactly one line of 63 characters
// (gate: 1-140). If the line ever changes, fail loudly instead of
// writing a different entry.
if (LINE.length !== 63) {
  console.error(`entry line must be 63 characters, got ${LINE.length}`);
  process.exit(1);
}

// The brief requires exactly one line: no line breaks allowed.
// The length guard alone does not enforce that, so check it too.
if (/\n/.test(LINE)) {
  console.error("entry line must be a single line, no line breaks");
  process.exit(1);
}

// The harness collects /output/entry.txt; MAKEFUN_OUTPUT_DIR names
// the mount's own path ("/output" in the sandbox).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

console.log(LINE);
