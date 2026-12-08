// One-Line Memecoin Pitch: $RENTDUE.
// The program prints one checkable pitch line to /output/entry.txt.
// No network, no randomness: every run writes the same line.

// The entry: a single line, 135 characters, inside the 160 limit.
// A deflationary memecoin pegged to the landlord's patience, guaranteed
// to go up on the first of every month.
const ENTRY =
  'RENTDUE is a deflationary memecoin pegged to your landlord\'s patience — the only asset guaranteed to go up on the first of every month.';

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');

// Verified locally: the written line is 135 characters, inside the 160 limit.
