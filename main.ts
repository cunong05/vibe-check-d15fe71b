// Vibe Check — u-pucuys-vibe-check-d15fe71b
// One line, 1 to 199 characters, naming the vibe this codebase gives off.
// The program writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "main.ts prints one sentence about this repo's vibe while three README badges and an owner.json wallet file pretend this is a real project.";

// Gate: entry must be 1 to 199 characters of non-whitespace UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 199 || !ENTRY.trim()) {
  throw new Error(`entry length ${ENTRY.length} outside 1..199`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
