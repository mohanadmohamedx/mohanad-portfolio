import type { ReactElement } from 'react';

const p = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

/** Simple 24px stroke icons. Keys match the keys of `links` in content.ts, plus UI icons. */
export const icons: Record<string, ReactElement> = {
  email: (
    <g {...p}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </g>
  ),
  linkedin: (
    <g {...p}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </g>
  ),
  behance: (
    <g {...p}>
      <path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h6a2.5 2.5 0 0 1 0 5H3zM14 8h6M14.5 14h5.5a2.7 2.7 0 1 0-2.7 3 2.5 2.5 0 0 0 2.4-1.5" />
    </g>
  ),
  dribbble: (
    <g {...p}>
      <circle cx="12" cy="12" r="9" />
      <path d="M5 8c5 1 10 1 14-1M9 3c3 4 5 9 5 18M3.5 13c6-1 11 0 16.5 4" />
    </g>
  ),
  github: (
    <g {...p}>
      <path d="M9 19c-4 1.5-4-2-6-2.5M15 21v-3.5a3 3 0 0 0-.8-2.3c2.800-.3 5.800-1.400 5.800-6.200a4.800 4.800 0 0 0-1.300-3.300 4.500 4.500 0 0 0-.1-3.300s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.100 5.400 2.400 5.400 2.400a4.500 4.500 0 0 0-.1 3.300A4.800 4.800 0 0 0 4 9c0 4.800 3 5.900 5.800 6.200A3 3 0 0 0 9 17.500V21" />
    </g>
  ),
  instagram: (
    <g {...p}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5v.01" />
    </g>
  ),
  whatsapp: (
    <g {...p}>
      <path d="M3 21l1.700-5A9 9 0 1 1 8 19.300zM9 9c0 3 3 6 6 6l1.500-1.500-2-1-1 .8c-1-.4-2-1.400-2.400-2.400l.8-1-1-2z" />
    </g>
  ),
  cv: (
    <g {...p}>
      <path d="M12 4v11m0 0 4-4m-4 4-4-4M5 20h14" />
    </g>
  ),
  sun: (
    <g {...p}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400" />
    </g>
  ),
  moon: (
    <g {...p}>
      <path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z" />
    </g>
  ),
  arrow: (
    <g {...p}>
      <path d="M5 12h14m-6-6 6 6-6 6" />
    </g>
  ),
  external: (
    <g {...p}>
      <path d="M7 17 17 7M8 7h9v9" />
    </g>
  ),
  menu: (
    <g {...p}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </g>
  ),
  close: (
    <g {...p}>
      <path d="M6 6l12 12M18 6 6 18" />
    </g>
  ),
  copy: (
    <g {...p}>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </g>
  ),
};

/** `flipRtl` mirrors directional icons (arrows) in Arabic. */
export function Icon({ name, size = 20, flipRtl = false }: { name: string; size?: number; flipRtl?: boolean }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={flipRtl ? 'rtl:-scale-x-100' : undefined}
    >
      {icons[name]}
    </svg>
  );
}
