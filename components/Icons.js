// Lightweight inline icon set — stroke-based, inherits currentColor.
const s = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const Bag = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...s} {...p}>
    <path d="M6 8h12l-1 12H7L6 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const Menu = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s} {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const Close = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Plus = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...s} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const Minus = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...s} {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const ArrowRight = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...s} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ArrowUpRight = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...s} {...p}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);

export const Star = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" stroke="none" {...p}>
    <path d="M12 2.5l2.7 5.9 6.3.7-4.7 4.3 1.3 6.3L12 16.9 6.1 19.7l1.3-6.3-4.7-4.3 6.3-.7L12 2.5Z" />
  </svg>
);

export const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="none" {...p}>
    <path d="M12.04 2c-5.5 0-9.96 4.46-9.96 9.96 0 1.76.46 3.48 1.34 5L2 22l5.18-1.36a9.9 9.9 0 0 0 4.86 1.24h.01c5.5 0 9.96-4.46 9.96-9.96A9.93 9.93 0 0 0 12.04 2Zm5.84 14.13c-.25.7-1.44 1.33-1.99 1.39-.53.06-1.03.27-3.45-.72-2.9-1.18-4.74-4.16-4.88-4.35-.14-.19-1.17-1.56-1.17-2.97 0-1.41.74-2.1 1-2.39.25-.28.55-.35.73-.35.18 0 .37 0 .53.01.17.01.4-.06.62.48.25.59.85 2.04.93 2.19.07.14.12.31.02.5-.09.19-.14.31-.28.48-.14.16-.29.37-.42.49-.14.14-.28.29-.12.56.16.28.71 1.17 1.53 1.9 1.05.93 1.94 1.22 2.21 1.36.28.14.44.12.6-.07.18-.21.69-.8.87-1.08.18-.28.37-.23.62-.14.25.09 1.6.76 1.87.9.28.14.46.21.53.32.07.12.07.66-.18 1.36Z" />
  </svg>
);

export const Truck = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s} {...p}>
    <path d="M3 7h11v8H3zM14 10h4l3 3v2h-7z" />
    <circle cx="7" cy="17.5" r="1.6" />
    <circle cx="17.5" cy="17.5" r="1.6" />
  </svg>
);

export const ShieldCheck = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s} {...p}>
    <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3Z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const Sparkle = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s} {...p}>
    <path d="M12 3v4M12 17v4M5 12H3M21 12h-2M6.3 6.3 7.7 7.7M16.3 16.3l1.4 1.4M17.7 6.3l-1.4 1.4M7.7 16.3l-1.4 1.4" />
    <circle cx="12" cy="12" r="2.4" />
  </svg>
);

export const Cash = (p) => (
  <svg viewBox="0 0 24 24" width="22" height="22" {...s} {...p}>
    <rect x="2.5" y="6" width="19" height="12" rx="2" />
    <circle cx="12" cy="12" r="2.6" />
    <path d="M6 9.5v.01M18 14.5v.01" />
  </svg>
);

export const Check = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" {...s} {...p}>
    <path d="M4 12.5l5 5L20 6.5" />
  </svg>
);

export const Instagram = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...s} {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
    <circle cx="12" cy="12" r="3.6" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const TikTok = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="none" {...p}>
    <path d="M16.5 3c.3 2.1 1.6 3.6 3.7 3.9v2.6c-1.4.1-2.7-.3-3.9-1v5.9c0 3.4-2.6 5.8-5.8 5.5-2.9-.3-4.9-2.8-4.6-5.7.3-2.6 2.6-4.5 5.2-4.3v2.7c-.4-.1-.8-.1-1.2 0-1.1.2-1.9 1.2-1.7 2.3.2 1.1 1.2 1.8 2.3 1.7 1.1-.1 1.9-1.1 1.9-2.2V3h2.9Z" />
  </svg>
);

export const ChevronDown = (p) => (
  <svg viewBox="0 0 24 24" width="16" height="16" {...s} {...p}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const Heart = (p) => (
  <svg viewBox="0 0 24 24" width="20" height="20" {...s} {...p}>
    <path d="M12 20s-7-4.4-9.2-8.3C1.3 9 2.5 5.8 5.6 5.2c1.9-.4 3.6.6 4.4 2 .8-1.4 2.5-2.4 4.4-2 3.1.6 4.3 3.8 2.8 6.5C19 15.6 12 20 12 20Z" />
  </svg>
);
