import { Link } from 'react-router-dom';
import { ui } from '../data/content';
import { useLang } from '../i18n/LangContext';

export default function NotFound() {
  const { t } = useLang();
  return (
    <div className="mx-auto max-w-3xl px-5 py-32 text-center">
      <p className="font-display text-8xl font-extrabold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold">{t(ui.notFound.title)}</h1>
      <Link to="/" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-fg px-7 font-semibold text-bg">
        {t(ui.notFound.back)}
      </Link>
    </div>
  );
}
