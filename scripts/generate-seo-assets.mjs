// Generates public/sitemap.xml, public/og-image.png and public/apple-touch-icon.png
// from src/data/content.ts. Runs automatically before every build (see "prebuild"
// in package.json). Needs Node 22.18+ (it imports a .ts file directly).
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { person, projects } from '../src/data/content.ts';

const out = (name) => fileURLToPath(new URL(`../public/${name}`, import.meta.url));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const base = person.siteUrl.replace(/\/$/, '');
const today = new Date().toISOString().slice(0, 10);
const urls = ['/', ...projects.map((p) => `/work/${p.slug}`)];

// ── sitemap.xml ──
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${esc(base + u)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`;
writeFileSync(out('sitemap.xml'), sitemap);

// ── 1200×630 share image (LinkedIn/WhatsApp need PNG/JPG, not SVG) ──
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#14120f"/>
  <circle cx="1010" cy="140" r="260" fill="#ff6b4a"/>
  <rect x="80" y="80" width="84" height="84" rx="18" fill="#f4f1ea"/>
  <text x="122" y="140" text-anchor="middle" font-family="Arial, sans-serif" font-size="44" font-weight="800" fill="#14120f">${esc(person.initials)}</text>
  <text x="80" y="360" font-family="Arial, sans-serif" font-size="84" font-weight="800" fill="#f4f1ea">${esc(person.name.en)}</text>
  <text x="80" y="430" font-family="Arial, sans-serif" font-size="38" fill="#ff6b4a">${esc(person.jobTitle.en)}</text>
  <text x="80" y="560" font-family="Arial, sans-serif" font-size="28" fill="#a8a196">${esc(base.replace(/^https?:\/\//, ''))}</text>
</svg>`;
await sharp(Buffer.from(og)).png().toFile(out('og-image.png'));

// ── 180×180 home-screen icon for iPhone/iPad (full-bleed: iOS rounds the corners itself) ──
const touch = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="180" height="180">
  <rect width="64" height="64" fill="#14120f"/>
  <path d="M14 46V18h7l11 16 11-16h7v28h-7V30L32 46 21 30v16z" fill="#ff6b4a"/>
</svg>`;
await sharp(Buffer.from(touch)).png().toFile(out('apple-touch-icon.png'));

console.log('sitemap.xml, og-image.png and apple-touch-icon.png written');
