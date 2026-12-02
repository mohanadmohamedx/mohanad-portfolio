import { Link, Navigate, useParams } from 'react-router-dom';
import { person, projects, ui, type ImageRef, type L } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { useSeo } from '../hooks/useSeo';
import { Icon } from '../components/Icons';
import { Reveal } from '../components/Reveal';

/**
 * One template for every project, scannable in under 3 minutes:
 * summary box → problem → process (+ sketches) → final work → result → what I learned.
 */
export default function CaseStudy() {
  const { slug } = useParams();
  const { t, lang } = useLang();

  const sorted = [...projects].sort((a, b) => a.order - b.order);
  const index = sorted.findIndex((p) => p.slug === slug);
  const project = sorted[index];

  useSeo(
    {
      title: project ? `${t(project.title)} — ${t(person.name)}` : t(person.name),
      description: project ? t(project.tagline) : '',
      image: project?.cover.src,
      path: `/work/${slug}`,
    },
    person.siteUrl,
  );

  if (!project) return <Navigate to="/404" replace />;
  const next = sorted.length > 1 ? sorted[(index + 1) % sorted.length] : null;
  const cs = ui.cs;

  // "React, TypeScript, Vite" in English; Arabic gets the Arabic comma.
  const tools = new Intl.ListFormat(lang, { type: 'unit', style: 'short' }).format(project.summary.tools);
  const summary: [L, string][] = [
    [cs.role, t(project.summary.role)],
    [cs.tools, tools],
    [cs.timeline, t(project.summary.timeline)],
    [cs.outcome, t(project.summary.outcome)],
  ];

  const heading = (text: L) => <h2 className="mb-4 text-2xl font-bold sm:text-4xl ar:leading-[1.4]">{t(text)}</h2>;
  const btn = 'inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-semibold transition hover:-translate-y-0.5';
  const bigImage = (img: ImageRef) => (
    <img
      key={img.src}
      src={img.src}
      alt={t(img.alt)}
      width={img.width}
      height={img.height}
      loading="lazy"
      decoding="async"
      className="w-full rounded-2xl border border-line"
    />
  );

  return (
    <article className="mx-auto max-w-5xl px-5 py-10 sm:py-16">
      <Link to="/#work" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-muted hover:text-accent">
        <span className="rotate-180 rtl:rotate-0">
          <Icon name="arrow" size={16} />
        </span>
        {t(cs.back)}
      </Link>

      <header className="mt-4">
        <p className="font-semibold text-accent">{t(ui.filters[project.category])}</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight sm:text-6xl ar:leading-[1.4]">{t(project.title)}</h1>
        <p className="mt-4 max-w-2xl text-xl text-muted">{t(project.tagline)}</p>
        {(project.liveUrl || project.codeUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`${btn} bg-accent text-on-accent`}>
                {t(cs.live)} <Icon name="external" size={18} />
              </a>
            )}
            {project.codeUrl && (
              <a href={project.codeUrl} target="_blank" rel="noopener noreferrer" className={`${btn} border border-line hover:border-accent`}>
                <Icon name="github" size={18} /> {t(cs.code)}
              </a>
            )}
          </div>
        )}
      </header>

      {/* Summary box: the first thing a recruiter reads */}
      <dl className="mt-8 grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4">
        {summary.map(([label, value]) => (
          <div key={label.en}>
            <dt className="text-xs font-semibold uppercase tracking-wide text-muted ar:tracking-normal">{t(label)}</dt>
            <dd className="mt-1 font-medium">{value}</dd>
          </div>
        ))}
      </dl>

      <img
        src={project.cover.src}
        alt={t(project.cover.alt)}
        width={project.cover.width}
        height={project.cover.height}
        fetchPriority="high"
        className="mt-8 w-full rounded-2xl border border-line"
      />

      <div className="mx-auto mt-16 max-w-3xl space-y-14 text-lg">
        <Reveal>
          {heading(cs.problem)}
          <p>{t(project.problem)}</p>
        </Reveal>
        <Reveal>
          {heading(cs.process)}
          <ol className="space-y-4">
            {project.process.map((step, i) => (
              <li key={i} className="flex gap-4">
                <span className="mt-1 grid size-8 shrink-0 place-items-center rounded-full bg-fg font-display text-sm font-bold text-bg">
                  {i + 1}
                </span>
                <p>{t(step)}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>

      {project.processImages && project.processImages.length > 0 && (
        <div className="mt-10 space-y-6">{project.processImages.map(bigImage)}</div>
      )}

      {/* Final work: large images */}
      <section aria-labelledby="final-h" className="mt-16">
        <h2 id="final-h" className="mx-auto mb-6 max-w-3xl text-2xl font-bold sm:text-4xl ar:leading-[1.4]">
          {t(cs.final)}
        </h2>
        <div className="space-y-6">{project.gallery.map(bigImage)}</div>
      </section>

      <div className="mx-auto mt-16 max-w-3xl space-y-14 text-lg">
        <Reveal>
          {heading(cs.result)}
          <p>{t(project.result)}</p>
        </Reveal>
        <Reveal>
          {heading(cs.learned)}
          <p>{t(project.learned)}</p>
        </Reveal>
      </div>

      {next && (
        <Link
          to={`/work/${next.slug}`}
          className="group mt-20 flex items-center justify-between gap-4 rounded-2xl border border-line p-6 transition hover:border-accent sm:p-10"
        >
          <span>
            <span className="block text-sm font-semibold text-muted">{t(cs.next)}</span>
            <span className="mt-1 block font-display text-2xl font-bold sm:text-4xl">{t(next.title)}</span>
          </span>
          <span className="text-accent transition group-hover:translate-x-1 rtl:group-hover:-translate-x-1">
            <Icon name="arrow" size={36} flipRtl />
          </span>
        </Link>
      )}
    </article>
  );
}
