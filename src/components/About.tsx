import { about, person, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Section } from './Section';

export function About() {
  const { t } = useLang();
  const { portrait } = person;
  return (
    <Section id="about" title={t(ui.aboutTitle)}>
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
          <p className="border-s-4 border-accent ps-4 font-semibold">{t(about.lookingFor)}</p>
          <p className="text-muted">
            {t(person.location)} · {t(person.openTo)}
          </p>
        </div>
      </div>
    </Section>
  );
}
