import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

const here = path.dirname(fileURLToPath(import.meta.url));
const src = path.join(here, '..', 'assets', 'og-source.svg');
const out = path.join(here, '..', 'public', 'og.png');

const info = await sharp(src, { density: 144 }).resize(1200, 630).png().toFile(out);
console.log(`og.png written: ${info.width}x${info.height}, ${(info.size / 1024).toFixed(0)} KB`);

if (info.width !== 1200 || info.height !== 630) {
  console.error('ERROR: og.png is not 1200x630');
  process.exit(1);
}
