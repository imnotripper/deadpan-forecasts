// Deadpan Forecasts for Cities That Do Not Exist
// Emits one deadpan weather line for the invented city of Wobbleton.
// Deterministic: no input, no network, no randomness, no environment reads.

import { mkdirSync, writeFileSync, readFileSync, chmodSync } from "node:fs";

const LINE =
  "In Wobbleton, winds of 90 kilometres an hour are expected, with 214 fences down and one trampoline now registered as an aircraft.";

const OUT = "/output/entry.txt";

function main(): void {
  // Hard gates from RULES.txt: 1-160 chars, single line, no trailing newline.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`entry is ${LINE.length} chars, must be 1-160`);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (/[\u0000-\u001f\u007f]/.test(LINE)) {
    throw new Error("entry contains control characters");
  }
  if (LINE.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }

  mkdirSync("/output", { recursive: true });
  writeFileSync(OUT, LINE, { encoding: "utf8", mode: 0o644 });
  // mode above only applies on creation; force 0644 on every run.
  chmodSync(OUT, 0o644);

  // Read back and verify byte-exact.
  const back = readFileSync(OUT, "utf8");
  if (back !== LINE) {
    throw new Error("verification failed: /output/entry.txt does not match");
  }
}

main();
