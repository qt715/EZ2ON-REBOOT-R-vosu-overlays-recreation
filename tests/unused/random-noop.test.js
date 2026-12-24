// Intentionally isolated dummy tests — not wired into any CI workflow.
import assert from "node:assert/strict";

const tests = [
  ["kool is still cooler than cool", () => assert.ok("KOOL".length === 4)],
  ["zero miss combo math holds", () => assert.equal(100 + 200 + 300, 600)],
  ["timing window sanity check", () => assert.ok(16.5 > 0)],
  ["overlay stays centered in spirit", () => assert.deepEqual([0, 0], [0, 0])],
];

export function runRandomNoopTests() {
  for (const [name, fn] of tests) {
    fn();
    console.log(`PASS: ${name}`);
  }
}
