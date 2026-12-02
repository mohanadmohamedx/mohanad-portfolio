import { Link } from 'react-router-dom';
import { ui, type Project } from '../data/content';
import { useLang } from '../i18n/LangContext';

interface Props {
  project: Project;
  /** Spans both columns of the grid (decided by Work's layout, not only by the data). */
  wide: boolean;
  /** Load the cover immediately (first card only). */
  eager: boolean;
}

/**
 * Large card: cover, category tag, title, one-line result.
 * The link sits on the title (a short, clear link name for screen readers) and
 * stretches over the whole card with ::after, so the entire card stays clickable.
 */
export function ProjectCard({ project, wide, eager }: Props) {
  const { t } = useLang();
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl border border-line bg-surface transition duration-300 hover:-translate-y-1.5 hover:border-accent has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-accent ${
        wide ? 'md:col-span-2' : ''
      }`}
    >
      <div className={`overflow-hidden ${wide ? 'aspect-[2/1]' : 'aspect-[4/3]'}`}>
        <img
          src={project.cover.src}
          alt={t(project.cover.alt)}
          width={project.cover.width}
          height={project.cover.height}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover transition duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wide ar:tracking-normal">
          <span className="rounded-full bg-fg px-3 py-1 text-bg">{t(ui.filters[project.category])}</span>
          {project.inProgress && (
            <span className="rounded-full border border-accent px-3 py-1 text-accent">{t(ui.inProgress)}</span>
          )}
        </div>
        <h3 className="mt-3 text-xl font-bold sm:text-2xl">
          <Link to={`/work/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none">
            {t(project.title)}
          </Link>
        </h3>
        <p className="mt-2 text-muted">{t(project.tagline)}</p>
      </div>
    </article>
  );
}
