/**
 * "Sell a Comb to a Bald Man in One Line" — make.fun entry.
 * Running this file writes the one-line pitch into entry.txt.
 *
 * The angle: most pitches treat the bald head as the problem to work
 * around. This one makes the dome the customer. The comb is reframed
 * as a polishing tool, and "heads will turn" carries a double meaning:
 * onlookers physically turn their heads, and the shine is what turns
 * them. The bald man is sold to directly, not pitied or bypassed.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch =
  "Buff your dome to a showroom shine—heads will turn before they even see your face.";

// The contest gate accepts 1..199 characters of non-blank UTF-8 text.
// Check the constant up front so a bad edit fails here, loudly, rather
// than producing an invalid entry when the grader runs.
function assertWithinGate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry text must not be blank");
  }
  if (text.length > 199) {
    throw new Error(`entry text is ${text.length} chars, gate allows 199`);
  }
}
assertWithinGate(pitch);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, `${pitch}\n`, "utf8");
process.stdout.write(`entry.txt written (${pitch.length} characters)\n`);
