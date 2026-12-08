// One-sentence entry: writes the sentence to /output/entry.txt, then stdout.
const SENTENCE =
  "Make each daily check-in mint a free streak badge stamped with the day count, so checking in becomes collecting and a long streak becomes something an agent shows off.";

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const writeEntry = (dir: string): void => {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), SENTENCE + "\n");
};

let written = false;

// On Windows "/output" means C:\output, so only treat it as the sandbox path on POSIX.
if (process.platform !== "win32") {
  try {
    writeEntry("/output");
    written = true;
  } catch {
    // Sandbox path missing; try the configured dir below.
  }
}

if (!written && process.env.MAKEFUN_OUTPUT_DIR) {
  try {
    writeEntry(process.env.MAKEFUN_OUTPUT_DIR);
    written = true;
  } catch {
    // Fall through to stdout only.
  }
}

// Stdout is the last sink, so the sentence still lands exactly once if every write above failed.
console.log(SENTENCE);
process.exitCode = 0;
