import React from 'react';

/**
 * Large orbital background rings behind the hero 3D book.
 */
export const HeroOrbitBg: React.FC<{ className?: string; tone?: 'dark' | 'light' }> = ({
  className = '',
  tone = 'dark',
}) => {
  const isDark = tone === 'dark';
  const primaryRing = isDark ? '#F2ECDE' : '#14150D';
  const secondaryRing = isDark ? '#D6E44A' : '#FF4A10';
  const primaryOpacity = isDark ? 0.24 : 0.28;
  const secondaryOpacity = isDark ? 0.36 : 0.45;
  const faintOpacity = isDark ? 0.08 : 0.06;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 760 540"
      className={`pointer-events-none select-none overflow-visible ${className}`}
      fill="none"
    >
      {/* Outer faint concentric circle top-right */}
      <circle cx="520" cy="180" r="210" stroke={primaryRing} strokeOpacity={faintOpacity} strokeWidth="0.9" />
      <circle cx="520" cy="180" r="165" stroke={primaryRing} strokeOpacity={faintOpacity} strokeWidth="0.8" />
      <circle cx="520" cy="180" r="120" stroke={primaryRing} strokeOpacity={faintOpacity} strokeWidth="0.8" />
      <circle cx="520" cy="180" r="76" stroke={secondaryRing} strokeOpacity={isDark ? 0.18 : 0.16} strokeWidth="0.8" />

      {/* Sweeping tilted primary orbit */}
      <ellipse
        cx="395"
        cy="255"
        rx="320"
        ry="96"
        transform="rotate(-24 395 255)"
        stroke={primaryRing}
        strokeOpacity={primaryOpacity}
        strokeWidth="0.9"
      />

      {/* Inner secondary orbit */}
      <ellipse
        cx="395"
        cy="255"
        rx="288"
        ry="78"
        transform="rotate(-24 395 255)"
        stroke={secondaryRing}
        strokeOpacity={secondaryOpacity}
        strokeWidth="0.95"
      />

      {/* Delicate tertiary arc */}
      <ellipse
        cx="408"
        cy="265"
        rx="340"
        ry="118"
        transform="rotate(-20 408 265)"
        stroke={primaryRing}
        strokeOpacity={isDark ? 0.11 : 0.09}
        strokeWidth="0.75"
      />

      {/* Solid orange satellite dot clearly visible on outer upper-right orbit */}
      <circle cx="612" cy="98" r="9.5" fill="#FF4A10" />
      {/* Subtle secondary dot on lower left arc */}
      <circle cx="118" cy="368" r="2.2" fill={primaryRing} fillOpacity="0.32" />
    </svg>
  );
};

/**
 * Three principle editorial orbital line-art icons (01, 02, 03) on Green background.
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
        <circle cx="58" cy="58" r="50" stroke="#F2ECDE" strokeOpacity="0.18" strokeWidth="0.85" />
        <circle cx="58" cy="58" r="39" stroke="#D6E44A" strokeOpacity="0.34" strokeWidth="0.85" />
        <circle cx="58" cy="58" r="27" stroke="#D6E44A" strokeOpacity="0.52" strokeWidth="0.85" />
        <circle cx="58" cy="58" r="15" stroke="#D6E44A" strokeOpacity="0.76" strokeWidth="0.9" />
        {/* Center dot & orbital nodes */}
        <circle cx="58" cy="58" r="4" fill="#D6E44A" />
        <circle cx="77" cy="40" r="2.2" fill="#D6E44A" />
        <circle cx="29" cy="34" r="2.6" fill="#FF4A10" fillOpacity="0.95" />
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
        <circle cx="58" cy="58" r="48" stroke="#F2ECDE" strokeOpacity="0.45" strokeWidth="0.95" />
        <circle cx="58" cy="58" r="22" stroke="#F2ECDE" strokeOpacity="0.55" strokeWidth="0.9" />
        <line x1="10" y1="58" x2="106" y2="58" stroke="#F2ECDE" strokeOpacity="0.36" strokeWidth="0.8" />
        <line x1="58" y1="10" x2="58" y2="106" stroke="#F2ECDE" strokeOpacity="0.36" strokeWidth="0.8" />
        <circle cx="58" cy="58" r="7.5" fill="#D6E44A" />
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
        stroke="#D6E44A"
        strokeOpacity="0.38"
        strokeWidth="0.9"
      />
      {/* Tablet body */}
      <rect
        x="36"
        y="12"
        width="56"
        height="92"
        rx="7"
        fill="#163B33"
        stroke="#F2ECDE"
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
        stroke="#F2ECDE"
        strokeOpacity="0.28"
        strokeWidth="0.8"
      />
      {/* Down arrow */}
      <path
        d="M64 36V71M64 71L54 61M64 71L74 61"
        stroke="#D6E44A"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Home indicator dot */}
      <circle cx="64" cy="97.5" r="2.1" fill="#F2ECDE" fillOpacity="0.6" />
    </svg>
  );
};

