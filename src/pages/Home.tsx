import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { person, seo } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { useSeo } from '../hooks/useSeo';
import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Hero } from '../components/Hero';
import { Skills } from '../components/Skills';
import { Timeline } from '../components/Timeline';
import { Work } from '../components/Work';

export default function Home() {
  const { t } = useLang();
  const { hash } = useLocation();
  useSeo({ title: t(seo.title), description: t(seo.description), image: seo.ogImage, path: '/' }, person.siteUrl);

  // Arriving from a case study via "/#work" etc.: scroll to that section.
  useEffect(() => {
    if (!hash) return;
    requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [hash]);

  return (
    <>
      <Hero />
      <Work />
      <About />
      <Timeline />
      <Skills />
      <Contact />
    </>
  );
}
