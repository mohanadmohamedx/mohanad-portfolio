import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { useTheme } from '../hooks/useTheme';
import { Icon } from './Icons';

const sections = ['work', 'about', 'experience', 'skills', 'contact'] as const;

/** Sticky header: monogram, section links, language + theme toggles, mobile menu. */
export function Header() {
  const { t, lang, toggle: toggleLang } = useLang();
  const { theme, toggle: toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const home = pathname === '/';

  const navLink = (id: string) => (
    <a
      key={id}
      href={home ? `#${id}` : `/#${id}`}
      onClick={() => setOpen(false)}
      className="rounded px-3 py-2 text-sm font-medium text-muted transition hover:text-fg"
    >
      {t(ui.nav[id as keyof typeof ui.nav])}
    </a>
  );

  const iconBtn =
    'grid size-11 place-items-center rounded-full border border-line transition hover:border-accent hover:text-accent';

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-3 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
      >
        {t(ui.skip)}
      </a>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Link to="/" className="flex items-center gap-2 font-display text-lg font-bold" aria-label={t(person.name)}>
          <span className="grid size-9 place-items-center rounded-lg bg-fg text-sm text-bg">{person.initials}</span>
          <span className="hidden sm:inline">{t(person.name)}</span>
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          {sections.map(navLink)}
        </nav>

        <div className="flex items-center gap-2">
          <button onClick={toggleLang} className={`${iconBtn} w-auto px-4 text-sm font-medium`} lang={lang === 'en' ? 'ar' : 'en'}>
            {t(ui.langSwitch)}
          </button>
          <button onClick={toggleTheme} className={iconBtn} aria-label={t(ui.theme)} aria-pressed={theme === 'dark'}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            className={`${iconBtn} md:hidden`}
            aria-label={t(ui.menu)}
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col border-t border-line bg-bg px-3 py-2 md:hidden">
          {sections.map(navLink)}
        </nav>
      )}
    </header>
  );
}
