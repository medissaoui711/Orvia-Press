import React from 'react';
import type { BookId } from '../data/books';
import { ANSWER_FASTER_COVER, PRICED_TO_BE_CHOSEN_COVER } from '../data/covers';

interface BookCoverArtProps {
  bookId: BookId;
  size?: 'hero' | 'card' | 'catalog';
  className?: string;
}

/**
 * Crafted 3D perspective book mockups strictly following the attached visual references.
 * Flattened inside .book-stage so background orbital rings can never Z-clip over any cover.
 */
export const BookCoverArt: React.FC<BookCoverArtProps> = ({
  bookId,
  size = 'card',
  className = '',
}) => {
  const isHero = size === 'hero';
  const isCatalog = size === 'catalog';

  const widthClass = isHero
    ? 'w-[198px] sm:w-[228px] md:w-[224px] lg:w-[260px] xl:w-[286px]'
    : isCatalog
      ? 'w-[116px] sm:w-[156px] md:w-[166px] lg:w-[176px] xl:w-[190px]'
      : 'w-[172px] sm:w-[192px]';

  const aspectClass = 'aspect-[0.72]';

  // Spine & page block geometry: positive rotateY recedes the right edge so the left spine sits seamlessly attached
  const isNavy = bookId === 'quiet-morning-systems' || bookId === 'prompt-to-profit';
  const isSage = bookId === 'money-rewired';

  const baseRotation = isHero
    ? 'rotateY(16deg) rotateX(2deg)'
    : 'rotateY(14deg) rotateX(2deg)';

  const coverBg = isNavy
    ? 'bg-[#0A1F44]'
    : isSage
      ? 'bg-[#C4CEC0]'
      : bookId === 'designing-your-life'
        ? 'bg-[#F3EDE0]'
        : 'bg-[#F7F3EA]';

  const spineColor = isNavy
    ? 'bg-[#061530]'
    : isSage
      ? 'bg-[#9EA99A]'
      : bookId === 'designing-your-life'
        ? 'bg-[#DDD3C0]'
        : 'bg-[#DED6C6]';

  const spineWidth = isHero ? '26px' : isCatalog ? '14px' : '18px';
  const pageWidth = isHero ? '20px' : isCatalog ? '12px' : '14px';
  const topHeight = isHero ? '16px' : isCatalog ? '10px' : '12px';

  return (
    <div className={`book-stage relative z-20 inline-flex items-center justify-center ${className}`}>
      {/* Soft natural studio contact shadow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute bottom-[-10px] left-1/2 -translate-x-1/2 rounded-full bg-[#0A1F44]/16 blur-[12px] ${
          isHero ? 'h-[18px] w-[76%]' : 'h-[12px] w-[78%]'
        }`}
      />
      <div
        className={`book-object relative ${widthClass} ${aspectClass}`}
        style={{ transform: baseRotation }}
      >
        {/* Spine (seamlessly hinged at left edge x=0, swinging back into -Z) */}
        <div
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 origin-left ${spineColor}`}
          style={{
            width: spineWidth,
            transform: 'rotateY(90deg)',
            backfaceVisibility: 'hidden',
          }}
        >
          <div className="h-full w-full bg-gradient-to-r from-[#0A1F44]/20 via-transparent to-[#0A1F44]/12" />
        </div>

        {/* Page block edge (hinged at right edge, swinging back into -Z) */}
        <div
          aria-hidden="true"
          className="absolute inset-y-[2px] right-0 origin-right bg-[#EFE9DC]"
          style={{
            width: pageWidth,
            transform: 'rotateY(-90deg)',
            backfaceVisibility: 'hidden',
            backgroundImage:
              'repeating-linear-gradient(to right, rgba(10,31,68,0.08) 0px, rgba(10,31,68,0.08) 1px, transparent 1px, transparent 2px)',
          }}
        />

        {/* Top page edge */}
        <div
          aria-hidden="true"
          className="absolute inset-x-[2px] top-0 origin-top bg-[#F6F1E6]"
          style={{
            height: topHeight,
            transform: 'rotateX(-90deg)',
            backfaceVisibility: 'hidden',
          }}
        />

        {/* Solid opaque front cover face */}
        <div
          className={`relative h-full w-full overflow-hidden rounded-[2px] ${coverBg} ${
            isNavy ? 'border border-[#FAF6EE]/10' : 'border border-[#0A1F44]/12'
          }`}
          style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0.5px)' }}
        >
          {/* Subtle paper grain / spine hinge crease */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-y-0 left-0 w-[9px] ${
              isNavy
                ? 'bg-gradient-to-r from-black/30 via-white/5 to-transparent'
                : 'bg-gradient-to-r from-[#0A1F44]/10 via-white/40 to-transparent'
            }`}
          />

          {/* Individual Cover Compositions */}
          {bookId === 'answer-faster-stay-human' && (<img src={ANSWER_FASTER_COVER} alt="Answer Faster, Stay Human cover" className="h-full w-full object-contain" />)}
          {bookId === 'priced-to-be-chosen' && (<img src={PRICED_TO_BE_CHOSEN_COVER} alt="Priced to Be Chosen cover" className="h-full w-full object-contain" />)}
          {bookId === 'deep-focus-os' && <DeepFocusCover compact={isCatalog} />}
          {bookId === 'the-solo-founder' && <SoloFounderCover compact={isCatalog} />}
          {bookId === 'prompt-to-profit' && <PromptToProfitCover compact={isCatalog} />}
          {bookId === 'money-rewired' && <MoneyRewiredCover compact={isCatalog} />}
          {bookId === 'the-automated-freelancer' && (
            <AutomatedFreelancerCover compact={isCatalog} />
          )}
          {bookId === 'quiet-morning-systems' && <QuietMorningCover compact={isCatalog} />}
          {bookId === 'designing-your-life' && <DesigningLifeCover />}
          {bookId === 'the-systems-workbook' && <SystemsWorkbookCover compact={isCatalog} />}
        </div>
      </div>
    </div>
  );
};

const DeepFocusCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col justify-between p-[11%] text-[#0A1F44]">
    {/* Subtle concentric orbital motif strictly in the clear right area, well above subtitle & list */}
    <svg
      aria-hidden="true"
      viewBox="0 0 280 390"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <defs>
        <clipPath id={compact ? 'deep-focus-rings-clip-sm' : 'deep-focus-rings-clip'}>
          <rect x="146" y="18" width="134" height="224" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${compact ? 'deep-focus-rings-clip-sm' : 'deep-focus-rings-clip'})`}>
        <circle cx="222" cy="150" r="88" stroke="#0A1F44" strokeOpacity="0.06" strokeWidth="0.5" />
        <circle cx="222" cy="150" r="66" stroke="#0A1F44" strokeOpacity="0.07" strokeWidth="0.5" />
        <circle cx="222" cy="150" r="46" stroke="#183F80" strokeOpacity="0.1" strokeWidth="0.55" />
        <circle cx="222" cy="150" r="28" stroke="#183F80" strokeOpacity="0.12" strokeWidth="0.55" />
        <line x1="222" y1="54" x2="222" y2="236" stroke="#0A1F44" strokeOpacity="0.05" strokeWidth="0.45" />
        <line x1="150" y1="150" x2="280" y2="150" stroke="#0A1F44" strokeOpacity="0.05" strokeWidth="0.45" />
        <ellipse
          cx="222"
          cy="150"
          rx="74"
          ry="24"
          transform="rotate(-24 222 150)"
          stroke="#0A1F44"
          strokeOpacity="0.11"
          strokeWidth="0.55"
        />
        <circle cx="222" cy="150" r="1.4" fill="#0A1F44" fillOpacity="0.38" />
        <circle cx="254" cy="121" r="2.6" fill="#D99A26" />
      </g>
    </svg>

    {/* Top condensed title block */}
    <div
      className="relative z-10 flex flex-col uppercase leading-[0.86] tracking-[-0.02em]"
      style={{ fontFamily: 'var(--font-cover)' }}
    >
      <span
        className={`font-extrabold text-[#0A1F44] ${
          compact
            ? 'text-[24px] sm:text-[33px] lg:text-[38px]'
            : 'text-[48px] sm:text-[56px] lg:text-[62px]'
        }`}
      >
        DEEP
      </span>
      <span
        className={`font-extrabold text-[#0A1F44] ${
          compact
            ? 'text-[24px] sm:text-[33px] lg:text-[38px]'
            : 'text-[48px] sm:text-[56px] lg:text-[62px]'
        }`}
      >
        FOCUS
      </span>
      <span
        className={`font-extrabold text-[#163F88] ${
          compact
            ? 'text-[24px] sm:text-[33px] lg:text-[38px]'
            : 'text-[48px] sm:text-[56px] lg:text-[62px]'
        }`}
      >
        OS
      </span>
    </div>

    {/* Bottom subtitle & editorial index */}
    <div className={`relative z-10 mt-auto flex flex-col ${compact ? 'gap-2 pt-2' : 'gap-5 pt-4'}`}>
      <p
        className={`font-sans font-medium leading-[1.35] text-[#0A1F44]/80 ${
          compact ? 'text-[5.5px] sm:text-[7px]' : 'text-[10px] sm:text-[11px]'
        }`}
      >
        A System for Work
        <br />
        in a Distracted World
      </p>
      <div
        className={`flex flex-col border-t border-[#0A1F44]/15 font-sans uppercase tracking-[0.2em] text-[#0A1F44]/65 ${
          compact
            ? 'gap-0.5 pt-1 text-[3.8px] sm:text-[4.8px]'
            : 'gap-1 pt-2.5 text-[6.5px] sm:text-[7px]'
        }`}
      >
        <span>01 — Attention</span>
        <span>02 — Environment</span>
        <span>03 — Output</span>
      </div>
    </div>
  </div>
);

const SoloFounderCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-[12%] pt-[16%] pb-0 text-center text-[#0A1F44]">
    <div className="relative z-10 flex flex-col items-center">
      <span
        className={`mb-1 font-sans font-medium uppercase tracking-[0.26em] text-[#0A1F44]/70 ${
          compact ? 'text-[6px] sm:text-[7.5px]' : 'text-[8px] sm:text-[9px]'
        }`}
      >
        THE
      </span>
      <span
        className={`font-serif font-medium uppercase leading-[0.98] tracking-[0.04em] text-[#0A1F44] ${
          compact ? 'text-[17px] sm:text-[23px] lg:text-[26px]' : 'text-[26px] sm:text-[29px]'
        }`}
      >
        SOLO
        <br />
        FOUNDER
      </span>
    </div>

    {/* Sweeping layered orbital wave lines at lower half */}
    <svg
      aria-hidden="true"
      viewBox="0 0 200 140"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] w-full"
      fill="none"
    >
      <circle cx="118" cy="140" r="82" stroke="#0A1F44" strokeOpacity="0.88" strokeWidth="1.2" />
      <circle cx="118" cy="140" r="76" stroke="#0A1F44" strokeOpacity="0.65" strokeWidth="0.9" />
      <circle cx="118" cy="140" r="70" stroke="#0A1F44" strokeOpacity="0.48" strokeWidth="0.85" />
      <circle cx="118" cy="140" r="64" stroke="#0A1F44" strokeOpacity="0.34" strokeWidth="0.8" />
      <circle cx="118" cy="140" r="58" stroke="#0A1F44" strokeOpacity="0.22" strokeWidth="0.75" />
      <circle cx="118" cy="140" r="52" stroke="#0A1F44" strokeOpacity="0.14" strokeWidth="0.7" />
      <ellipse
        cx="95"
        cy="132"
        rx="98"
        ry="52"
        transform="rotate(-22 95 132)"
        stroke="#0A1F44"
        strokeOpacity="0.28"
        strokeWidth="0.8"
      />
    </svg>
  </div>
);

const PromptToProfitCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-[12%] py-[18%] text-left text-[#FAF6EE]">
    {/* Gold sweeping top ellipse + tiny dot */}
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <ellipse
        cx="96"
        cy="66"
        rx="74"
        ry="22"
        transform="rotate(-22 96 66)"
        stroke="#D99A26"
        strokeOpacity="0.65"
        strokeWidth="0.85"
      />
      <ellipse
        cx="104"
        cy="72"
        rx="68"
        ry="18"
        transform="rotate(-18 104 72)"
        stroke="#FAF6EE"
        strokeOpacity="0.14"
        strokeWidth="0.7"
      />
      <circle cx="148" cy="40" r="2.6" fill="#D99A26" />
    </svg>

    <div className="relative z-10 mt-auto mb-auto pt-4">
      <div
        className={`font-serif font-normal uppercase leading-[1.08] tracking-[0.04em] text-[#FAF6EE] ${
          compact ? 'text-[14px] sm:text-[19px] lg:text-[21px]' : 'text-[22px] sm:text-[25px]'
        }`}
      >
        PROMPT
        <br />
        TO PROFIT
      </div>
    </div>

    <div className="relative z-10">
      <span
        className={`block font-sans uppercase leading-[1.45] tracking-[0.2em] text-[#FAF6EE]/68 ${
          compact ? 'text-[4.8px] sm:text-[6.2px]' : 'text-[6.8px] sm:text-[7.5px]'
        }`}
      >
        WORKFLOWS
        <br />
        FOR THE AI ERA
      </span>
    </div>
  </div>
);

const MoneyRewiredCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden px-[11%] py-[18%] text-center text-[#0A1F44]">
    {/* Delicate orbital line curves across calm sage green cover */}
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <circle cx="110" cy="186" r="102" stroke="#0A1F44" strokeOpacity="0.12" strokeWidth="0.75" />
      <ellipse
        cx="96"
        cy="176"
        rx="124"
        ry="38"
        transform="rotate(-24 96 176)"
        stroke="#0A1F44"
        strokeOpacity="0.16"
        strokeWidth="0.8"
      />
      <ellipse
        cx="104"
        cy="184"
        rx="112"
        ry="30"
        transform="rotate(20 104 184)"
        stroke="#D99A26"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <circle cx="164" cy="148" r="2.8" fill="#D99A26" />
    </svg>

    <div className="relative z-10 mt-2 flex flex-col items-center">
      <span
        className={`font-serif font-medium uppercase leading-[1.02] tracking-[0.04em] text-[#0A1F44] ${
          compact ? 'text-[15px] sm:text-[21px] lg:text-[23px]' : 'text-[23px] sm:text-[26px]'
        }`}
      >
        MONEY
        <br />
        <em className="font-normal italic tracking-[0.02em]">REWIRED</em>
      </span>
    </div>

    <div className="relative z-10 pb-1">
      <span
        className={`block font-sans uppercase leading-[1.48] tracking-[0.18em] text-[#0A1F44]/72 ${
          compact ? 'text-[4.6px] sm:text-[5.8px]' : 'text-[6.5px] sm:text-[7.2px]'
        }`}
      >
        A CALMER APPROACH
        <br />
        TO PERSONAL FINANCE
      </span>
    </div>
  </div>
);

const AutomatedFreelancerCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-[12%] py-[16%] text-left text-[#0A1F44]">
    {/* Flowing orbital curves across lower-right ivory cover */}
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <circle cx="144" cy="192" r="96" stroke="#0A1F44" strokeOpacity="0.14" strokeWidth="0.75" />
      <ellipse
        cx="118"
        cy="184"
        rx="116"
        ry="42"
        transform="rotate(-28 118 184)"
        stroke="#0A1F44"
        strokeOpacity="0.18"
        strokeWidth="0.8"
      />
      <ellipse
        cx="116"
        cy="192"
        rx="102"
        ry="28"
        transform="rotate(-14 116 192)"
        stroke="#D99A26"
        strokeOpacity="0.48"
        strokeWidth="0.8"
      />
      <circle cx="152" cy="158" r="2.6" fill="#D99A26" />
    </svg>

    <div className="relative z-10 flex flex-col">
      <span
        className={`mb-1 font-sans uppercase tracking-[0.22em] text-[#0A1F44]/68 ${
          compact ? 'text-[5.5px] sm:text-[6.8px]' : 'text-[7.5px] sm:text-[8.5px]'
        }`}
      >
        THE
      </span>
      <span
        className={`font-serif font-medium uppercase leading-[1.04] tracking-[0.02em] text-[#0A1F44] ${
          compact ? 'text-[12.5px] sm:text-[17px] lg:text-[18.5px]' : 'text-[19px] sm:text-[21px]'
        }`}
      >
        AUTOMATED
        <br />
        <em className="font-normal italic">FREELANCER</em>
      </span>
    </div>

    <div className="relative z-10 pb-1">
      <span
        className={`block font-sans uppercase leading-[1.45] tracking-[0.18em] text-[#0A1F44]/72 ${
          compact ? 'text-[4.6px] sm:text-[5.8px]' : 'text-[6.5px] sm:text-[7px]'
        }`}
      >
        SYSTEMS TO SCALE
        <br />
        YOUR PRACTICE
      </span>
    </div>
  </div>
);

const QuietMorningCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col items-center justify-center px-[11%] text-center text-[#FAF6EE]">
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <ellipse
        cx="102"
        cy="134"
        rx="82"
        ry="24"
        transform="rotate(-28 102 134)"
        stroke="#D99A26"
        strokeOpacity="0.72"
        strokeWidth="0.95"
      />
      <ellipse
        cx="102"
        cy="138"
        rx="74"
        ry="18"
        transform="rotate(-22 102 138)"
        stroke="#FAF6EE"
        strokeOpacity="0.14"
        strokeWidth="0.7"
      />
      <circle cx="148" cy="84" r="3" fill="#D99A26" />
    </svg>

    <div className="relative z-10 flex flex-col items-center -mt-3">
      <span
        className={`font-serif font-normal italic leading-[0.95] text-[#FAF6EE] ${
          compact ? 'text-[21px] sm:text-[28px] lg:text-[31px]' : 'text-[32px] sm:text-[36px]'
        }`}
      >
        Quiet
      </span>
      <span
        className={`mt-1 font-sans font-medium uppercase tracking-[0.22em] text-[#FAF6EE]/92 ${
          compact ? 'text-[8.5px] sm:text-[11.5px] lg:text-[12.5px]' : 'text-[13px] sm:text-[14.5px]'
        }`}
      >
        MORNING
      </span>
      <span
        className={`mt-2 font-sans uppercase tracking-[0.34em] text-[#FAF6EE]/62 ${
          compact ? 'text-[5px] sm:text-[6.5px]' : 'text-[7.5px]'
        }`}
      >
        SYSTEMS
      </span>
    </div>
  </div>
);

const DesigningLifeCover: React.FC = () => (
  <div className="relative flex h-full w-full flex-col items-center justify-center px-[10%] text-center text-[#0A1F44]">
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <circle cx="100" cy="140" r="96" stroke="#0A1F44" strokeOpacity="0.16" strokeWidth="0.75" />
      <ellipse
        cx="100"
        cy="132"
        rx="125"
        ry="44"
        transform="rotate(-32 100 132)"
        stroke="#0A1F44"
        strokeOpacity="0.2"
        strokeWidth="0.8"
      />
      <ellipse
        cx="104"
        cy="148"
        rx="120"
        ry="40"
        transform="rotate(28 104 148)"
        stroke="#D99A26"
        strokeOpacity="0.38"
        strokeWidth="0.8"
      />
      <path d="M18 0C68 85 118 195 168 280" stroke="#0A1F44" strokeOpacity="0.14" strokeWidth="0.75" />
      <path d="M188 22C132 95 72 178 12 260" stroke="#0A1F44" strokeOpacity="0.14" strokeWidth="0.75" />
      <circle cx="122" cy="88" r="2.8" fill="#D99A26" />
      <circle cx="62" cy="196" r="2" fill="#0A1F44" fillOpacity="0.35" />
    </svg>

    <div className="relative z-10 flex flex-col items-center">
      <span className="font-serif text-[25px] sm:text-[28px] font-medium italic leading-[1.05] text-[#0A1F44]">
        Designing
        <br />
        Your Life
      </span>
      <span className="mt-3 max-w-[120px] font-sans text-[6.5px] font-medium uppercase leading-[1.45] tracking-[0.18em] text-[#0A1F44]/68">
        A WORKBOOK FOR
        <br />
        INTENTIONAL LIVING
      </span>
    </div>
  </div>
);

const SystemsWorkbookCover: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <div className="relative flex h-full w-full flex-col justify-between overflow-hidden px-[12%] py-[16%] text-left text-[#0A1F44]">
    {/* Delicate orbital rings strictly in the lower half below the title */}
    <svg
      aria-hidden="true"
      viewBox="0 0 200 280"
      className="pointer-events-none absolute inset-0 h-full w-full"
      fill="none"
    >
      <circle cx="116" cy="204" r="76" stroke="#0A1F44" strokeOpacity="0.1" strokeWidth="0.7" />
      <ellipse
        cx="106"
        cy="198"
        rx="102"
        ry="34"
        transform="rotate(-24 106 198)"
        stroke="#0A1F44"
        strokeOpacity="0.14"
        strokeWidth="0.75"
      />
      <ellipse
        cx="108"
        cy="206"
        rx="88"
        ry="26"
        transform="rotate(14 108 206)"
        stroke="#D99A26"
        strokeOpacity="0.4"
        strokeWidth="0.75"
      />
      <circle cx="114" cy="202" r="14" stroke="#0A1F44" strokeOpacity="0.34" strokeWidth="0.9" />
      <circle cx="146" cy="176" r="2.6" fill="#D99A26" />
    </svg>

    <div className="relative z-10 flex flex-col">
      <span
        className={`font-serif italic leading-none text-[#0A1F44]/78 ${
          compact ? 'text-[10px] sm:text-[12px]' : 'text-[14px] sm:text-[16px]'
        }`}
      >
        The
      </span>
      <span
        className={`mt-1 font-serif font-medium uppercase leading-[0.98] tracking-[0.04em] text-[#0A1F44] ${
          compact ? 'text-[15px] sm:text-[20px] lg:text-[22px]' : 'text-[23px] sm:text-[26px]'
        }`}
      >
        SYSTEMS
      </span>
      <span
        className={`mt-0.5 font-sans font-medium uppercase tracking-[0.16em] text-[#0A1F44]/85 ${
          compact ? 'text-[6.8px] sm:text-[9px] lg:text-[10px]' : 'text-[10.5px] sm:text-[12px]'
        }`}
      >
        WORKBOOK
      </span>
    </div>
  </div>
);
