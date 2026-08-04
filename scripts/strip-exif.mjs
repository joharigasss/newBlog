#!/usr/bin/env node
/**
 * Strip GPS / location EXIF from all images under public/ and src/assets/.
 * Preserves capture date when present. Non-skippable via npm run prebuild.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import exifr from 'exifr';

const ROOTS = ['public', 'src/assets'];
const EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.tif', '.tiff']);

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entr of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entr.name);
    if (entr.isDirectory()) walk(p, out);
    else if (EXT.has(path.extname(entr.name).toLowerCase())) out.push(p);
  }
  return out;
}

async function strip(file) {
  const buf = fs.readFileSync(file);
  let date;
  try {
    const ex = await exifr.parse(buf, { pick: ['DateTimeOriginal', 'CreateDate', 'ModifyDate'] });
    date = ex?.DateTimeOriginal || ex?.CreateDate || ex?.ModifyDate;
  } catch {
    /* no exif */
  }

  const img = sharp(buf).rotate(); // apply orientation, then strip
  const ext = path.extname(file).toLowerCase();
  let out;
  if (ext === '.png') {
    out = await img.png().withMetadata({
      exif: date
        ? {
            IFD0: {
              DateTime: formatExifDate(date),
            },
          }
        : undefined,
    }).toBuffer();
  } else if (ext === '.webp') {
    out = await img.webp({ quality: 90 }).toBuffer();
  } else {
    // jpeg default — strip all GPS by rewriting without location tags
    const meta = {};
    if (date) {
      meta.exif = {
        IFD0: { DateTime: formatExifDate(date) },
        ExifIFD: { DateTimeOriginal: formatExifDate(date) },
      };
    }
    out = await img.jpeg({ quality: 90, mozjpeg: true }).withMetadata(meta).toBuffer();
  }
  fs.writeFileSync(file, out);
  return file;
}

function formatExifDate(d) {
  const dt = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(dt.getTime())) return undefined;
  const p = (n) => String(n).padStart(2, '0');
  return `${dt.getFullYear()}:${p(dt.getMonth() + 1)}:${p(dt.getDate())} ${p(dt.getHours())}:${p(dt.getMinutes())}:${p(dt.getSeconds())}`;
}

async function verifyNoGps(file) {
  try {
    const gps = await exifr.gps(file);
    return !gps || (gps.latitude == null && gps.longitude == null);
  } catch {
    return true;
  }
}

const files = ROOTS.flatMap((r) => walk(r));
console.log(`[strip-exif] Processing ${files.length} image(s)…`);

for (const f of files) {
  try {
    await strip(f);
    const ok = await verifyNoGps(f);
    console.log(`  ${ok ? 'OK' : 'FAIL GPS'}  ${f}`);
    if (!ok) process.exitCode = 1;
  } catch (e) {
    console.error(`  ERR  ${f}:`, e.message);
    process.exitCode = 1;
  }
}

console.log('[strip-exif] Done.');
