import { languages, skills, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Section } from './Section';

/** Grouped chips, never percentage bars. */
export function Skills() {
  const { t } = useLang();
  const groups = [
    { title: ui.design, items: skills.design },
    { title: ui.development, items: skills.development },
  ];
  return (
    <Section id="skills" title={t(ui.skillsTitle)}>
      <div className="grid gap-10 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title.en}>
            <h3 className="mb-4 text-xl font-bold">{t(g.title)}</h3>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <li key={s} className="rounded-full border border-line bg-surface px-4 py-2 font-medium">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <h3 className="mb-3 mt-12 text-xl font-bold">{t(ui.languagesTitle)}</h3>
      <ul className="flex flex-wrap gap-x-8 gap-y-2 text-lg">
        {languages.map((l) => (
          <li key={l.name.en}>
            <span className="font-semibold">{t(l.name)}</span> <span className="text-muted">— {t(l.level)}</span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
