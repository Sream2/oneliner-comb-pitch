import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Sell a Comb to a Bald Man in One Line — make.fun entry. Writes the entry text deterministically.
const text = "Seatbelt for a couch potato, $89: you've survived 14 years of gravity — don't get cocky now.";
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text, "utf8");
