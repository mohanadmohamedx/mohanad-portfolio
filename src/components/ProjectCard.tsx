import { Link } from 'react-router-dom';
import type { Project } from '../data/content';
import { ui } from '../data/content';
import { useLang } from '../i18n/LangContext';

/** Large clickable card: cover, category tag, title, one-line result. */
export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { t } = useLang();
  return (
    <Link
      to={`/work/${project.slug}`}
      className={`group block ${project.size === 'wide' ? 'md:col-span-2' : ''}`}
      style={{ transitionDelay: `${index * 60}ms` }}
    >
      <article className="h-full overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 group-hover:-translate-y-1.5 group-hover:border-accent">
        <div className={`overflow-hidden ${project.size === 'wide' ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
          <img
            src={project.cover.src}
            alt={t(project.cover.alt)}
            width={project.cover.width}
            height={project.cover.height}
            loading={index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        </div>
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide">
            <span className="rounded-full bg-fg px-3 py-1 text-bg">{t(ui.filters[project.category])}</span>
            {project.inProgress && (
              <span className="rounded-full border border-accent px-3 py-1 text-accent">{t(ui.inProgress)}</span>
            )}
          </div>
          <h3 className="mt-3 text-xl font-bold sm:text-2xl">{t(project.title)}</h3>
          <p className="mt-2 text-muted">{t(project.tagline)}</p>
        </div>
      </article>
    </Link>
  );
}
