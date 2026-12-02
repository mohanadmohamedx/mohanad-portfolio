import { person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-lg font-bold">{t(person.name)}</p>
          <p className="mt-1 text-sm text-muted">
            {t(ui.footerBuilt)} · © {new Date().getFullYear()}
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
