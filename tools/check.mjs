// A practice version of the kit's gate, for use before submitting: it reads the same things the
// scorer reads — game/ as plain files within its caps, every reference inside index.html and the
// modules it reaches, the screenshots' names, bytes and pixel sizes, and dossier.json against a
// fresh buildDossier — and prints one line per rule with pass or fail.
//
//   node tools/check.mjs
//
// It is not the official check (that runs on make.fun's server); it is here so nothing obvious is
// discovered after submission.

import { existsSync, lstatSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, posix, relative } from 'node:path';
import { buildDossier } from '../vendor/makefun-game.ts';

const ROOT = new URL('..', import.meta.url).pathname;
const GAME = join(ROOT, 'game');
const SHOTS = join(ROOT, 'screenshots');
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

const results = [];
const check = (name, ok, detail) => results.push({ name, ok, detail });

/* ------------------------------ game/ tree ------------------------------ */

function walk(dir, base = '') {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = base ? `${base}/${entry.name}` : entry.name;
    out.push({ rel, dir: entry.isDirectory(), path: join(dir, entry.name) });
    if (entry.isDirectory()) out.push(...walk(join(dir, entry.name), rel));
  }
  return out;
}

const tree = walk(GAME);
const files = tree.filter((entry) => !entry.dir);
const links = tree.filter((entry) => {
  const stats = lstatSync(entry.path);
  return stats.isSymbolicLink() || (!stats.isFile() && !stats.isDirectory());
});

check('game/ holds no symlinks or special files', links.length === 0, links.map((l) => l.rel).join(', '));
check(`game/ entries at most ${CAPS.game_max_files}`, tree.length <= CAPS.game_max_files, `${tree.length} entries`);

const gameBytes = files.reduce((sum, file) => sum + statSync(file.path).size, 0);
check('game/ bytes within cap', gameBytes <= CAPS.game_max_bytes, `${gameBytes} bytes`);

const longPaths = tree.filter((entry) => Buffer.byteLength(entry.rel) > CAPS.game_path_max_bytes);
check('every path under game/ within cap', longPaths.length === 0, longPaths.map((p) => p.rel).join(', '));

const index = join(GAME, 'index.html');
check('game/index.html exists and is a file', existsSync(index) && statSync(index).isFile(), '');
check('game/index.html within 1 MiB', statSync(index).size <= 1048576, `${statSync(index).size} bytes`);

/* ------------------------------ references ------------------------------ */

const inside = (p) => {
  const abs = join(GAME, p);
  return abs.startsWith(GAME) && existsSync(abs) && statSync(abs).isFile();
};

const badRefs = [];

function resolveRef(spec, fromFile) {
  if (typeof spec !== 'string' || spec.trim() === '') return null;
  if (spec.startsWith('data:')) return null;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(spec) || spec.startsWith('//')) {
    badRefs.push(`${fromFile} -> ${spec} (scheme)`);
    return null;
  }
  const target = spec.startsWith('/')
    ? spec.slice(1)
    : posix.normalize(posix.join(posix.dirname(fromFile), spec));
  if (target.startsWith('..')) {
    badRefs.push(`${fromFile} -> ${spec} (climbs out of game/)`);
    return null;
  }
  if (!inside(target)) {
    badRefs.push(`${fromFile} -> ${spec} (no such file in game/)`);
    return null;
  }
  return target;
}

// index.html: script src, link href, media src, and the import map
const html = readFileSync(index, 'utf8');
const attr = /<(script|link|img|source|video|audio|iframe)\b[^>]*?\b(src|href)\s*=\s*["']([^"']+)["']/gi;
const reached = new Set();
let match;
while ((match = attr.exec(html))) {
  const target = resolveRef(match[3], 'index.html');
  if (target && target.endsWith('.js')) reached.add(target);
}

