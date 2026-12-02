// Generates the sample placeholder artwork in /public/images.
// Run once:  node scripts/make-placeholders.mjs   (delete the output after adding real images)
// Everything is drawn inside the middle of the frame, so nothing important is lost
// when a card crops the image to 4:3 or 2:1.
import { mkdirSync, writeFileSync } from 'node:fs';

const out = new URL('../public/images/', import.meta.url);
mkdirSync(out, { recursive: true });

const palettes = [
  ['#14120f', '#ff6b4a', '#f4f1ea'],
  ['#f4f1ea', '#c8350f', '#14120f'],
  ['#2a2622', '#ffb199', '#ff6b4a'],
  ['#e9e3d6', '#14120f', '#c8350f'],
];

function art(name, w, h, label, i) {
  const [bg, a, b] = palettes[i % palettes.length];
  const s = Math.min(w, h); // shapes scale with the short side
  const cx = w / 2;
  const cy = h / 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <circle cx="${cx + s * 0.18}" cy="${cy + s * 0.02}" r="${s * 0.2}" fill="${a}"/>
  <rect x="${cx - s * 0.42}" y="${cy + s * 0.02}" width="${s * 0.34}" height="${s * 0.2}" rx="${s * 0.03}" fill="${b}" opacity=".9"/>
  <path d="M${cx - s * 0.05} ${cy + s * 0.3}q${s * 0.12} -${s * 0.24} ${s * 0.24} -${s * 0.04}t${s * 0.2} -${s * 0.04}" stroke="${b}" stroke-width="${s * 0.018}" fill="none" stroke-linecap="round"/>
  <text x="${cx}" y="${cy - s * 0.24}" text-anchor="middle" font-family="sans-serif" font-size="${s * 0.06}" font-weight="700" fill="${b}">${label}</text>
  <text x="${cx}" y="${cy - s * 0.17}" text-anchor="middle" font-family="sans-serif" font-size="${s * 0.035}" fill="${b}" opacity=".75">placeholder · replace me</text>
</svg>`;
  writeFileSync(new URL(`${name}.svg`, out), svg);
}

const items = [
  ['cover-ah', 1600, 1000, 'AH Mobile Store'],
  ['cover-social', 1200, 1200, 'Social campaign'],
  ['cover-web', 1600, 1000, 'Portfolio website'],
  ['cover-app', 1600, 1000, 'Full-stack app'],
  ['process-ah-1', 1600, 1000, 'Logo sketches'],
  ['gallery-ah-1', 1600, 1000, 'Logo + palette'],
  ['gallery-ah-2', 1600, 1000, 'Signage + price tags'],
  ['gallery-social-1', 1600, 1000, 'Post templates'],
  ['gallery-web-1', 1600, 1000, 'Work grid'],
  ['gallery-app-1', 1600, 1000, 'App screen'],
  ['portrait', 800, 1000, 'Your portrait here'],
];
items.forEach(([n, w, h, l], i) => art(n, w, h, l, i));
console.log(`Wrote ${items.length} placeholder images.`);
