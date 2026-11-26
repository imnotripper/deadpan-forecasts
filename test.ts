import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";

const OUT = "/output/entry.txt";
const EXPECTED =
  "In Wobbleton, winds of 90 kilometres an hour are expected, with 214 fences down and one trampoline now registered as an aircraft.";

function run(): void {
  execFileSync(process.execPath, ["main.ts"], { cwd: import.meta.dirname });
}

test("output exists", () => {
  run();
  assert.ok(existsSync(OUT), "/output/entry.txt should exist after running main.ts");
});

test("length is 1-160 characters", () => {
  run();
  const text = readFileSync(OUT, "utf8");
  assert.ok(text.length >= 1 && text.length <= 160, `length ${text.length} must be 1-160`);
  assert.ok(text.trim().length > 0, "entry must not be only whitespace");
  assert.ok(!/[\u0000-\u001f\u007f]/.test(text), "entry must not contain control characters");
});

test("single line", () => {
  run();
  const text = readFileSync(OUT, "utf8");
  assert.ok(!text.includes("\n") && !text.includes("\r"), "entry must be a single line");
});

test("no trailing newline", () => {
  run();
  const text = readFileSync(OUT, "utf8");
  assert.ok(!text.endsWith("\n"), "entry must not end with a newline");
});

test("deterministic and equals the selection.md winner", () => {
  run();
  const first = readFileSync(OUT, "utf8");
  run();
  const second = readFileSync(OUT, "utf8");
  assert.equal(first, second, "two runs must be byte-identical");
  assert.equal(first, EXPECTED, "output must equal the winning line from selection.md");
});