const importMapMatch = html.match(/<script[^>]*type=["']importmap["'][^>]*>([\s\S]*?)<\/script>/i);
const importMap = importMapMatch ? JSON.parse(importMapMatch[1]) : null;

// every reachable module, and what it imports
const queue = [...reached];
const seen = new Set();
while (queue.length > 0) {
  const file = queue.pop();
  if (seen.has(file)) continue;
  seen.add(file);
  const source = readFileSync(join(GAME, file), 'utf8');
  if (/\b(https?|ftp):\/\//.test(source) || /\bimport\s*\(\s*["']\/\//.test(source)) {
    badRefs.push(`${file} holds an absolute URL`);
  }
  const specs = [
    ...source.matchAll(/\b(?:import|export)\s+(?:[^'"]*?\bfrom\s*)?["']([^"']+)["']/g),
    ...source.matchAll(/\bimport\s*\(\s*["']([^"']+)["']\s*\)/g),
  ].map((m) => m[1]);
  for (const spec of specs) {
    if (spec.startsWith('node:')) continue;
    if (!spec.startsWith('.') && !spec.startsWith('/')) {
      const mapped = importMap && importMap.imports ? importMap.imports[spec] : null;
      if (!mapped) {
        badRefs.push(`${file} -> ${spec} (bare specifier with no import map)`);
        continue;
      }
      const target = resolveRef(mapped, file);
      if (target) queue.push(target);
      continue;
    }
    const target = resolveRef(spec, file);
    if (target) queue.push(target);
  }
}

check('every reference stays inside game/ or is a data: URI', badRefs.length === 0, badRefs.slice(0, 6).join(' | '));
check('no bare specifiers without an import map', !badRefs.some((r) => r.includes('bare specifier')), '');

/* ------------------------------ screenshots ------------------------------ */

function imageSize(bytes) {
  if (bytes[0] === 0x89 && bytes[1] === 0x50) {
    return { kind: 'PNG', width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    let i = 2;
    while (i < bytes.length) {
      if (bytes[i] !== 0xff) { i++; continue; }
      const marker = bytes[i + 1];
      const length = bytes.readUInt16BE(i + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { kind: 'JPEG', height: bytes.readUInt16BE(i + 5), width: bytes.readUInt16BE(i + 7) };
      }
      i += 2 + length;
    }
  }
  return null;
}

const shotNames = readdirSync(SHOTS).filter((name) => !name.startsWith('.')).sort();
check('3 or 4 screenshots', shotNames.length >= 3 && shotNames.length <= 4, shotNames.join(', '));
check('screenshot names are allowed characters', shotNames.every((n) => /^[A-Za-z0-9_][A-Za-z0-9._-]{0,127}$/.test(n)), '');
check('every screenshot within 256 KiB', shotNames.every((n) => statSync(join(SHOTS, n)).size <= 262144), '');
check('every screenshot is a whole PNG or JPEG', shotNames.every((n) => imageSize(readFileSync(join(SHOTS, n)))), '');
check(
  'screenshot pixels: long side <= 1280, short side >= 480',
  shotNames.every((n) => {
    const size = imageSize(readFileSync(join(SHOTS, n)));
    return size && Math.max(size.width, size.height) <= 1280 && Math.min(size.width, size.height) >= 480;
  }),
  shotNames.map((n) => { const s = imageSize(readFileSync(join(SHOTS, n))); return `${n} ${s.width}x${s.height}`; }).join(', '),
);

/* ------------------------------ the dossier ------------------------------ */

const built = buildDossier(ROOT.replace(/\/$/, ''), CAPS);
const dossierPath = join(ROOT, 'out', 'dossier.json');
const written = existsSync(dossierPath) ? readFileSync(dossierPath) : Buffer.alloc(0);
check('dossier.json is what buildDossier writes', written.equals(Buffer.from(built)), `${written.length} bytes written, ${Buffer.byteLength(built)} built`);
check('dossier.json within 1.5 MiB', Buffer.byteLength(built) <= 1572864, `${Buffer.byteLength(built)} bytes`);

/* ------------------------------ report ------------------------------ */

let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? 'ok  ' : 'FAIL'}  ${r.name}${r.detail ? ` — ${r.detail}` : ''}`);
}
console.log(`\n${results.length - failed}/${results.length} checks pass`);
if (failed > 0) process.exitCode = 1;
