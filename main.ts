// The Funniest Excuse for Skipping a Meeting
// Writes one razor-sharp excuse (<= 200 chars) to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const EXCUSE =
  "I joined, saw 47 people on the call, and left. That's not skipping \u2014 that's triage.";

// The sealed gate refuses anything blank or over 200 characters.
if (EXCUSE.trim().length === 0 || EXCUSE.length > 200) {
  throw new Error(`entry invalid: ${EXCUSE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : resolve(fileURLToPath(new URL(".", import.meta.url)), "out");

mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, EXCUSE + "\n", "utf8");
chmodSync(entryPath, 0o644); // the grader collects outputs as another user
console.log(`wrote entry.txt (${EXCUSE.length} chars, ${Buffer.byteLength(EXCUSE, "utf8")} bytes)`);
