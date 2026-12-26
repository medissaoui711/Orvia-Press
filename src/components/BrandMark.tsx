import React from 'react';

interface BrandMarkProps {
  className?: string;
}

/**
 * Vector recreation of the ORVIA PRESS wordmark with its signature orbital ring
 * intersecting the letter "O" and amber satellite dot.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ className = '' }) => {
  return (
    <span className={`inline-flex flex-col items-start leading-none select-none ${className}`}>
      <span className="relative inline-flex items-baseline font-serif text-[25px] font-medium tracking-[0.14em] text-[#0A1F44]">
        <span className="relative inline-block mr-[0.02em]">
          O
          {/* Orbital ring around O */}
          <svg
            aria-hidden="true"
            viewBox="0 0 42 28"
            className="pointer-events-none absolute -left-[9px] top-[1px] h-[22px] w-[36px] overflow-visible"
            fill="none"
          >
            <ellipse
              cx="19"
              cy="14"
              rx="18"
              ry="7"
              transform="rotate(-24 19 14)"
              stroke="#0A1F44"
              strokeWidth="0.9"
              strokeOpacity="0.55"
            />
            <circle cx="32.5" cy="7.5" r="2.1" fill="#D99A26" />
          </svg>
        </span>
        <span>RVIA</span>
      </span>
      <span className="mt-[2px] self-center pl-[16px] font-sans text-[7.5px] font-medium uppercase tracking-[0.42em] text-[#0A1F44]/75">
        PRESS
      </span>
    </span>
  );
};

/**
 * Tiny editorial registration crosshair (+) seen at outer corners of sections.
 */
export const CrosshairMark: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 13 13"
    className={`h-[13px] w-[13px] pointer-events-none select-none ${className}`}
    fill="none"
  >
    <path d="M6.5 0V13M0 6.5H13" stroke="currentColor" strokeWidth="0.75" />
  </svg>
);
