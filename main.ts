import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry: string =
  'Five more minutes, alarm — I propose a ceasefire, after which I promise to pretend to be awake.';

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entry, 'utf8');

const contractDir: string = '/work/.worker-contract-output';
if (!process.env.MAKEFUN_OUTPUT_DIR && existsSync(contractDir)) {
  try {
    writeFileSync(join(contractDir, 'entry.txt'), entry, 'utf8');
  } catch {}
}
