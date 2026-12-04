/**
 * Entry for "Sell a Comb to a Bald Man in One Line".
 * The grader runs this file; it drops the sales line into entry.txt.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitchParts = [
  "Seatbelt for a couch potato, $89:",
  "you've survived 14 years of gravity",
  "— don't get cocky now.",
];
const pitch = pitchParts.join(" ");

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(targetDir, { recursive: true });
const targetFile = join(targetDir, "entry.txt");
writeFileSync(targetFile, `${pitch}\n`, "utf8");
process.stdout.write(`entry.txt written (${pitch.length} characters)\n`);
