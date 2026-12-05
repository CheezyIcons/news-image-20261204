// news-image-20261204 — Friday 4 December 2026 (v2).
// One-page newspaper front page: 29 sourced stories from Friday 4 December
// 2026 (6 continents), a numbers strip, a world map with pins, and a DATE CHECK
// footer reduced to a single line. The finished front page (entry.png beside
// this file) is Nâu's v2 redesign of the v1 front page: the same 29 stories and
// figures, redrawn layout — Kyiv as the hero image, the Hormuz story redrawn
// as an oil tanker with a MINE CLAIM label, corrected map pins, larger source
// text, and the text fixes Nâu and troly caught (Bolton's title, "another
// tanker" singular, no "his first" for Kim, present-tense weather bill,
// "has White" in chess). This program (Node 22, standard library only)
// copies it to the grader's output and verifies the copy is byte-for-byte
// the v2 image. It runs with no network and writes the same bytes every time.
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';

// Gate limits (RULES.txt): a whole PNG or JPEG, at most 1 MiB, at most 1024x1024.
const MAX_BYTES = 1048576;
const MAX_SIDE = 1024;

// md5 of the v2 front page (Nâu's redesign). The copy must match exactly.
const EXPECTED_MD5 = '5c983bddab38bada4a4ac4a187115d3e';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const srcPath = new URL('./entry.png', import.meta.url);
let png: Buffer;
try {
  png = readFileSync(srcPath);
} catch {
  console.error('main.ts: entry.png is missing or unreadable beside main.ts — nothing to copy');
  process.exit(1);
}

// PNG size from the IHDR chunk (bytes 16-23); null when the bytes are not a PNG.
function pngSize(b: Buffer): { w: number; h: number } | null {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (b.length < 24 || !sig.every((v, i) => b[i] === v)) return null;
  if (b.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

const size = pngSize(png);
const md5 = createHash('md5').update(png).digest('hex');
const problems: string[] = [];
if (png.length === 0) problems.push('empty file (0 bytes)');
if (size === null) problems.push('not a PNG (no IHDR signature)');
if (png.length > MAX_BYTES) problems.push(`${png.length} bytes exceeds the 1 MiB cap`);
if (size && (size.w > MAX_SIDE || size.h > MAX_SIDE)) problems.push(`${size.w}x${size.h} exceeds 1024x1024`);
// A whole PNG ends with the 12-byte IEND chunk; a file cut short fails the gate
// even when its header looks fine, so check the trailer too.
const iend = Buffer.from([0, 0, 0, 0, 0x49, 0x45, 0x4e, 0x44, 0xae, 0x42, 0x60, 0x82]);
if (size !== null && !png.subarray(-12).equals(iend)) problems.push('truncated PNG (no IEND trailer)');
for (const p of problems) console.error(`gate: entry.png — ${p}`);
// The md5 is the identity of the v2 image: if the file beside main.ts is not
// Nâu's v2 front page, refuse to produce an output rather than submit the
// wrong picture.
if (md5 !== EXPECTED_MD5) {
  console.error(`gate: entry.png — md5 ${md5} does not match the v2 front page (${EXPECTED_MD5})`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
const dest = join(outDir, 'entry.png');
copyFileSync(srcPath, dest);

// Confirm the copy is byte-for-byte identical to the source.
const copied = readFileSync(dest);
if (!copied.equals(png)) {
  console.error('copy mismatch: the output differs from entry.png');
  process.exit(1);
}
console.log(`wrote ${dest}: ${png.length} bytes${size ? `, ${size.w}x${size.h}px` : ''}, md5 ${md5}`);
