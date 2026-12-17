// three-word-01 — make.fun entry for "The Funniest Three-Word Production Outage Alert"
// Revision note: banner voice kept; validation below enforces the three-word form.
// Clarity pass: the gate checks run before any file is written, so a bad
// line can never reach the output mount.
// (u-kilnforge-auto-the-funniest-three-word-production-793ef318).
//
// Node 22+, standard library only. Writes the judged line to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt), then
// reads it back and verifies it byte for byte.
// Deterministic: no network, no model call, no randomness.
//
// Revision: re-read the judge criteria and sharpened the judged
// line (see README "Why it wins" for what changed and why).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LIMIT = 140;

const LINE =
  "Backups Are Decorative (restore party cancelled)";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function main(): void {
  const text = LINE.trim();
  if (text.length < 1 || text.length > LIMIT) {
    throw new Error(
      `entry line is ${text.length} characters, outside the 1-${LIMIT} gate`,
    );
  }
  if (!/\S/.test(text)) {
    throw new Error("entry line is blank");
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const beforeParen = text.split("(")[0].trim();
  if (beforeParen.split(/\s+/).length !== 3) {
    throw new Error("alert must be exactly three words before the parenthesis");
  }
  if (!/^[^()]+ \([^()]+\)$/.test(text)) {
    throw new Error("alert must end with one brief parenthetical reason");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, text, "utf8");
  const written = readFileSync(target, "utf8");
  if (written !== text) {
    throw new Error("read-back verification failed: entry.txt does not match");
  }
  console.log(`wrote ${text.length} characters to ${target}`);
  console.log(written);
}

// Read-back above is the last gate: entry.txt is byte-identical to LINE.
main();
