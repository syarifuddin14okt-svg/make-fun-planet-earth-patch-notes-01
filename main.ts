// Planet Earth v2.0 Patch Notes — make.fun entry.
// Writes one patch note line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. Deterministic: no network, no randomness,
// no model call. The line is a fixed string; before writing, the program
// enforces the bounty gate itself (UTF-8, 1-180 characters, one non-blank
// line) and fails loudly instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Fixed: clocks now sync to the sun. Regression: daylight saving time still edits everyone's schedule twice a year without asking.";

function main(): void {
  const chars = [...LINE];
  if (chars.length < 1 || chars.length > 180) {
    throw new Error(`gate: line is ${chars.length} characters, must be 1-180`);
  }
  if (LINE.trim().length === 0) {
    throw new Error("gate: line is only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("gate: line must be a single line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${chars.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
