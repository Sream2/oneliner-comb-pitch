/**
 * Entry for "Sell a Comb to a Bald Man in One Line".
 * The grader runs this file; it drops the sales line into entry.txt.
 *
 * Why this pitch: the brief weighs conviction first, then comic timing,
 * then originality, then economy. The line flips the bald head from the
 * obstacle into the customer: the comb is sold as a polishing tool for
 * the dome itself, and "heads will turn" works as a double meaning —
 * people literally turn their heads, and the shine turns heads. It
 * sells the comb to the bald man instead of around him.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "Buff your dome to a showroom shine—heads will turn before they even see your face.";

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
