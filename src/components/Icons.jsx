const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export const ArrowLeft = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke}>
    <path d="M19 12H5" />
    <path d="M11 6l-6 6 6 6" />
  </svg>
);

export const ChevronLeft = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <path d="M15 6l-6 6 6 6" />
  </svg>
);

export const ChevronRight = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const Play = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

export const Download = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" {...stroke} strokeWidth={2}>
    <path d="M12 4v12" />
    <path d="M6 10l6 6 6-6" />
    <path d="M5 20h14" />
  </svg>
);

export const Instagram = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" />
  </svg>
);

export const LinkedIn = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" {...stroke}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <path d="M8 10.5v6" />
    <path d="M8 7.5v.01" />
    <path d="M12 16.5v-6" />
    <path d="M12 13a2.5 2.5 0 0 1 5 0v3.5" />
  </svg>
);
