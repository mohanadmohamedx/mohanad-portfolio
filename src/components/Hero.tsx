import { links, person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Icon } from './Icons';

/** Hero: no loader or intro animation, the work is one scroll away. */
export function Hero() {
  const { t } = useLang();
  const btn =
    'inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-base font-semibold transition hover:-translate-y-0.5';

  return (
    <section className="relative overflow-hidden">
      {/* Soft organic blob (a nod to the reference site). Decorative only. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -end-24 -top-16 w-[28rem] text-accent opacity-15 rtl:-scale-x-100 sm:w-[36rem]"
      >
        <path fill="currentColor" d="M300 60c50 40 70 110 40 170s-100 110-170 90S50 230 70 160 230 10 300 60z" />
      </svg>

      <div className="relative mx-auto max-w-6xl px-5 pb-16 pt-14 sm:pb-24 sm:pt-20">
        <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 text-sm font-medium">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {t(person.availability)}
        </p>

        <h1 className="mt-6 max-w-4xl text-4xl font-extrabold leading-[1.08] sm:text-6xl lg:text-7xl">
          {t(person.headline)}
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{t(person.intro)}</p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#work" className={`${btn} bg-accent text-on-accent`}>
            {t(ui.viewWork)}
            <Icon name="arrow" flipRtl />
          </a>
          {links.cv && (
            <a href={links.cv} download className={`${btn} border border-line hover:border-accent`}>
              <Icon name="cv" />
              {t(ui.downloadCv)}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
