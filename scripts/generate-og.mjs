#!/usr/bin/env node
/** Generate default OG image and per-slug placeholders if missing. */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const OUT = 'public/images/og';
fs.mkdirSync(OUT, { recursive: true });

const defaultSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#e8f0e6"/>
      <stop offset="100%" stop-color="#f0ebe3"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect x="0" y="0" width="16" height="630" fill="#2f5d3a"/>
  <text x="80" y="280" font-family="Hiragino Sans, Yu Gothic, sans-serif" font-size="64" font-weight="700" fill="#1e3d26">Gardening For All</text>
  <text x="80" y="360" font-family="Hiragino Sans, Yu Gothic, sans-serif" font-size="36" fill="#2c2c2c">家庭菜園の手引き</text>
</svg>`;

const dest = path.join(OUT, 'default.png');
await sharp(Buffer.from(defaultSvg)).png().toFile(dest);
console.log('[og] Wrote', dest);
