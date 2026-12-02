import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  id: string;
  /** Editorial section number shown before the heading, e.g. "01". */
  index: string;
  title: string;
  children: ReactNode;
  /** Vertical padding; the work section overrides it to sit closer to the hero. */
  pad?: string;
}

/** Consistent section shell: anchor id, numbered heading on a hairline rule, reveal-on-scroll. */
export function Section({ id, index, title, children, pad = 'py-14 sm:py-20' }: Props) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className={`mx-auto max-w-6xl px-5 ${pad}`}>
      <Reveal>
        <div className="mb-10 flex items-baseline gap-4 border-t border-line pt-5">
          <span aria-hidden="true" className="font-display text-sm font-semibold tabular-nums text-accent">
            {index}
          </span>
          <h2 id={`${id}-h`} className="text-3xl font-bold sm:text-5xl ar:leading-[1.3]">
            {title}
          </h2>
        </div>
        {children}
      </Reveal>
    </section>
  );
}
