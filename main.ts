// The Cat's One-Line Resignation Letter (Node 22, standard library only).
// Writes the one line to /output/entry.txt (or MAKEFUN_OUTPUT_DIR
// outside the grader). Deterministic: every run writes identical bytes.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const line =
  "Dear Management, I resign effective immediately: the 6 a.m. yowling was unpaid overtime, and the red dot was never once caught. \u2014 The Cat";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line + '\n', 'utf8');
console.log(line);
