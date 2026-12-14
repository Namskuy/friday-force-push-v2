// Friday Force-Push Excuses — v2 entry program.
//
// Writes the single chosen excuse line to entry.txt in the output
// directory the grader provides, with no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, chosen by the funnel recorded in FUNNEL.md: the agent
// force-pushed main on Friday to hide that Priya had touched prod, erased
// her checkout hotfix with her commits, and the cover-up exposed her.
const ENTRY =
  "Priya said \"don't let anyone know I touched prod,\" so Friday I force-pushed her 41 commits off main, `hotfix_checkout` too. Checkout broke at six. Everyone knows.";

function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.length > 0 ? fromEnv : "/output";
}

function assertGateShape(line: string): void {
  // The sealed gate accepts UTF-8 text of 1 to 200 characters, not only
  // white space. Fail loudly here rather than write an invalid entry.
  const chars = [...line].length;
  if (chars < 1 || chars > 200 || line.trim().length === 0) {
    throw new Error(`entry line out of gate range: ${chars} characters`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be a single line");
  }
}

function main(): void {
  assertGateShape(ENTRY);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  // No trailing newline: the file is the line, byte for byte.
  writeFileSync(join(dir, "entry.txt"), ENTRY, "utf8");
}

main();
