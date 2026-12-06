import React from 'react';

interface HorusEmblemProps {
  className?: string;
  variant?: 'dual' | 'green' | 'amber';
  size?: number;
}

export const HorusEmblem: React.FC<HorusEmblemProps> = ({
  className = '',
  variant = 'dual',
  size = 32,
}) => {
  const primaryStroke = variant === 'amber' ? 'var(--accent-amber)' : 'var(--accent-green)';
  const secondaryStroke = variant === 'green' ? 'var(--accent-green)' : 'var(--accent-amber)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Technical Frame & Fiducial Corners */}
      <path d="M5 15V5H15" stroke="var(--border-strong)" strokeWidth="1.75" />
      <path d="M49 5H59V15" stroke="var(--border-strong)" strokeWidth="1.75" />
      <path d="M59 49V59H49" stroke="var(--border-strong)" strokeWidth="1.75" />
      <path d="M15 59H5V49" stroke="var(--border-strong)" strokeWidth="1.75" />

      {/* Solar Disk of Horus / Ra Crown at Top */}
      <circle
        cx="32"
        cy="12"
        r="5"
        stroke={secondaryStroke}
        strokeWidth="1.8"
        fill="var(--accent-amber-surface)"
      />
      <path d="M23 14C26 17 38 17 41 14" stroke={secondaryStroke} strokeWidth="1.5" />

      {/* Pharaonic Falcon Head Silhouette & Hooked Raptor Beak */}
      <path
        d="M14 48L18 24L27 18H39L50 25L55 33L47 36L43 33L45 48"
        stroke="var(--text-primary)"
        strokeWidth="1.6"
        strokeOpacity="0.65"
        strokeLinejoin="round"
      />

      {/* Sacred Wedjat (Eye of Horus) Brow & Eyeliner */}
      <path
        d="M13 27L24 21H43L52 27"
        stroke={primaryStroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M15 31L25 25H40L49 31L39 36H25L15 31Z"
        stroke={primaryStroke}
        strokeWidth="1.9"
        fill="var(--accent-green-surface)"
      />

      {/* Falcon Pupil & Reticle */}
      <circle cx="32.5" cy="30.5" r="4" fill={primaryStroke} />
      <circle cx="32.5" cy="30.5" r="1.5" fill="var(--bg-primary)" />

      {/* Authentic Wedjat Spiral Tail & Falcon Cheek Tear Drop */}
      <path
        d="M31 36V49L25 54"
        stroke={secondaryStroke}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M36 36L47 45C50 47.5 49 52 45 52C42 52 41 49.5 43 48"
        stroke={primaryStroke}
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <rect x="23" y="52.5" width="3" height="3" fill={secondaryStroke} />
    </svg>
  );
};
