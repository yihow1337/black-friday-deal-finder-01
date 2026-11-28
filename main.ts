// Pricefinch hand-in program (Node 22, standard library only).
//
// The deal finder itself is the static site in app/. This program is only the courier: it copies
// app/ and screenshots/ out of the repository into the output directory and writes dossier.json
// there with the kit's own buildDossier, which reads what it just copied. vendor/ is the kit's
// copy, untouched, because the scorer rebuilds the dossier with the same library and compares the
// two byte for byte.
//
// Run it here with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// In the grader the output directory is /output.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repo = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Caps the scorer applies. text_max_bytes is the only one that shapes what is written; the rest
// make this program fail here, loudly, rather than hand in something the gate would refuse.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handOver(name: string): void {
  const from = join(repo, name);
  const to = join(outDir, name);
  mkdirSync(to, { recursive: true });
  if (existsSync(from)) cpSync(from, to, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
handOver('app');
handOver('screenshots');

writeFileSync(join(outDir, 'dossier.json'), buildDossier(outDir, CAPS));
