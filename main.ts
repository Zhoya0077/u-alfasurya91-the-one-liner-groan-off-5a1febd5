// The One-Liner Groan-Off — u-alfasurya91-the-one-liner-groan-off-5a1febd5
// Writes a single original one-line dad joke to $MAKEFUN_OUTPUT_DIR/entry.txt
// (fallback /output/entry.txt) and self-checks it against the sealed gate:
// UTF-8 text, 1-140 characters, not only whitespace, a single line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I swapped my car's horn for a kazoo, so now every traffic jam is a jam session.";

function gate(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`gate: entry is ${text.length} chars, must be 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: entry must be a single line");
  }
  if (text !== text.trim() || text.includes("  ")) {
    throw new Error("gate: entry has leading/trailing or doubled whitespace");
  }
  const words = text.split(" ").length;
  if (words < 5 || words > 30) {
    throw new Error(`gate: entry has ${words} words, must be 5-30`);
  }
  // No self-explanation, no setup beyond the joke itself: one premise, one pun.
  if (!/[.!?]$/.test(text)) {
    throw new Error("gate: entry must end with terminal punctuation");
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
gate(ENTRY);
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length}-char entry to ${join(outDir, "entry.txt")}`);
