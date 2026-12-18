import type { SVGProps } from 'react';

type P = SVGProps<SVGSVGElement>;

/** Outline icons matching the menu icons in the design (24px, 1.6 stroke). */
const base = (props: P): P => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
  ...props,
});

export const HomeIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z" /></svg>
);
export const FingerprintIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M6.5 6.5A7.5 7.5 0 0 1 19.5 11v1.5" />
    <path d="M4.5 11a7.5 7.5 0 0 1 .6-3" />
    <path d="M8 19.5a12 12 0 0 0 1-6.5 3 3 0 0 1 6 0c0 2.5-.3 4.8-1 7" />
    <path d="M12 13v1.5c0 2.2-.5 4.3-1.4 6" />
    <path d="M5 15.5c.5-1 .8-2 .8-3a6.2 6.2 0 0 1 12.2-1.5" />
    <path d="M17.6 15.5c-.2 1.5-.6 3-1.1 4.3" />
  </svg>
);
export const BriefcaseIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18M10.5 12v2h3v-2" />
  </svg>
);
export const ToolsIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="m14 7 3-3 3 3-3 3z" />
    <path d="M15.5 8.5 4 20" />
    <path d="M10 4.5a3.5 3.5 0 0 0-4.6 4.6L4 10.5 6.5 13l1.4-1.4A3.5 3.5 0 0 0 12.5 7" />
    <path d="m11 13 7 7" />
  </svg>
);
export const PaletteIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-1 2-2 0-1.5-1.5-1.8-1.5-3s1-2 2.5-2H18a3 3 0 0 0 3-3c0-4.4-4-8-9-8z" />
    <circle cx="7.5" cy="11" r="1.2" />
    <circle cx="10" cy="7" r="1.2" />
    <circle cx="15" cy="7" r="1.2" />
  </svg>
);
export const PhoneIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 4h3.5l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5l1.5-2 4 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
  </svg>
);
export const MailIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);
export const PinIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const SunIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const MoonIcon = (p: P) => (
  <svg {...base(p)}><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
);
export const ChevronLeftIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="m15 5-7 7 7 7" /></svg>
);
export const ChevronRightIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="m9 5 7 7-7 7" /></svg>
);
export const ArrowRightIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const CloseIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="M6 6l12 12M18 6 6 18" /></svg>
);
export const ArrowUpIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="M12 19V5M6 11l6-6 6 6" /></svg>
);
export const DownloadIcon = (p: P) => (
  <svg {...base({ strokeWidth: 2, ...p })}><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></svg>
);
export const CopyIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15V5a1 1 0 0 1 1-1h10" />
  </svg>
);
export const GithubIcon = (p: P) => (
  <svg {...base({ fill: 'currentColor', stroke: 'none', ...p })}>
    <path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A10 10 0 0 0 12 2z" />
  </svg>
);
export const LinkedinIcon = (p: P) => (
  <svg {...base({ fill: 'currentColor', stroke: 'none', ...p })}>
    <path d="M20.4 2H3.6A1.6 1.6 0 0 0 2 3.6v16.8A1.6 1.6 0 0 0 3.6 22h16.8a1.6 1.6 0 0 0 1.6-1.6V3.6A1.6 1.6 0 0 0 20.4 2zM8 19H5V9.5h3zM6.5 8.2a1.7 1.7 0 1 1 0-3.5 1.7 1.7 0 0 1 0 3.5zM19 19h-3v-4.6c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4V19h-3V9.5h2.8v1.3a3.1 3.1 0 0 1 2.8-1.5c3 0 3.6 2 3.6 4.6z" />
  </svg>
);
