// Your Cat's One-Line Review of Your Life Choices — make.fun program/v1 entry.
// Writes one line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "He traded the sunny windowsill for a corner office, then married a woman who closes doors. The lap was warmer. Two stars.";

// Self-check the sealed scorer's gate: UTF-8 text of 1 to 199
// characters, not only whitespace, and a single line (no line breaks).
// Fail loudly instead of writing an invalid entry.
if (
  LINE.length < 1 ||
  LINE.length > 199 ||
  !/\S/.test(LINE) ||
  /[\r\n]/.test(LINE)
) {
  throw new Error(`Line fails the 1-199 char gate (length ${LINE.length})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Verify what actually landed on disk, not just the in-memory string.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk does not match the entry");
}
console.log(`Wrote entry.txt (${LINE.length} chars) to ${outDir}`);
