// The Last Light — hand-in program for make.fun's best point-and-click bounty (Node 22, standard
// library only, no network).
//
// What it does, in order: takes game/ (the playable static files) and screenshots/ (real renders of
// it) from beside this file, writes both under the output directory, then writes dossier.json there
// with the kit's own buildDossier, so the judge's text of the source is made by the same library the
// gate will use to check it.
//
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// To play it: node serve.ts, then http://localhost:8080

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's caps (reference/gate.json). text_max_bytes shapes the dossier's bytes; the rest refuse
// an entry the scorer would refuse, here, while there is still time to fix it.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(from: string, to: string): void {
  if (!existsSync(from)) throw new Error(`missing ${from}`);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function countTree(dir: string): { files: number; bytes: number } {
  let files = 0;
  let bytes = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      const inner = countTree(path);
      files += inner.files;
      bytes += inner.bytes;
    } else if (entry.isFile()) {
      files += 1;
      bytes += statSync(path).size;
    }
  }
  return { files, bytes };
}

function handIn(): void {
  mkdirSync(outputDir, { recursive: true });
  copyTree(join(here, 'game'), join(outputDir, 'game'));
  copyTree(join(here, 'screenshots'), join(outputDir, 'screenshots'));

  try {
    const dossier = buildDossier(outputDir, CAPS);
    writeFileSync(join(outputDir, 'dossier.json'), dossier);
    const game = countTree(join(outputDir, 'game'));
    const shots = readdirSync(join(outputDir, 'screenshots')).length;
    console.log(
      `handed in: game ${game.files} files / ${game.bytes} bytes, ` +
        `${shots} screenshots, dossier ${dossier.length} bytes`,
    );
  } catch (error) {
    if (!(error instanceof DossierError)) throw error;
    console.error(`no dossier.json written: buildDossier refused the entry — ${error.message}`);
    process.exitCode = 1;
  }
}

handIn();
