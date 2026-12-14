export type LogoConceptId = 'crest' | 'hub' | 'crown' | 'monogram';

export function TalentCrestMark({
  variant,
  className = 'w-7 h-7',
}: {
  variant: LogoConceptId;
  className?: string;
}) {
  if (variant === 'crest') {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <defs>
          <linearGradient id="tc-crest-grad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#6366F1" />
          </linearGradient>
        </defs>
        <path
          d="M18 3L29 8.2V17.4C29 24.4 24.2 30.2 18 33C11.8 30.2 7 24.4 7 17.4V8.2L18 3Z"
          stroke="url(#tc-crest-grad)"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <path
          d="M11.5 14.5L18 9.2L24.5 14.5"
          stroke="#22D3EE"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M14.5 16.5H21.5M18 16.5V25.5"
          stroke="#FFFFFF"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (variant === 'hub') {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <path
          d="M18 3.5L6.5 10.1V23.3L18 16.7V3.5Z"
          fill="#22D3EE"
          fillOpacity="0.22"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M18 3.5L29.5 10.1V23.3L18 16.7V3.5Z"
          fill="#10B981"
          fillOpacity="0.22"
          stroke="#10B981"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 23.3L18 29.9L29.5 23.3L18 16.7L6.5 23.3Z"
          fill="#6366F1"
          fillOpacity="0.28"
          stroke="#818CF8"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="16.7" r="3" fill="#FFFFFF" />
      </svg>
    );
  }

  if (variant === 'crown') {
    return (
      <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
        <path
          d="M6.5 17L9.5 8.5L15 13L18 6L21 13L26.5 8.5L29.5 17H6.5Z"
          stroke="#FBBF24"
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M13 13.5L18 8.5L23 13.5"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M11 21H25M18 21V31"
          stroke="#22D3EE"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path d="M16.2 21V31" stroke="#FBBF24" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="tc-mono-arrow" x1="9" y1="27" x2="27" y2="9" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <circle cx="18" cy="18" r="13.5" stroke="#FFFFFF" strokeWidth="2.4" strokeDasharray="58 14" />
      <path d="M12.5 13H23.5M18 13V25.5" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
      <path
        d="M11 25L23.5 12.5M23.5 12.5H17.5M23.5 12.5V18.5"
        stroke="url(#tc-mono-arrow)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
