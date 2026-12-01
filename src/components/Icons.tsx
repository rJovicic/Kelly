import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const stroke: P = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: false,
};

export const PawIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...p}>
    <ellipse cx="5.3" cy="11.2" rx="2" ry="2.6" />
    <ellipse cx="9.6" cy="6.4" rx="2" ry="2.8" />
    <ellipse cx="14.4" cy="6.4" rx="2" ry="2.8" />
    <ellipse cx="18.7" cy="11.2" rx="2" ry="2.6" />
    <path d="M12 11.4c-3.1 0-6.2 3.4-6.2 6.2 0 2.1 1.7 3 3.3 2.6.9-.2 1.9-.6 2.9-.6s2 .4 2.9.6c1.6.4 3.3-.5 3.3-2.6 0-2.8-3.1-6.2-6.2-6.2z" />
  </svg>
);

export const ScissorsIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <circle cx="6" cy="6.5" r="2.5" />
    <circle cx="6" cy="17.5" r="2.5" />
    <path d="M8 8.2 20 19M8 15.8 20 5" />
  </svg>
);

export const BathIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M3.5 12.5h17v1.8a5 5 0 0 1-5 5h-7a5 5 0 0 1-5-5v-1.8z" />
    <path d="M5.5 12.5V6.8A2.6 2.6 0 0 1 8.1 4.2c1.3 0 2.4 1 2.5 2.3" />
    <path d="M7.5 19.5 6.5 21.5M16.5 19.5l1 2M14 8.2h.01M17 6.2h.01M16.5 9.4h.01" />
  </svg>
);

export const BowIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M12 12 5.2 7.6C3.7 6.7 2 7.8 2 9.5v5c0 1.7 1.7 2.8 3.2 1.9L12 12z" />
    <path d="M12 12l6.8-4.4C20.3 6.7 22 7.8 22 9.5v5c0 1.7-1.7 2.8-3.2 1.9L12 12z" />
    <path d="M11 13.8 9 20M13 13.8l2 6.2" />
  </svg>
);

export const CapIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M2 9.5 12 4.5l10 5-10 5-10-5z" />
    <path d="M6 12v4.2c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8V12M22 9.5V15" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg {...stroke} strokeWidth={1.8} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const PhoneIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M6.6 3.5h2.7l1.4 3.8-1.9 1.3a11 11 0 0 0 6.6 6.6l1.3-1.9 3.8 1.4v2.7c0 1-.8 1.8-1.8 1.8C10.8 19.2 4.8 13.2 4.8 5.3c0-1 .8-1.8 1.8-1.8z" />
  </svg>
);

export const PinIcon = (p: P) => (
  <svg {...stroke} {...p}>
    <path d="M12 21s7-6 7-11.2A7 7 0 0 0 5 9.8C5 15 12 21 12 21z" />
    <circle cx="12" cy="9.8" r="2.4" />
  </svg>
);

export const FacebookIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden focusable="false" {...p}>
    <path d="M13.6 21v-7.6h2.6l.4-3h-3V8.5c0-.9.3-1.5 1.5-1.5h1.6V4.3c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H7.7v3h2.6V21h3.3z" />
  </svg>
);

export const MenuIcon = (p: P) => (
  <svg {...stroke} strokeWidth={1.8} {...p}>
    <path d="M4 8h16M4 16h16" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...stroke} strokeWidth={1.8} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
