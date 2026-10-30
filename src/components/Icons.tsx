type P = { className?: string };

export const LinkedInIcon = ({ className = 'w-5 h-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M3 3h18v18H3V3Zm4.2 7.2H5V19h2.2v-8.8ZM6.1 5.6a1.3 1.3 0 1 0 0 2.6 1.3 1.3 0 0 0 0-2.6ZM19 13.6c0-2.4-1.3-3.6-3.1-3.6-1.4 0-2.1.8-2.4 1.3v-1.1h-2.2V19h2.2v-4.6c0-1.2.4-2.1 1.6-2.1 1.2 0 1.6.9 1.6 2.2V19H19v-5.4Z" />
  </svg>
);

export const GlobeIcon = ({ className = 'w-5 h-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3Z" />
  </svg>
);

export const MailIcon = ({ className = 'w-5 h-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 7 8 6 8-6" />
  </svg>
);

export const VerifiedIcon = ({ className = 'w-5 h-5' }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="currentColor"
      d="M12 1.5 14.6 3.4l3.2-.2 1 3 2.7 1.8-1 3 1 3-2.7 1.8-1 3-3.2-.2L12 22.5l-2.6-1.9-3.2.2-1-3-2.7-1.8 1-3-1-3 2.7-1.8 1-3 3.2.2L12 1.5Z"
    />
    <path d="m8 12.2 2.6 2.6L16.2 9" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

// DG mark: monogram with a brush-stroke slash, echoing the reference's "D" logo.
export const DGMark = ({ className = 'w-full h-full' }: P) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <circle cx="50" cy="50" r="50" fill="#0A0A0A" />
    <text x="50" y="62" textAnchor="middle" fontFamily="Josefin Sans, Poppins, sans-serif" fontWeight="700" fontSize="36" fill="#F4F4F2" letterSpacing="-1.5">
      DG
    </text>
    <path d="M27 74 L73 28" stroke="#F4F4F2" strokeWidth="2.2" strokeLinecap="round" opacity="0.9" />
  </svg>
);
