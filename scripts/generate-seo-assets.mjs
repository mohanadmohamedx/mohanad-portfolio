// Generates public/sitemap.xml and public/og-image.png from src/data/content.ts.
// Runs automatically before every build (see "prebuild" in package.json). Needs Node 22.18+.
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { person, projects } from '../src/data/content.ts';

const base = person.siteUrl.replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...projects.map((p) => `/work/${p.slug}`)];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${base}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(new URL('../public/sitemap.xml', import.meta.url), sitemap);

// 1200×630 share image (LinkedIn/WhatsApp need PNG/JPG, not SVG).
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#14120f"/>
  <circle cx="1010" cy="140" r="260" fill="#ff6b4a"/>
  <rect x="80" y="80" width="84" height="84" rx="18" fill="#f4f1ea"/>
  <text x="122" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="800" fill="#14120f">${person.initials}</text>
  <text x="80" y="360" font-family="Arial, sans-serif" font-size="84" font-weight="800" fill="#f4f1ea">${person.name.en}</text>
  <text x="80" y="430" font-family="Arial, sans-serif" font-size="38" fill="#ff6b4a">${person.jobTitle.en.replace('&', '&amp;')}</text>
  <text x="80" y="560" font-family="Arial, sans-serif" font-size="28" fill="#a8a196">${base.replace('https://', '')}</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(fileURLToPath(new URL('../public/og-image.png', import.meta.url)));
console.log('sitemap.xml + og-image.png written');
