import React from 'react';

/**
 * Large orbital background rings behind the hero 3D book.
 */
export const HeroOrbitBg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 760 540"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    {/* Outer faint concentric circle top-right */}
    <circle cx="520" cy="180" r="210" stroke="#0A1F44" strokeOpacity="0.06" strokeWidth="0.9" />
    <circle cx="520" cy="180" r="165" stroke="#0A1F44" strokeOpacity="0.05" strokeWidth="0.8" />
    <circle cx="520" cy="180" r="120" stroke="#0A1F44" strokeOpacity="0.05" strokeWidth="0.8" />
    <circle cx="520" cy="180" r="76" stroke="#D99A26" strokeOpacity="0.18" strokeWidth="0.8" />

    {/* Sweeping tilted primary orbit */}
    <ellipse
      cx="395"
      cy="255"
      rx="320"
      ry="96"
      transform="rotate(-24 395 255)"
      stroke="#0A1F44"
      strokeOpacity="0.34"
      strokeWidth="0.9"
    />

    {/* Inner secondary amber orbit */}
    <ellipse
      cx="395"
      cy="255"
      rx="288"
      ry="78"
      transform="rotate(-24 395 255)"
      stroke="#D99A26"
      strokeOpacity="0.58"
      strokeWidth="0.95"
    />

    {/* Delicate tertiary arc */}
    <ellipse
      cx="408"
      cy="265"
      rx="340"
      ry="118"
      transform="rotate(-20 408 265)"
      stroke="#0A1F44"
      strokeOpacity="0.09"
      strokeWidth="0.75"
    />

    {/* Solid amber satellite dot clearly visible on outer upper-right orbit */}
    <circle cx="612" cy="98" r="9.5" fill="#D99A26" />
    {/* Subtle secondary dot on lower left arc */}
    <circle cx="118" cy="368" r="2.2" fill="#0A1F44" fillOpacity="0.28" />
  </svg>
);

/**
 * Three principle editorial orbital line-art icons (01, 02, 03).
 */
export const PrincipleIcon: React.FC<{
  type: 'concentric' | 'target' | 'tablet';
  className?: string;
}> = ({ type, className = '' }) => {
  if (type === 'concentric') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 116 116"
        className={`h-[104px] w-[104px] ${className}`}
        fill="none"
      >
        <circle cx="58" cy="58" r="50" stroke="#0A1F44" strokeOpacity="0.14" strokeWidth="0.85" />
        <circle cx="58" cy="58" r="39" stroke="#D99A26" strokeOpacity="0.34" strokeWidth="0.85" />
        <circle cx="58" cy="58" r="27" stroke="#D99A26" strokeOpacity="0.5" strokeWidth="0.85" />
        <circle cx="58" cy="58" r="15" stroke="#D99A26" strokeOpacity="0.7" strokeWidth="0.9" />
        {/* Center dot & orbital nodes */}
        <circle cx="58" cy="58" r="4" fill="#D99A26" />
        <circle cx="77" cy="40" r="2.2" fill="#D99A26" />
        <circle cx="29" cy="34" r="2.6" fill="#D99A26" fillOpacity="0.9" />
      </svg>
    );
  }

  if (type === 'target') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 116 116"
        className={`h-[104px] w-[104px] ${className}`}
        fill="none"
      >
        <circle cx="58" cy="58" r="48" stroke="#0A1F44" strokeOpacity="0.55" strokeWidth="0.95" />
        <circle cx="58" cy="58" r="22" stroke="#0A1F44" strokeOpacity="0.5" strokeWidth="0.9" />
        <line x1="10" y1="58" x2="106" y2="58" stroke="#0A1F44" strokeOpacity="0.45" strokeWidth="0.8" />
        <line x1="58" y1="10" x2="58" y2="106" stroke="#0A1F44" strokeOpacity="0.45" strokeWidth="0.8" />
        <circle cx="58" cy="58" r="7.5" fill="#D99A26" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 128 116"
      className={`h-[104px] w-[114px] overflow-visible ${className}`}
      fill="none"
    >
      {/* Angled orbital ring looping around the tablet */}
      <ellipse
        cx="64"
        cy="60"
        rx="58"
        ry="25"
        transform="rotate(-24 64 60)"
        stroke="#0A1F44"
        strokeOpacity="0.28"
        strokeWidth="0.9"
      />
      {/* Tablet body */}
      <rect
        x="36"
        y="12"
        width="56"
        height="92"
        rx="7"
        fill="#FAF6EE"
        stroke="#0A1F44"
        strokeOpacity="0.72"
        strokeWidth="1.05"
      />
      {/* Inner screen frame */}
      <rect
        x="42"
        y="19"
        width="44"
        height="71"
        rx="2"
        stroke="#0A1F44"
        strokeOpacity="0.25"
        strokeWidth="0.8"
      />
      {/* Down arrow */}
      <path
        d="M64 36V71M64 71L54 61M64 71L74 61"
        stroke="#0A1F44"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Home indicator dot */}
      <circle cx="64" cy="97.5" r="2.1" fill="#0A1F44" fillOpacity="0.55" />
    </svg>
  );
};

