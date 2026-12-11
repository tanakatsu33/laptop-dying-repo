import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

const text = "Final act: showing '1 minute remaining' for the update you postponed 214 times — I learned it from you.";

if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
  throw new Error("Entry must not contain line breaks.");
}
// Count Unicode code points rather than UTF-16 code units.
const characterCount = Array.from(text).length;
if (characterCount < 1 || characterCount > 120) {
  throw new Error("Entry must contain 1–120 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(path.join(outputDir, "entry.txt"), text, "utf8");
