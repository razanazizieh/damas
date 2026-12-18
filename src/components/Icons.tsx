import React from 'react';

interface IconProps {
  className?: string;
}

export const StoneMillIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <ellipse cx="16" cy="11" rx="9" ry="3.5" />
    <path d="M7 11v5.5c0 1.93 4.03 3.5 9 3.5s9-1.57 9-3.5V11" />
    <path d="M5.5 19.5c0 2.5 4.7 4.5 10.5 4.5s10.5-2 10.5-4.5" />
    <path d="M25 13h3.5v-2.5" />
    <circle cx="16" cy="11" r="1.25" />
  </svg>
);

export const BambooWhiskIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M13 5h6v4.5a1 1 0 0 1-1 1h-4a1 1 0 0 1-1-1V5Z" />
    <path d="M13 10.5C9.5 14 8.5 19.5 10 24.5c1.5 2 3.8 2.5 6 2.5s4.5-.5 6-2.5c1.5-5 .5-10.5-3-14" />
    <path d="M16 10.5V27" />
    <path d="M14.2 11.2c-1.8 4.2-2.2 9.2-1.2 14.5" />
    <path d="M17.8 11.2c1.8 4.2 2.2 9.2 1.2 14.5" />
  </svg>
);

export const EspressoCurveIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M6 12h14v5a7 7 0 0 1-14 0v-5Z" />
    <path d="M20 13.5h2.5a2.5 2.5 0 0 1 0 5H20" />
    <path d="M4.5 26h17" />
    <path d="M10 8.5c0-1.5 1.5-2 1.5-3.5" />
    <path d="M15.5 8.5c0-1.5 1.5-2 1.5-3.5" />
  </svg>
);

export const BotanicalDropIcon: React.FC<IconProps> = ({ className = 'w-7 h-7' }) => (
  <svg
    viewBox="0 0 32 32"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.25"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M16 4.5C16 4.5 8.5 13 8.5 19a7.5 7.5 0 0 0 15 0c0-6-7.5-14.5-7.5-14.5Z" />
    <path d="M16 14v9" />
    <path d="M16 18.5l3.2-2.4" />
    <path d="M16 20.5l-3.2-2.2" />
  </svg>
);
