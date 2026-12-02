import { useEffect, useRef, useState } from 'react';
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
  const menuButton = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();
  const home = pathname === '/';

  // Close the mobile menu after navigating, and on Escape (focus returns to the button).
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const linkClass = 'inline-flex min-h-11 items-center rounded px-3 text-sm font-medium text-muted transition hover:text-fg';

  // On the home page a plain anchor scrolls (even when the hash is already set);
  // elsewhere a router Link goes home without reloading the app.
  const navLink = (id: (typeof sections)[number]) => {
    const label = t(ui.nav[id]);
    return home ? (
      <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className={linkClass}>
        {label}
      </a>
    ) : (
      <Link key={id} to={`/#${id}`} className={linkClass}>
        {label}
      </Link>
    );
  };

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
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link
          to="/"
          className="flex min-h-11 items-center gap-2 font-display text-lg font-bold"
          aria-label={`${t(person.name)} — ${t(ui.home)}`}
        >
          <span className="grid size-9 place-items-center rounded-lg bg-fg text-sm text-bg">{person.initials}</span>
          <span className="hidden sm:inline">{t(person.name)}</span>
        </Link>

        <nav aria-label={t(ui.mainNav)} className="hidden md:flex">
          {sections.map(navLink)}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="min-h-11 rounded-full border border-line px-4 text-sm font-medium transition hover:border-accent hover:text-accent"
            lang={lang === 'en' ? 'ar' : 'en'}
          >
            {t(ui.langSwitch)}
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className={iconBtn}
            aria-label={t(ui.theme)}
            aria-pressed={theme === 'dark'}
          >
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button
            ref={menuButton}
            type="button"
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
        <nav id="mobile-nav" aria-label={t(ui.mainNav)} className="flex flex-col border-t border-line bg-bg px-2 py-2 md:hidden">
          {sections.map(navLink)}
        </nav>
      )}
    </header>
  );
}
