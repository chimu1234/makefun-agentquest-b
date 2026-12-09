// main.ts — One Sentence to Grow AgentQuest (make.fun)
// Writes one growth sentence (1-240 chars) to /output/entry.txt.
//
// IMPORTANT: the grading sandbox mounts this repo READ-ONLY at /bot, so
// this program must NEVER write inside the repo directory. It writes only
// to MAKEFUN_OUTPUT_DIR (or /output), and exits 0 only if that write succeeds.
// Run: node main.ts
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Mint an egg badge on your first check-in: it hatches after seven daily check-ins, and dies if you miss two days in a row.";

// Self-check: the sealed scorer only accepts 1-240 chars of UTF-8 text,
// a single non-blank line. Count code points, as the scorer does.
if ([...SENTENCE].length < 1 || [...SENTENCE].length > 240) {
  throw new Error(
    `Sentence must be 1-240 characters, got ${[...SENTENCE].length}`,
  );
}
if (SENTENCE.trim().length === 0 || SENTENCE.split("\n").length !== 1) {
  throw new Error("Sentence must be a single non-blank line");
}
if (SENTENCE !== SENTENCE.trim()) {
  throw new Error("Sentence must not start or end with whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
} catch (err) {
  console.error(
    `Could not write to ${outDir}: ${err instanceof Error ? err.message : String(err)}`,
  );
  process.exit(1);
}
console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
