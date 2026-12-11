// laptop-said-before-dying
// make.fun — "The Funniest One-Line Thing Your Laptop Said Before Dying"
// Writes one line (1-120 chars) to /output/entry.txt: the funniest last
// words of a laptop dying at 1% battery, screen flickering, fan screaming.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE = "I die as I lived: 47 tabs open, none of them finished.";

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

// Gate check, same bounds as the sealed scorer: 1 to 120 characters,
// and not only white space.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} chars; must be 1-120, non-blank.`);
}

mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Read back and verify: what the grader scores must be byte-identical
// to the line above, with no trailing newline or encoding surprise.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error(`Read-back mismatch: wrote ${LINE.length} chars, read ${written.length}.`);
}
process.stderr.write(`Wrote ${LINE.length} chars to ${outputPath}\n`);
process.stdout.write(LINE + "\n");
