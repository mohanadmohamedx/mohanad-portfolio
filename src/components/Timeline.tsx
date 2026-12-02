import { timeline, ui } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Section } from './Section';

/** Clean vertical timeline. The rail uses logical `border-s`, so it mirrors in Arabic. */
export function Timeline() {
  const { t } = useLang();
  return (
    <Section id="experience" title={t(ui.experienceTitle)}>
      <ol className="ms-3 border-s-2 border-line">
        {timeline.map((item, i) => (
          <li key={i} className="relative pb-10 ps-8 last:pb-0">
            <span
              aria-hidden="true"
              className="absolute -start-[9px] top-2 size-4 rounded-full border-4 border-bg bg-accent"
            />
            <p className="text-sm font-semibold text-accent">{t(item.period)}</p>
            <h3 className="mt-1 text-xl font-bold sm:text-2xl">{t(item.title)}</h3>
            <p className="text-muted">
              {t(item.org)}
              {item.place && ` · ${t(item.place)}`}
            </p>
            {item.points && (
              <ul className="mt-3 list-disc space-y-1 ps-5">
                {item.points.map((pt, j) => (
                  <li key={j}>{t(pt)}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
