#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('src/content/ja/howto');

function jaCount(text) {
  const body = text.replace(/^---[\s\S]*?---\n/, '');
  return (body.match(/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/g) || []).length;
}

let allOk = true;
for (const f of fs.readdirSync(ROOT).filter((x) => x.endsWith('.md')).sort()) {
  const id = f.replace('.md', '');
  const raw = fs.readFileSync(path.join(ROOT, f), 'utf8');
  const n = jaCount(raw);
  const min = id === 'getting-started' ? 10000 : 4000;
  const max = id === 'getting-started' ? 15000 : 6000;
  const ok = n >= min && (id === 'getting-started' ? n <= max : n <= max + 500);
  if (!ok) allOk = false;
  const status = n >= min ? (n <= max || id !== 'getting-started' ? 'OK' : 'LONG') : 'SHORT';
  console.log(`${status} ${f}: ${n} (min ${min}${id === 'getting-started' ? `, max ${max}` : `, target ≤${max}`})`);
}
process.exit(allOk ? 0 : 1);
