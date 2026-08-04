#!/usr/bin/env node
/**
 * Collect used code points from src/ and emit tmp/fonts/unicodes.txt
 * Then run pyftsubset (see README / NOTES).
 */
import fs from 'node:fs';
import path from 'node:path';

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (/\.(md|mdx|astro|ts|css|html)$/.test(e.name)) out.push(p);
  }
  return out;
}

const set = new Set();
const base =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .,;:!?@#%&*()[]{}\'"/\\-+_=<>|~`^、。「」『』・ー〜…％℃㎡×÷±★☆◆■□▲●○※→←↑↓【】（）';
for (const ch of base) set.add(ch);

for (const f of walk('src')) {
  for (const ch of fs.readFileSync(f, 'utf8')) {
    if (ch.codePointAt(0) > 0x20) set.add(ch);
  }
}

fs.mkdirSync('tmp/fonts', { recursive: true });
const uni = [...set]
  .map((ch) => ch.codePointAt(0))
  .filter(Boolean)
  .sort((a, b) => a - b)
  .map((n) => 'U+' + n.toString(16).toUpperCase())
  .join(',');
fs.writeFileSync('tmp/fonts/unicodes.txt', uni);
console.log(`[font-subset] ${set.size} unique chars → tmp/fonts/unicodes.txt`);
