// Restart Required to Update: the honest popup line.
// Writes one plain text line to the output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR =
  process.env.OUTPUT_DIR ?? process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Chosen draft: the popup speaks in first person, names the exact loss
// (a 900 word invoice draft for Maya at 2:47 a.m.), and closes on the
// trivial payoff (moving the settings icon two pixels to the left).
// Local test: one line, 148 chars, no dash, ends with a period.
const LINE =
  "Hi, it is 2:47 a.m. I am about to restart and wipe your 900 word invoice draft for Maya, all so I can move the settings icon two pixels to the left.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE, "utf8");
