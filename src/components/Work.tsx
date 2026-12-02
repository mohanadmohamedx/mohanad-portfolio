import { useMemo, useState } from 'react';
import { projects, ui, type Category, type Project } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

type Filter = 'All' | Category;

/**
 * Decide which cards span both columns so the 2-column grid never leaves an
 * empty half row (e.g. after filtering). Cards keep their order; a regular card
 * that would sit alone (the next card is wide, or it is the last) becomes wide.
 */
export function arrange(list: Project[]) {
  const cells = list.map((project) => ({ project, wide: project.size === 'wide' }));
  let waiting: (typeof cells)[number] | null = null; // a regular card without a partner yet
  for (const cell of cells) {
    if (cell.wide) {
      if (waiting) waiting.wide = true;
      waiting = null;
    } else {
      waiting = waiting ? null : cell;
    }
  }
  if (waiting) waiting.wide = true;
  return cells;
}

/** Selected work: filter buttons + bento grid. Only categories that exist get a button. */
export function Work() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>('All');

  const sorted = useMemo(() => [...projects].sort((a, b) => a.order - b.order), []);
  const tabs: Filter[] = ['All', ...Array.from(new Set(sorted.map((p) => p.category)))];
  const shown = filter === 'All' ? sorted : sorted.filter((p) => p.category === filter);

  return (
    <Section id="work" index="01" title={t(ui.workTitle)} pad="pt-4 pb-14 sm:pt-6 sm:pb-20">
      <div role="group" aria-label={t(ui.filterLabel)} className="mb-8 flex flex-wrap gap-2">
        {tabs.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition ${
              filter === f ? 'border-fg bg-fg text-bg' : 'border-line hover:border-accent'
            }`}
          >
            {t(f === 'All' ? ui.filters.all : ui.filters[f])}
          </button>
        ))}
      </div>
      {/* Announces the result count to screen readers when the filter changes */}
      <p className="sr-only" aria-live="polite">
        {t(ui.shown).replace('{n}', String(shown.length))}
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {arrange(shown).map(({ project, wide }, i) => (
          <ProjectCard key={project.slug} project={project} wide={wide} eager={i === 0} />
        ))}
      </div>
    </Section>
  );
}
