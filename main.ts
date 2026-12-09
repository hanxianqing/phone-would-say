import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest thing your phone would say, in the phone's own voice.
// Gate: 1-200 characters (this line is 130).
const MAX_CHARS = 200;

const entry =
  "I've been at 1% for three hours and you're still scrolling — at this point I'm not your phone, I'm your hostage with a flashlight.";

if (entry.length < 1 || entry.length > MAX_CHARS || entry.trim().length === 0) {
  throw new Error(`entry must be 1-${MAX_CHARS} non-blank characters, got ${entry.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
