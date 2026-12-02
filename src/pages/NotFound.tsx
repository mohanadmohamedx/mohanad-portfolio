import { Link } from 'react-router-dom';
import { person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { useSeo } from '../hooks/useSeo';

export default function NotFound() {
  const { t } = useLang();
  useSeo({ title: `${t(ui.notFound.title)} — ${t(person.name)}`, description: '' }, person.siteUrl);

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
