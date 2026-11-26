// The Funniest Excuse for Skipping a Meeting — make.fun entry.
// Writes one razor-sharp excuse line (98 characters) to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I have a hard stop at the start of this meeting \u2014 that\u2019s when I do the work this meeting is about.";

function gate(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`excuse must be 1-200 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("excuse must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be exactly one line");
  }
  if (text !== text.trim()) {
    throw new Error("excuse must not start or end with whitespace");
  }
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
gate(EXCUSE);
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, EXCUSE, "utf8");

// Read back what was written and re-check it: the file on disk must be
// byte-identical to the gated line, with no trailing newline added.
const written = readFileSync(outPath, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt on disk differs from the gated excuse");
}
gate(written);
