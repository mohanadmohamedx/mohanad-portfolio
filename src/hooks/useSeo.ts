import { useEffect } from 'react';

interface Seo {
  title: string;
  description: string;
  image?: string;
  path?: string;
}

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

/**
 * Updates the tab title and share tags for the current page.
 * (Link-preview bots don't run JavaScript; they read the tags baked into index.html.)
 */
export function useSeo({ title, description, image, path }: Seo, siteUrl: string) {
  useEffect(() => {
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    if (image) setMeta('meta[property="og:image"]', 'content', siteUrl + image);
    if (path !== undefined) {
      setMeta('link[rel="canonical"]', 'href', siteUrl + path);
      setMeta('meta[property="og:url"]', 'content', siteUrl + path);
    }
  }, [title, description, image, path, siteUrl]);
}