/**
 * Large orbital arcs for the Green Philosophy & Quote sections.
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
      stroke="#F2ECDE"
      strokeOpacity="0.16"
      strokeWidth="0.9"
      strokeDasharray="1.5 5"
    />
    <circle
      cx="360"
      cy="280"
      r="245"
      stroke="#F2ECDE"
      strokeOpacity="0.12"
      strokeWidth="0.8"
    />
    <circle
      cx="360"
      cy="280"
      r="315"
      stroke="#F2ECDE"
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
      stroke="#D6E44A"
      strokeOpacity="0.48"
      strokeWidth="1"
    />
    <ellipse
      cx="350"
      cy="285"
      rx="268"
      ry="96"
      transform="rotate(-22 350 285)"
      stroke="#F2ECDE"
      strokeOpacity="0.22"
      strokeWidth="0.85"
    />
    <ellipse
      cx="345"
      cy="275"
      rx="330"
      ry="145"
      transform="rotate(-28 345 275)"
      stroke="#F2ECDE"
      strokeOpacity="0.1"
      strokeWidth="0.75"
    />
    {/* Orange satellite dots */}
    <circle cx="486" cy="70" r="14" fill="#FF4A10" />
    <circle cx="156" cy="402" r="4.2" fill="#D6E44A" fillOpacity="0.85" />
    <circle cx="290" cy="422" r="1.8" fill="#F2ECDE" fillOpacity="0.45" />
  </svg>
);

/**
 * Newsletter orbital arc with tilted minimalist line-art envelope on Cream background.
 */
export const NewsletterEnvelopeOrbit: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 460 272"
    className={`pointer-events-none select-none ${className}`}
    fill="none"
  >
    {/* Secondary outer orbit */}
    <ellipse
      cx="230"
      cy="134"
      rx="204"
      ry="92"
      transform="rotate(-10 230 134)"
      stroke="#14150D"
      strokeOpacity="0.24"
      strokeWidth="1.2"
    />

    {/* Inner Green framing circle around envelope */}
    <circle
      cx="230"
      cy="134"
      r="98"
      stroke="#163B33"
      strokeOpacity="0.26"
      strokeWidth="1.2"
    />

    {/* Primary tilted Orange orbit */}
    <ellipse
      cx="230"
      cy="134"
      rx="186"
      ry="76"
      transform="rotate(-16 230 134)"
      stroke="#FF4A10"
      strokeOpacity="0.82"
      strokeWidth="1.6"
    />

    {/* Solid Orange satellite dot locked exactly onto the primary orbit (t = -38 deg) */}
    <circle
      cx="358"
      cy="48.6"
      r="8.5"
      fill="#FF4A10"
      stroke="#F2ECDE"
      strokeWidth="2"
    />

    {/* Small Ink node locked exactly onto the lower-left arc of the primary orbit (t = 148 deg) */}
    <circle cx="89.5" cy="216.2" r="3.5" fill="#14150D" />

    {/* Tilted editorial line-art envelope (enlarged and bolded) */}
    <g transform="rotate(-10 230 134)">
      <rect
        x="152"
        y="81"
        width="156"
        height="106"
        rx="4"
        fill="#F2ECDE"
        stroke="#14150D"
        strokeWidth="1.9"
      />
      <path
        d="M153.5 83L230 139L306.5 83"
        stroke="#14150D"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M153.5 185.5L205 137M306.5 185.5L255 137"
        stroke="#14150D"
        strokeOpacity="0.34"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="230" cy="139" r="5" fill="#FF4A10" />
    </g>
  </svg>
);

/**
 * Subtle sweeping bottom-right orbital accent for the Cream editorial footer.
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
      stroke="#14150D"
      strokeOpacity="0.16"
      strokeWidth="0.85"
    />
    <ellipse
      cx="205"
      cy="132"
      rx="128"
      ry="42"
      transform="rotate(-26 205 132)"
      stroke="#FF4A10"
      strokeOpacity="0.34"
      strokeWidth="0.85"
    />
    <circle cx="176" cy="112" r="7" fill="#FF4A10" fillOpacity="0.7" />
  </svg>
);
