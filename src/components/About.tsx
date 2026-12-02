import { about, person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Section } from './Section';

export function About() {
  const { t } = useLang();
  const { portrait } = person;
  return (
    <Section id="about" index="02" title={t(ui.aboutTitle)}>
      <div className="grid items-start gap-10 md:grid-cols-5">
        <img
          src={portrait.src}
          alt={t(portrait.alt)}
          width={portrait.width}
          height={portrait.height}
          loading="lazy"
          decoding="async"
          className="w-full max-w-sm rounded-2xl border border-line object-cover md:col-span-2"
        />
        <div className="space-y-5 text-lg md:col-span-3">
          {about.story.map((p, i) => (
            <p key={i}>{t(p)}</p>
          ))}
          <div className="border-t border-line pt-5">
            <p className="text-sm font-semibold uppercase tracking-wide text-accent ar:tracking-normal">
              {t(ui.lookingFor)}
            </p>
            <p className="mt-2 text-xl font-semibold">{t(about.lookingFor)}</p>
            <p className="mt-2 text-muted">{t(person.openTo)}</p>
          </div>
        </div>
      </div>
    </Section>
  );
}