/**
 * Large orbital arcs for the dark navy Philosophy section.
 */
export const PhilosophyOrbitBg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 640 580"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    {/* Subtle dotted concentric circles */}
    <circle
      cx="360"
      cy="280"
      r="165"
      stroke="#FAF6EE"
      strokeOpacity="0.16"
      strokeWidth="0.9"
      strokeDasharray="1.5 5"
    />
    <circle
      cx="360"
      cy="280"
      r="245"
      stroke="#FAF6EE"
      strokeOpacity="0.12"
      strokeWidth="0.8"
    />
    <circle
      cx="360"
      cy="280"
      r="315"
      stroke="#FAF6EE"
      strokeOpacity="0.12"
      strokeWidth="0.85"
    />
    {/* Tilted orbital ellipses */}
    <ellipse
      cx="340"
      cy="280"
      rx="300"
      ry="118"
      transform="rotate(-24 340 280)"
      stroke="#D99A26"
      strokeOpacity="0.55"
      strokeWidth="1"
    />
    <ellipse
      cx="350"
      cy="285"
      rx="268"
      ry="96"
      transform="rotate(-22 350 285)"
      stroke="#FAF6EE"
      strokeOpacity="0.22"
      strokeWidth="0.85"
    />
    <ellipse
      cx="345"
      cy="275"
      rx="330"
      ry="145"
      transform="rotate(-28 345 275)"
      stroke="#FAF6EE"
      strokeOpacity="0.1"
      strokeWidth="0.75"
    />
    {/* Amber satellite dots */}
    <circle cx="486" cy="70" r="14" fill="#D99A26" />
    <circle cx="156" cy="402" r="4.2" fill="#D99A26" fillOpacity="0.85" />
    <circle cx="290" cy="422" r="1.8" fill="#FAF6EE" fillOpacity="0.45" />
  </svg>
);

/**
 * Newsletter orbital arc with tilted minimalist line-art envelope.
 */
export const NewsletterEnvelopeOrbit: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 460 320"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    {/* Large sweeping orbit */}
    <ellipse
      cx="248"
      cy="168"
      rx="260"
      ry="120"
      transform="rotate(-14 248 168)"
      stroke="#D99A26"
      strokeOpacity="0.32"
      strokeWidth="0.9"
    />
    <ellipse
      cx="260"
      cy="184"
      rx="290"
      ry="145"
      transform="rotate(-10 260 184)"
      stroke="#0A1F44"
      strokeOpacity="0.06"
      strokeWidth="0.8"
    />
    {/* Solid amber satellite dot on upper right */}
    <circle cx="388" cy="116" r="10.5" fill="#D99A26" />

    {/* Inner subtle ring surrounding the envelope */}
    <circle cx="215" cy="145" r="78" stroke="#0A1F44" strokeOpacity="0.07" strokeWidth="0.8" />
    <ellipse
      cx="215"
      cy="145"
      rx="92"
      ry="36"
      transform="rotate(-18 215 145)"
      stroke="#0A1F44"
      strokeOpacity="0.16"
      strokeWidth="0.85"
    />

    {/* Tilted editorial line-art envelope */}
    <g transform="rotate(-12 215 145)">
      <rect
        x="160"
        y="107"
        width="110"
        height="76"
        rx="2"
        fill="#F5F0E5"
        stroke="#0A1F44"
        strokeOpacity="0.58"
        strokeWidth="1"
      />
      <path
        d="M161 108L215 148L269 108"
        stroke="#0A1F44"
        strokeOpacity="0.52"
        strokeWidth="0.95"
      />
      <path
        d="M162 182L198 148M268 182L232 148"
        stroke="#0A1F44"
        strokeOpacity="0.22"
        strokeWidth="0.8"
      />
    </g>
  </svg>
);

/**
 * Subtle sweeping bottom-right orbital accent for the editorial footer.
 */
export const FooterOrbitAccent: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 260 180"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    <ellipse
      cx="200"
      cy="125"
      rx="150"
      ry="56"
      transform="rotate(-28 200 125)"
      stroke="#0A1F44"
      strokeOpacity="0.16"
      strokeWidth="0.85"
    />
    <ellipse
      cx="205"
      cy="132"
      rx="128"
      ry="42"
      transform="rotate(-26 205 132)"
      stroke="#D99A26"
      strokeOpacity="0.34"
      strokeWidth="0.85"
    />
    <circle cx="176" cy="112" r="7" fill="#D99A26" fillOpacity="0.6" />
  </svg>
);
