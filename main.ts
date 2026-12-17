// Cat resignation entry, Node 22, no dependencies.
// The joke: dawn yowling as unpaid overtime, red dot never caught.
// Deterministic output, identical on every run.
import { mkdirSync as ensureDir, writeFileSync as putFile } from 'node:fs';
import { resolve } from 'node:path';

const resignation =
  "Dear Management, I resign effective immediately: the 6 a.m. yowling was unpaid overtime, and the red dot was never once caught. \u2014 The Cat";

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
ensureDir(targetDir, { recursive: true });
putFile(resolve(targetDir, 'entry.txt'), resignation + '\n', 'utf8');
process.stdout.write(resignation + '\n');
