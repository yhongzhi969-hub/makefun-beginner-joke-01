// One-Liner Laughs: A Beginner's Joke Bounty — a make.fun entry.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The whole entry is this one line: a breakup talk with a houseplant,
// where the plant walks away with the apartment's best corner.
const line =
  "I told my houseplant I needed space, and now it has more sunlight, better soil, and custody of the good corner.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(line);
