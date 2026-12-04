import React from 'react';

export const CornerFiligree: React.FC<{
  position: 'tl' | 'tr' | 'bl' | 'br';
}> = ({ position }) => {
  const transforms: Record<string, string> = {
    tl: 'none',
    tr: 'scaleX(-1)',
    bl: 'scaleY(-1)',
    br: 'scale(-1, -1)',
  };

  return (
    <svg
      className={`corner-filigree corner-${position}`}
      style={{ transform: transforms[position] }}
      viewBox="0 0 110 110"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 102 C12 68, 16 40, 34 24 C48 12, 74 12, 102 12"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.48"
      />
      <path
        d="M22 86 C20 58, 28 38, 44 26 C58 17, 74 20, 88 20"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M26 26 C36 22, 46 28, 42 38 C39 45, 29 44, 28 36 C27 31, 33 29, 36 33"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.52"
      />
      <path
        d="M44 18 C52 10, 65 13, 62 23 C60 29, 52 28, 53 22"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.42"
      />
      <path
        d="M18 46 C10 54, 13 67, 23 64 C29 62, 28 54, 22 55"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.42"
      />
      <circle cx="16" cy="16" r="3.5" fill="currentColor" opacity="0.45" />
      <circle cx="28" cy="16" r="1.8" fill="currentColor" opacity="0.35" />
      <circle cx="16" cy="28" r="1.8" fill="currentColor" opacity="0.35" />
    </svg>
  );
};

export const InkBrushDivider: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <svg
    className={`ink-brush-divider ${className}`}
    viewBox="0 0 360 16"
    fill="none"
    preserveAspectRatio="none"
    aria-hidden="true"
  >
    <path
      d="M4 9 C55 6.2, 130 6.8, 180 7.6 C245 8.5, 310 6.5, 356 8.6 C320 11.2, 240 10.6, 175 10.2 C110 9.8, 42 11.4, 4 9 Z"
      fill="currentColor"
      opacity="0.28"
    />
    <path
      d="M28 8.3 C95 7.4, 260 7.3, 332 8.4"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      opacity="0.42"
    />
  </svg>
);

export const GrimoireCrest: React.FC = () => (
  <svg
    className="grimoire-crest"
    viewBox="0 0 120 120"
    fill="none"
    aria-hidden="true"
  >
    <circle
      cx="60"
      cy="60"
      r="46"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeDasharray="4 4"
      opacity="0.45"
    />
    <circle
      cx="60"
      cy="60"
      r="38"
      stroke="currentColor"
      strokeWidth="2"
      opacity="0.6"
    />
    <path
      d="M60 16 L67 48 L99 60 L67 72 L60 104 L53 72 L21 60 L53 48 Z"
      fill="currentColor"
      fillOpacity="0.12"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      opacity="0.72"
    />
    <circle cx="60" cy="60" r="9" fill="currentColor" opacity="0.22" />
    <circle
      cx="60"
      cy="60"
      r="5"
      stroke="currentColor"
      strokeWidth="1.8"
      opacity="0.8"
    />
  </svg>
);
