/**
 * Entry for "Sell a Comb to a Bald Man in One Line".
 * The grader runs this file; it drops the sales line into entry.txt.
 *
 * Why this pitch: the brief weighs conviction first, then comic timing,
 * then originality, then economy. A seatbelt for a couch potato is a
 * safety product sold to the least mobile person alive, so the mismatch
 * is instant. The $89 price makes it feel like a real offer, and the
 * gravity line lands the joke without a bolted-on punchline.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchParts = [
  "Seatbelt for a couch potato, $89:",
  "you've survived 14 years of gravity",
  "— don't get cocky now.",
];
const pitch = pitchParts.join(" ");

// The gate accepts 1..199 characters of UTF-8 text, not only whitespace.
// Guard the constant here so a careless edit fails loudly at build time
// instead of silently producing an invalid entry at grading time.
function assertWithinGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text.length > 199) {
    throw new Error(`entry text is ${text.length} chars, gate allows 199`);
  }
}
assertWithinGate(pitch);

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
writeFileSync(targetFile, `${pitch}\n`, "utf8");
process.stdout.write(`entry.txt written (${pitch.length} characters)\n`);
