// Turn $25 Into More in 7 Days: One Line
// Writes the one-line money plan to entry.txt in the output directory
// given by MAKEFUN_OUTPUT_DIR, falling back to the repo's output/ folder.
//
// The plan: flip thrift-store jackets — $25 buys five $5 jackets on day 1,
// each listed at $15; three sales by day 7 make $45, and any unsold jacket
// gets cut to $10 instead of sitting. Concrete split, prices, target, and
// a fallback if the first listing does not sell.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Spend $25 on five $5 thrift-store jackets at Goodwill on day 1, wash and photograph them, list each on Facebook Marketplace for $15; sell three by day 7 for $45, and cut any unsold ones to $10.";

/** The gate: entry.txt must be UTF-8 text of 1-240 characters, not only whitespace. */
function validateLine(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 240) {
    throw new Error(`entry line is ${chars} characters, must be 1-240`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function resolveOutputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir && envDir.trim().length > 0) {
    return envDir;
  }
  return join(import.meta.dirname, "output");
}

function main(): void {
  validateLine(LINE);
  const outDir = resolveOutputDir();
  // Never chmod or remove the output directory itself: on the grader it is
  // a root-owned mount point. Only create it if missing and write inside it.
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, LINE, "utf8");
  // Read back and verify byte-for-byte so a truncated or garbled write fails loudly.
  const written = readFileSync(target, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt read-back does not match the intended line");
  }
  validateLine(written);
}

main();
