// Statistik Nusantara — submission entrypoint (Node 22, stdlib only).
//
// What it does, in order:
//   1. Works out where the repository root is (beside this file) and where
//      the output goes: $MAKEFUN_OUTPUT_DIR, or /output in the grader.
//   2. Copies app/ and screenshots/ into the output directory.
//   3. Builds dossier.json from those copied files with the kit's vendored
//      buildDossier, under the scorer's caps, and writes it beside them.
//
// The run is deterministic: same input files give byte-identical output,
// because the copy is a plain file copy and buildDossier writes canonical
// JSON. Nothing here reads the network, the clock, or the environment
// beyond the single output-dir variable above.
//
// Outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The scorer's caps (from the kit's gate): the text cap shapes the dossier
// bytes; the rest refuse an entry the scorer would refuse anyway.
const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function requireDir(path: string, label: string): void {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    fail(`${label} is missing or is not a directory: ${path}`);
  }
}

function copyTree(from: string, to: string, label: string): void {
  requireDir(from, label);
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}

function listFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory() ? listFiles(join(dir, entry.name)) : [join(dir, entry.name)],
  );
}

function main(): void {
  const appDir = join(repoRoot, 'app');
  const shotsDir = join(repoRoot, 'screenshots');
  requireDir(appDir, 'app/');
  requireDir(shotsDir, 'screenshots/');

  // Start from a clean output directory so a stale file from an earlier
  // run can never leak into this submission.
  rmSync(outputDir, { recursive: true, force: true });
  mkdirSync(outputDir, { recursive: true });

  copyTree(appDir, join(outputDir, 'app'), 'app/');
  copyTree(shotsDir, join(outputDir, 'screenshots'), 'screenshots/');

  const dossier = buildDossier(outputDir, DOSSIER_CAPS);
  writeFileSync(join(outputDir, 'dossier.json'), dossier);

  const appFiles = listFiles(join(outputDir, 'app')).length;
  const shotFiles = listFiles(join(outputDir, 'screenshots')).length;
  console.log(`main.ts: wrote ${outputDir} — app/${appFiles} files, ${shotFiles} screenshots, dossier.json ${dossier.length} bytes`);
}

main();
