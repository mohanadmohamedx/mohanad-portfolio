import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { links, person, seo } from './src/data/content.ts';

/** Escape text for use inside HTML text or attribute values. */
const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Fills the __TOKENS__ in index.html from src/data/content.ts, so the share tags
 * and the JSON-LD Person schema never drift from the site's content file.
 * (Link-preview bots read this static HTML; they don't run JavaScript.)
 */
function seoFromContent(): Plugin {
  const site = person.siteUrl.replace(/\/$/, '');
  // Public profiles only: email, WhatsApp and the CV are not profiles.
  const sameAs = Object.entries(links)
    .filter(([key, url]) => url && !['email', 'whatsapp', 'cv'].includes(key))
    .map(([, url]) => url);

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name.en,
    jobTitle: person.jobTitle.en,
    url: site,
    image: site + seo.ogImage,
    address: { '@type': 'PostalAddress', addressLocality: 'Giza', addressCountry: 'EG' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Osmania University' },
    sameAs,
  };

  const tokens: Record<string, string> = {
    __TITLE__: escapeHtml(seo.title.en),
    __DESCRIPTION__: escapeHtml(seo.description.en),
    __NAME__: escapeHtml(person.name.en),
    __SITE_URL__: escapeHtml(site),
    __OG_IMAGE__: escapeHtml(site + seo.ogImage),
    // `<` escaped so the JSON can never close the <script> tag early
    __JSON_LD__: JSON.stringify(personSchema).replace(/</g, '\\u003c'),
  };

  return {
    name: 'seo-from-content',
    transformIndexHtml: (html) => html.replace(/__[A-Z_]+__/g, (token) => tokens[token] ?? token),
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), seoFromContent()],
});
