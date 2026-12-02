import { links, person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Icon } from './Icons';

/** Hero: name, positioning line, intro and two actions. No loader or intro animation. */
export function Hero() {
  const { t } = useLang();
  const btn =
    'inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-base font-semibold transition hover:-translate-y-0.5';

  // The brief asks for two actions. Until a CV file is set, the second one goes to Contact.
  const secondary = links.cv
    ? { href: links.cv, label: ui.downloadCv, icon: 'cv', download: true }
    : { href: '#contact', label: ui.contactMe, icon: 'email', download: false };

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

      <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-10 sm:pb-14 sm:pt-14">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium">
          <p className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5">
            <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
            {t(person.availability)}
          </p>
          <p className="text-muted">{t(person.location)}</p>
        </div>

        <h1 className="mt-6 max-w-5xl">
          <span className="block text-xl font-bold sm:text-2xl">{t(person.name)}</span>
          <span className="mt-3 block text-4xl font-extrabold leading-[1.08] sm:text-5xl lg:text-[3.5rem] ar:leading-[1.4]">
            {t(person.headline)}
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted sm:text-xl">{t(person.intro)}</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#work" className={`${btn} bg-accent text-on-accent`}>
            {t(ui.viewWork)}
            <Icon name="arrow" flipRtl />
          </a>
          <a
            href={secondary.href}
            download={secondary.download || undefined}
            className={`${btn} border border-line hover:border-accent`}
          >
            <Icon name={secondary.icon} />
            {t(secondary.label)}
          </a>
        </div>
      </div>
    </section>
  );
}
