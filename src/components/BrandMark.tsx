import React from 'react';

interface BrandMarkProps {
  className?: string;
  tone?: 'dark' | 'light';
  size?: 'default' | 'footer';
}

/**
 * Vector recreation of the ORVIA PRESS wordmark with its signature orbital ring
 * intersecting the letter "O" and orange satellite dot.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  className = '',
  tone = 'light',
  size = 'default',
}) => {
  const isDark = tone === 'dark';
  const isFooter = size === 'footer';
  const textColor = isDark ? 'text-[#F2ECDE]' : 'text-[#14150D]';
  const subTextColor = isDark ? 'text-[#F2ECDE]/80' : 'text-[#14150D]/75';
  const strokeColor = isDark ? '#F2ECDE' : '#14150D';

  return (
    <span
      className={`inline-flex flex-col items-start leading-none select-none overflow-visible ${
        isFooter ? 'pl-[11px] pt-[5px] pr-[4px] pb-[2px]' : ''
      } ${className}`}
    >
      <span
        className={`relative inline-flex items-baseline font-serif font-medium tracking-[0.14em] ${textColor} ${
          isFooter ? 'text-[34px]' : 'text-[25px]'
        }`}
      >
        <span className="relative inline-block mr-[0.04em]">
          O
          {/* Orbital ring around O */}
          <svg
            aria-hidden="true"
            viewBox="0 0 42 28"
            className={`pointer-events-none absolute overflow-visible ${
              isFooter
                ? '-left-[11px] top-[2px] h-[30px] w-[49px]'
                : '-left-[9px] top-[1px] h-[22px] w-[36px]'
            }`}
            fill="none"
          >
            <ellipse
              cx="19"
              cy="14"
              rx="18"
              ry="7"
              transform="rotate(-24 19 14)"
              stroke={strokeColor}
              strokeWidth={isFooter ? '1.15' : '0.9'}
              strokeOpacity={isFooter ? '0.82' : '0.55'}
            />
            <circle cx="32.5" cy="7.5" r={isFooter ? '2.5' : '2.1'} fill="#FF4A10" />
          </svg>
        </span>
        <span>RVIA</span>
      </span>
      <span
        className={`self-center font-sans font-medium uppercase ${subTextColor} ${
          isFooter
            ? 'mt-[5px] pl-[24px] text-[10px] tracking-[0.42em]'
            : 'mt-[2px] pl-[16px] text-[7.5px] tracking-[0.42em]'
        }`}
      >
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
