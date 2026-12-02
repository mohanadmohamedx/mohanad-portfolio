// Generates the sample placeholder artwork in /public/images.
// Run once:  node scripts/make-placeholders.mjs   (you can delete the output after adding real images)
import { mkdirSync, writeFileSync } from 'node:fs';

const out = new URL('../public/images/', import.meta.url);
mkdirSync(out, { recursive: true });

const palettes = [
  ['#14120f', '#ff6b4a', '#f4f1ea'],
  ['#f4f1ea', '#c8350f', '#14120f'],
  ['#2a2622', '#ffb199', '#ff6b4a'],
  ['#e9e3d6', '#14120f', '#ff6b4a'],
];

function art(name, w, h, label, i) {
  const [bg, a, b] = palettes[i % palettes.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="${bg}"/>
  <circle cx="${w * 0.72}" cy="${h * 0.38}" r="${h * 0.3}" fill="${a}"/>
  <rect x="${w * 0.08}" y="${h * 0.58}" width="${w * 0.36}" height="${h * 0.26}" rx="${h * 0.04}" fill="${b}" opacity=".9"/>
  <path d="M${w * 0.5} ${h * 0.9}q${w * 0.1} -${h * 0.35} ${w * 0.22} -${h * 0.1}t${w * 0.2} -${h * 0.05}" stroke="${b}" stroke-width="${h * 0.02}" fill="none" stroke-linecap="round"/>
  <text x="${w * 0.08}" y="${h * 0.16}" font-family="sans-serif" font-size="${h * 0.045}" font-weight="700" fill="${b}">${label}</text>
  <text x="${w * 0.08}" y="${h * 0.22}" font-family="sans-serif" font-size="${h * 0.03}" fill="${b}" opacity=".7">placeholder · replace me</text>
</svg>`;
  writeFileSync(new URL(`${name}.svg`, out), svg);
}

const items = [
  ['cover-ah', 1600, 1000, 'AH Mobile Store'],
  ['cover-social', 1200, 1200, 'Social campaign'],
  ['cover-web', 1600, 1000, 'Portfolio website'],
  ['cover-app', 1600, 1000, 'Full-stack app'],
  ['gallery-ah-1', 1600, 1000, 'Logo + palette'],
  ['gallery-ah-2', 1600, 1000, 'Signage + price tags'],
  ['gallery-social-1', 1600, 1000, 'Post templates'],
  ['gallery-web-1', 1600, 1000, 'Work grid'],
  ['gallery-app-1', 1600, 1000, 'App screen'],
  ['portrait', 800, 1000, 'Your portrait here'],
];
items.forEach(([n, w, h, l], i) => art(n, w, h, l, i));
console.log(`Wrote ${items.length} placeholder images.`);
