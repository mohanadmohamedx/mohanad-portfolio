import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

/** Consistent section shell: id for anchor links, heading, reveal-on-scroll. */
export function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="mx-auto max-w-6xl px-5 py-16 sm:py-24">
      <Reveal>
        <h2 id={`${id}-h`} className="mb-10 text-3xl font-bold sm:text-5xl">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}
