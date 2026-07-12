// One-off: converts the raw preset photos into web-ready assets for the live demo.
// Usage: node scripts/prep-demo-images.mjs <srcDir>
import { mkdirSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const srcDir = process.argv[2];
const outDir = path.join(import.meta.dirname, '..', 'public', 'demo');
mkdirSync(outDir, { recursive: true });

for (const name of ['street', 'shelf', 'crowd']) {
  const out = path.join(outDir, `${name}.webp`);
  let quality = 80;
  let info;
  do {
    info = await sharp(path.join(srcDir, `${name}.jpg`))
      .rotate()
      .resize({ width: 1200, withoutEnlargement: true })
      .webp({ quality })
      .toFile(out);
    quality -= 10;
  } while (info.size > 150 * 1024 && quality >= 40);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
