import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { L, Lang } from '../data/content';

interface Ctx {
  lang: Lang;
  toggle: () => void;
  /** Pick the text for the current language. */
  t: (text: L) => string;
}
const LangContext = createContext<Ctx | null>(null);

function initialLang(): Lang {
  try {
    return localStorage.getItem('lang') === 'ar' ? 'ar' : 'en'; // English is the default
  } catch {
    return 'en';
  }
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);

  // Keep <html lang dir> in sync: this is what mirrors the whole layout for Arabic.
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* private mode: ignore */
    }
  }, [lang]);

  const toggle = useCallback(() => setLang((l) => (l === 'en' ? 'ar' : 'en')), []);
  const value = useMemo<Ctx>(() => ({ lang, toggle, t: (x) => x[lang] }), [lang, toggle]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const c = useContext(LangContext);
  if (!c) throw new Error('useLang must be used inside <LangProvider>');
  return c;
}
