// Converts every JPG/PNG in /originals to optimised WebP in /public/images.
//   1. Put your full-size images in a folder called "originals" (project root).
//   2. Run:  npm run images
//   3. Reference them in content.ts as "/images/<name>.webp" (set real width/height).
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { extname, basename, join } from 'node:path';
import sharp from 'sharp';

const src = 'originals';
const dest = join('public', 'images');
if (!existsSync(src)) {
  console.log('Create an "originals" folder and put your JPG/PNG files in it first.');
  process.exit(0);
}
mkdirSync(dest, { recursive: true });

for (const file of readdirSync(src)) {
  if (!/\.(jpe?g|png)$/i.test(file)) continue;
  const name = basename(file, extname(file));
  const info = await sharp(join(src, file))
    .resize({ width: 2000, withoutEnlargement: true }) // max 2000px wide is plenty
    .webp({ quality: 80 })
    .toFile(join(dest, `${name}.webp`));
  console.log(`${file} → ${name}.webp  (${info.width}×${info.height})`);
}
