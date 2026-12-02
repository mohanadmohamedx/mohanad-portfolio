import { links, person } from '../data/content';
import { useLang } from '../i18n/LangContext';
import { Icon } from './Icons';

const labels: Record<string, string> = {
  email: 'Email',
  linkedin: 'LinkedIn',
  behance: 'Behance',
  dribbble: 'Dribbble',
  github: 'GitHub',
  instagram: 'Instagram',
  whatsapp: 'WhatsApp',
};

/** Turn a stored value into a real URL. */
export function linkHref(key: string, value: string) {
  if (key === 'email') return `mailto:${value}`;
  if (key === 'whatsapp') return `https://wa.me/${value.replace(/\D/g, '')}`;
  return value;
}

/** Icon row. Empty links are skipped, so unset accounts never show. */
export function SocialLinks({ className = '' }: { className?: string }) {
  const { t } = useLang();
  const keys = Object.keys(labels).filter((k) => links[k as keyof typeof links]);
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {keys.map((k) => (
        <li key={k}>
          <a
            href={linkHref(k, links[k as keyof typeof links])}
            target={k === 'email' ? undefined : '_blank'}
            rel="noopener noreferrer"
            aria-label={`${labels[k]} — ${t(person.name)}`}
            className="grid size-11 place-items-center rounded-full border border-line text-fg transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            <Icon name={k} />
          </a>
        </li>
      ))}
    </ul>
  );
}
