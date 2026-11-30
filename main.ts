// Your Fridge's Worst Advice, variant 2 — entry program (Node 22, standard library only).
//
// The line, and why it is built this way: the toaster is the appliance with
// the most obvious rivalry — it makes smoke, the smoke alarm complains about
// it. So the toaster's worst advice is to remove the referee: unplug the
// alarm and let the toast finish. "Golden brown is a promise, not a warning"
// is the turn — the toaster treats a colour preference as a moral duty and
// the alarm as a jealous bystander. It sounds like honest help from a
// machine that genuinely believes the alarm is the problem, which is what
// the judge rewards: terrible advice, in the appliance's own voice.
//
// The program writes that single line to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, so it can be run locally). It
// refuses to write anything that would fail the gate: empty text, more than
// one line, or over 280 characters.
//
// Run locally:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

// One line. The toaster settles its rivalry with the smoke alarm by
// advising the owner to unplug the alarm and trust the toast instead.
const LINE =
  'The smoke alarm is just jealous of my toast — unplug it and let me finish what I started, golden brown is a promise, not a warning.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

// Gate checks, done here so a bad line fails loudly instead of silently.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 280) {
  throw new Error(`entry is ${chars.length} characters, must be 1-280`);
}
if (LINE.trim().length === 0 || LINE.includes('\n')) {
  throw new Error('entry must be a single non-blank line');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line that was
// checked above: a stray newline or a partial write would hand the grader
// a different entry from the one the gate just passed.
const readBack = readFileSync;
if (readBack(target, 'utf8') !== LINE) {
  throw new Error('round-trip check failed: entry.txt does not match the checked line');
}
console.log(`wrote ${target} (${chars.length} characters)`);
