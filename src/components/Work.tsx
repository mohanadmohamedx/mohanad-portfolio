import { useMemo, useState } from 'react';
import { projects, ui, type Category } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { ProjectCard } from './ProjectCard';
import { Section } from './Section';

type Filter = 'All' | Category;

/** Selected work: filter tabs + bento grid. Only categories that exist get a tab. */
export function Work() {
  const { t } = useLang();
  const [filter, setFilter] = useState<Filter>('All');

  const sorted = useMemo(() => [...projects].sort((a, b) => a.order - b.order), []);
  const tabs: Filter[] = ['All', ...Array.from(new Set(sorted.map((p) => p.category)))];
  const shown = filter === 'All' ? sorted : sorted.filter((p) => p.category === filter);

  return (
    <Section id="work" title={t(ui.workTitle)}>
      <div role="group" aria-label="Filter" className="mb-8 flex flex-wrap gap-2">
        {tabs.map((f) => (
          <button
            key={f}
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
      <div className="grid gap-6 md:grid-cols-2">
        {shown.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}
