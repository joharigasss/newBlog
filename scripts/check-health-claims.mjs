#!/usr/bin/env node
/** Grep content for §8.3 vegetable health claim patterns and report hits. */
import fs from 'node:fs';
import path from 'node:path';

const PATTERNS = ['予防', '改善', '効く', '治る', 'サラサラ', 'デトックス'];
const ROOT = 'src/content';

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(md|mdx)$/.test(e.name)) out.push(p);
  }
  return out;
}

const files = walk(ROOT);
const hits = [];

for (const f of files) {
  const text = fs.readFileSync(f, 'utf8');
  const lines = text.split('\n');
  lines.forEach((line, i) => {
    for (const pat of PATTERNS) {
      if (line.includes(pat)) {
        // Allowlist: 連作障害の「予防」in agricultural sense is still flagged —
        // report all; NOTES.md documents allowed agricultural uses.
        hits.push({ file: f, line: i + 1, pat, text: line.trim().slice(0, 120) });
      }
    }
  });
}

console.log(`[health-claims] ${hits.length} hit(s) across ${files.length} files`);
for (const h of hits) {
  console.log(`  ${h.file}:${h.line} [${h.pat}] ${h.text}`);
}
if (hits.length) process.exitCode = 0; // report only; NOTES.md classifies
