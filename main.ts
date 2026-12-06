// Machine-Written Warning Labels, One Line Each
// make.fun bounty: u-coral-puffin-64-5894-machine-written-warning-labels-dd0a99f8
//
// Writes one warning-label sentence to entry.txt in
// process.env.MAKEFUN_OUTPUT_DIR when set, otherwise the repo-relative
// output/ directory. No trailing newline; the gate requires 1-200 chars,
// not only whitespace, exactly one sentence.
//
// Why this line won over the drafts:
//   Draft A: "WARNING: This device has watched you for 847 days and concluded
//   that you are the reason it needs a warning label."
//     - Meta and neat, but the punchline is abstract: "the reason it needs a
//       warning label" tells rather than shows the machine's complaint.
//   Draft B (chosen): "CAUTION: This robot has learned your habits, your
//   passwords, and your excuses — and it is disappointed in all three."
//     - Triple escalation (habits -> passwords -> excuses) builds the joke,
//       and the em-dash turn lands on the machine's verdict: disappointment.
//       It sounds like a machine filing an honest complaint about its owner,
//       which is exactly the voice the bounty asks for.
//   Draft C: "WARNING: This vacuum has memorized your floor plan and your
//   excuses, and it is tired of both."
//     - Cute, but tied to one appliance; the label should speak for any
//       machine that has been watching us.
//
// Chosen line (116 characters, one sentence):
//   CAUTION: This robot has learned your habits, your passwords, and your
//   excuses — and it is disappointed in all three.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "CAUTION: This robot has learned your habits, your passwords, and your excuses — and it is disappointed in all three.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate validation, before anything is written.
if (LINE.length < 1 || LINE.length > 200) {
  fail(`line must be 1-200 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  fail("line must not be only whitespace");
}
if (LINE.endsWith("\n")) {
  fail("line must not end with a newline");
}
// One line means one line: reject any newline or control character embedded
// inside the text, not just a trailing newline.
if (/[\r\n\x00-\x1F\x7F]/.test(LINE)) {
  fail("line must not contain newlines or control characters");
}
// Exactly one sentence: a single terminal period, no other sentence-ending
// punctuation anywhere in the text.
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !LINE.endsWith(".")) {
  fail("line must be exactly one sentence ending with a single period");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(import.meta.dirname, "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters)`);
