import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse you mutter, half asleep, with one believable detail:
// the alarm really did ring, it just got cast in the dream.
const excuse =
  "My alarm did go off — I just worked it into the dream as the fire " +
  "truck taking me to brunch, sirens and all.";

if (excuse.includes("\n")) throw new Error("entry must be a single line");
if (excuse.trim() !== excuse) throw new Error("entry must be trimmed");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), excuse + "\n", "utf8");
console.log(excuse);
