import { languages, skills, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Section } from './Section';

/** Grouped tool tiles (a 2-letter tile stands in for each logo). Never percentage bars. */
export function Skills() {
  const { t } = useLang();
  const groups = [
    { title: ui.design, items: skills.design },
    { title: ui.development, items: skills.development },
  ];
  return (
    <Section id="skills" index="04" title={t(ui.skillsTitle)}>
      <div className="grid gap-10 md:grid-cols-2">
        {groups.map((g) => (
          <div key={g.title.en}>
            <h3 className="mb-4 text-xl font-bold">{t(g.title)}</h3>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(9.5rem,1fr))] gap-3">
              {g.items.map((s) => (
                <li key={s.name} className="flex items-center gap-3 rounded-xl border border-line bg-surface p-3">
                  <span
                    aria-hidden="true"
                    className="grid size-10 shrink-0 place-items-center rounded-lg bg-fg font-display text-sm font-bold text-bg"
                  >
                    {s.short}
                  </span>
                  <span className="font-medium">{s.name}</span>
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
