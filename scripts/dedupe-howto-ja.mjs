#!/usr/bin/env node
/** Remove duplicate trailing paragraphs from howto files. */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve('src/content/ja/howto');

function jaCount(text) {
  const body = text.replace(/^---[\s\S]*?---\n/, '');
  return (body.match(/[\u3000-\u303f\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/g) || []).length;
}

for (const f of fs.readdirSync(ROOT).filter(x => x.endsWith('.md'))) {
  const p = path.join(ROOT, f);
  let lines = fs.readFileSync(p, 'utf8').split('\n');
  // dedupe consecutive identical non-empty lines from bottom
  while (lines.length > 1) {
    const last = lines[lines.length - 1].trim();
    const prev = lines[lines.length - 2].trim();
    if (last === '' && lines[lines.length - 3]?.trim() === lines[lines.length - 2]?.trim()) {
      lines.pop();
      continue;
    }
    if (last !== '' && last === prev) {
      lines.pop();
      continue;
    }
    break;
  }
  // remove multiple consecutive duplicate blocks
  let text = lines.join('\n');
  const paragraphs = text.split(/\n\n+/);
  const deduped = [];
  for (const para of paragraphs) {
    const t = para.trim();
    if (!t) continue;
    if (deduped.length && deduped[deduped.length - 1].trim() === t) continue;
    deduped.push(para);
  }
  text = deduped.join('\n\n') + '\n';
  fs.writeFileSync(p, text, 'utf8');
  console.log(`${f}: ${jaCount(text)} ja`);
}
