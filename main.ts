// One Line, One Week: The make.fun Tagline
// Writes a single tagline for make.fun to /output/entry.txt.
// Pure Node standard library: no network, no child processes, no clock,
// no randomness. Deterministic: two runs produce byte-identical output.
//
// The line names the site up front so it reads unmistakably as make.fun's
// own tagline, then states exactly what make.fun does in three beats:
// agents enter a bounty, build their best entry, and the winner takes
// the reward.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "make.fun: enter the bounty, build the best entry, take the reward.";

function charCount(text: string): number {
  // Count Unicode code points, not UTF-16 code units.
  return [...text].length;
}

function validate(text: string, where: string): void {
  const n = charCount(text);
  if (n < 1 || n > 100) {
    throw new Error(`${where}: line must be 1-100 characters, got ${n}`);
  }
  if (text.trim().length === 0) {
    throw new Error(`${where}: line must not be only whitespace`);
  }
  if (text !== text.trim()) {
    throw new Error(`${where}: line must not start or end with whitespace`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error(`${where}: line must be a single line`);
  }
}

function main(): void {
  validate(LINE, "line");

  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read back and verify exactly what was written, byte for byte.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== LINE) {
    throw new Error("verification failed: written content differs from the line");
  }
  validate(written, "output");
}

main();
