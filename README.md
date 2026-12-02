# Mohanad Soleman — Portfolio

Bilingual (English / Arabic, full RTL) portfolio for a graphic designer who builds for the web.
React 19 · Vite · Tailwind CSS v4 · React Router · TypeScript. Self-hosted fonts, no tracking.

**All content lives in one file: [`src/data/content.ts`](src/data/content.ts).** You rarely need to touch a component.

## Run locally

Requires Node 22.18+ (tested on 26).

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
| Edit tools | `skills` |
| Wire the contact form | `formEndpoint` (see below) |

### Add a project
Copy any object in `projects`, change `slug` (the URL: `/work/<slug>`), title, category (`Branding | Social | Print | Web`), images and story. Filter tabs appear automatically for the categories you use. For web projects fill `liveUrl` and `codeUrl` to show the "Live site" / "Code" buttons. Use `inProgress: true` for unfinished work. `order` controls position; `size: 'wide'` makes a card span two columns.

### Swap images
1. Put full-size JPG/PNG files in a folder `originals/` at the project root.
2. `npm run images` converts them to WebP (max 2000px wide) in `public/images/`.
3. In `content.ts` point `src` to `/images/<name>.webp` and set the real `width` / `height` (prevents layout shift) and a meaningful `alt` in both languages.

The current `.svg` covers are generated placeholders (`node scripts/make-placeholders.mjs`); delete them once replaced. Replace `public/images/portrait.svg` with your photo too.

### Contact form
1. Create a free form at [formspree.io](https://formspree.io), copy its endpoint (`https://formspree.io/f/xxxx`).
2. Paste it into `formEndpoint`. Until then, the form opens the visitor's email app (and needs `links.email`).

### Favicon, share image, sitemap
- Favicon: `public/favicon.svg` (monogram "MS"). Edit or replace it.
- Share preview: `public/og-image.png` and `public/sitemap.xml` are regenerated from `content.ts` on every `npm run build` (`scripts/generate-seo-assets.mjs`). Set your final domain in `person.siteUrl`.
- Also update the static `index.html` JSON-LD `sameAs` array and the `og:` / canonical URLs if your domain differs. Link previews read `index.html`, because a single-page app cannot serve per-page tags to scrapers.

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

Design notes: colours are CSS variables switched by `data-theme`; layout uses logical properties (`ms-`, `ps-`, `border-s`) so Arabic mirrors automatically; motion is disabled under `prefers-reduced-motion`.

## Known limits
It is a client-rendered SPA: Google runs the JS and indexes it, but link scrapers (LinkedIn/WhatsApp) only see the tags in `index.html`, so every shared link shows the home preview. Pre-rendering per-project previews would need a framework such as Next.js.
Lighthouse scores were not measured yet — run it on the deployed site after adding real images.
