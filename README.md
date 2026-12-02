# Mohanad Soleman — Portfolio

Bilingual (English / Arabic, full RTL) portfolio for a graphic designer who builds for the web.
React 19 · Vite · Tailwind CSS v4 · React Router · TypeScript. Self-hosted fonts, no tracking.

**All content lives in one file: [`src/data/content.ts`](src/data/content.ts).** You rarely need to touch a component.

## Run locally

Requires Node 22.18+ (tested on 26; `engines` in `package.json` tells Vercel/Netlify the same).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the built site
```

## Edit content

Open `src/data/content.ts`. Text is bilingual: `{ en: '...', ar: '...' }`.
Anything marked `[placeholder]` / `[نموذجي]` is sample text to replace.

| I want to… | Change |
| --- | --- |
| Update name, headline, availability | `person` |
| Add/remove social links | `links` — an empty `''` hides that icon everywhere |
| Add my CV | put `CV.pdf` in `public/`, set `links.cv = '/CV.pdf'` |
| Edit About text | `about` |
| Edit jobs / education | `timeline` |
| Edit tools | `skills` — each tool is `{ name: 'Figma', short: 'Fg' }`; `short` is the 2-letter tile |
| Wire the contact form | `formEndpoint` (see below) |

### Add a project
Copy any object in `projects`, change `slug` (the URL: `/work/<slug>`), title, category (`Branding | Social | Print | Web`), images and story. Filter buttons appear automatically for the categories you use. For web projects fill `liveUrl` and `codeUrl` to show the "Live site" / "Code" buttons. Use `inProgress: true` for unfinished work. Put sketches and iterations in `processImages` (optional); they appear under the Process steps.

`order` controls position. `size: 'wide'` asks for a card that spans two columns; the grid also widens a card by itself when it would otherwise sit alone in a row (for example after filtering), so there are never empty gaps.

### Swap images
1. Put full-size JPG/PNG files in a folder `originals/` at the project root.
2. `npm run images` converts them to WebP (max 2000px wide) in `public/images/`.
3. In `content.ts` point `src` to `/images/<name>.webp` and set the real `width` / `height` (prevents layout shift) and a meaningful `alt` in both languages.

The current `.svg` covers are generated placeholders (`node scripts/make-placeholders.mjs`); delete them once replaced. Replace `public/images/portrait.svg` with your photo too.

### Contact form
1. Create a free form at [formspree.io](https://formspree.io), copy its endpoint (`https://formspree.io/f/xxxx`).
2. Paste it into `formEndpoint`.

The form only shows when a message can actually reach you: with `formEndpoint` set, or with `links.email` set (then it opens the visitor's email app, addressed to you). With neither, the Contact section shows a "Message me on LinkedIn" button instead.

### Favicon, share image, sitemap, Google
- Favicon: `public/favicon.svg` (monogram "MS"). Edit or replace it.
- On every `npm run build`, `scripts/generate-seo-assets.mjs` regenerates `public/og-image.png` (share preview), `public/apple-touch-icon.png` (iPhone home screen) and `public/sitemap.xml` from `content.ts`.
- The page title, description, share tags and the JSON-LD Person schema (with your profile links as `sameAs`) are written into `index.html` from `content.ts` by a small plugin in `vite.config.ts`. You never edit them by hand; just set your final domain in `person.siteUrl`.

## Deploy

**Vercel** — push to GitHub → vercel.com → *Add New Project* → import the repo. Framework: Vite (auto). `vercel.json` already handles page refreshes on `/work/...`.

**Netlify** — *Add new site → Import from Git*. Build command `npm run build`, publish directory `dist`. `public/_redirects` already handles routing.

### Custom domain (e.g. mohanadsoleman.com)
1. Buy the domain (Namecheap, GoDaddy, Cloudflare…).
2. Vercel: *Project → Settings → Domains → Add* `mohanadsoleman.com`; Netlify: *Domain management → Add custom domain*.
3. At your registrar add the DNS records the dashboard shows (usually an `A` record for the root and a `CNAME` for `www`).
4. Wait for HTTPS to turn on (minutes to a few hours), then make sure `person.siteUrl` matches and redeploy.

## Project structure

```
src/
  data/content.ts     ← all content (edit this)
  i18n/               language context (sets <html lang dir>)
  hooks/              theme, scroll reveal, SEO tags
  components/         Header, Hero, Work, About, Timeline, Skills, Contact…
  pages/              Home, CaseStudy (one template for all projects), NotFound
scripts/              image optimiser, sitemap/OG generator, placeholders
```

Design notes: colours are CSS variables switched by `data-theme`; layout uses logical properties (`ms-`, `ps-`, `border-s`) so Arabic mirrors automatically; Arabic-only tweaks use the `ar:` variant (for example `ar:leading-[1.4]`, since Arabic needs more line height and no letter-spacing); motion is disabled under `prefers-reduced-motion`.

## Known limits
- It is a client-rendered SPA: Google runs the JS and indexes it, but link scrapers (LinkedIn/WhatsApp) only see the tags in `index.html`, so every shared link shows the home preview. Pre-rendering per-project previews would need a framework such as Next.js.
- The language is a visitor setting, not a separate URL, so search engines index the English version.
- Lighthouse scores were not measured yet: run it on the deployed site after adding real images.
