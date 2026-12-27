import React from 'react';
import { BookCoverArt } from './BookCoverArt';
import { BrandMark } from './BrandMark';
import { ANSWER_FASTER_COVER } from '../data/covers';

export type BookPreviewMode = 'cover' | 'spread' | 'back';

interface BookPreviewStageProps {
  mode: BookPreviewMode;
}

/**
 * Main interactive preview display for Deep Focus OS on the Book Page.
 * Reuses the exact 3D front cover component for 'cover' mode so cover art is never duplicated.
 */
export const BookPreviewStage: React.FC<BookPreviewStageProps> = ({ mode }) => {
  if (mode === 'cover') {
    return <BookCoverArt bookId="answer-faster-stay-human" size="hero" />;
  }

  if (mode === 'spread') {
    return (
      <div className="book-stage relative inline-flex items-center justify-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-10px] left-1/2 h-[18px] w-[86%] -translate-x-1/2 rounded-full bg-[#14150D]/18 blur-[14px]"
        />
        <div
          className="book-object relative grid w-[300px] grid-cols-2 overflow-hidden rounded-[2px] border border-[#14150D]/16 bg-[#F2ECDE] shadow-[0_18px_36px_-18px_rgba(20,21,13,0.4)] sm:w-[376px] md:w-[330px] lg:w-[404px] xl:w-[440px]"
          style={{ aspectRatio: '1.46', transform: 'rotateY(-6deg) rotateX(2deg)' }}
        >
          {/* Center binding gutter shadow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-[26px] -translate-x-1/2 bg-gradient-to-r from-[#14150D]/8 via-[#14150D]/14 to-[#14150D]/8 opacity-75"
          />

          {/* Left page: Chapter 01 opener */}
          <div className="flex flex-col justify-between p-[11%] text-[#14150D]">
            <div>
              <span className="font-sans text-[6.5px] sm:text-[7.5px] font-medium uppercase tracking-[0.24em] text-[#FF4A10]">
                CHAPTER 01
              </span>
              <h3 className="mt-1.5 font-serif text-[20px] sm:text-[25px] font-medium leading-[1.02] text-[#14150D]">
                Attention
              </h3>
              <span aria-hidden="true" className="mt-2.5 block h-[1px] w-7 bg-[#FF4A10]" />
              <p className="mt-3 font-serif text-[8px] sm:text-[9px] italic leading-[1.5] text-[#14150D]/72">
                Routine questions get approved answers. Sensitive messages stay with the owner.
              </p>
            </div>
            <div className="flex items-center justify-between border-t border-[#14150D]/12 pt-2 font-sans text-[6px] uppercase tracking-[0.18em] text-[#14150D]/52">
              <span>ANSWER FASTER</span>
              <span className="tabular-nums">12</span>
            </div>
          </div>

          {/* Right page: Structured editorial system page */}
          <div className="flex flex-col justify-between bg-[#14150D]/[0.03] p-[11%] text-[#14150D]">
            <div>
              <span className="font-sans text-[6px] sm:text-[7px] uppercase tracking-[0.22em] text-[#14150D]/58">
                THE TRIAGE SYSTEM
              </span>
              <div className="mt-3 flex flex-col gap-2.5">
                {[
                  { num: '01', label: 'Answer', rule: 'Approved routine replies' },
                  { num: '02', label: 'Draft', rule: 'AI drafts, owner approves' },
                  { num: '03', label: 'Escalate', rule: 'Human decides sensitive cases' },
                ].map((row) => (
                  <div key={row.num} className="border-b border-[#14150D]/12 pb-2">
                    <div className="flex items-center gap-1.5">
                      <span className="font-serif text-[8px] text-[#FF4A10] tabular-nums">
                        {row.num}
                      </span>
                      <span className="font-sans text-[7px] sm:text-[7.5px] font-medium text-[#14150D]">
                        {row.label}
                      </span>
                    </div>
                    <p className="mt-0.5 pl-4 font-sans text-[6px] sm:text-[6.5px] text-[#14150D]/62">
                      {row.rule}
                    </p>
                  </div>
                ))}
              </div>
              {/* Tiny schematic ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 120 44"
                className="mt-3 h-auto w-full opacity-80"
                fill="none"
              >
                <line x1="0" y1="22" x2="120" y2="22" stroke="#14150D" strokeOpacity="0.16" strokeWidth="0.7" />
                <circle cx="60" cy="22" r="15" stroke="#163B33" strokeOpacity="0.34" strokeWidth="0.8" />
                <ellipse
                  cx="60"
                  cy="22"
                  rx="36"
                  ry="10"
                  transform="rotate(-14 60 22)"
                  stroke="#FF4A10"
                  strokeOpacity="0.6"
                  strokeWidth="0.8"
                />
                <circle cx="88" cy="14" r="2.2" fill="#FF4A10" />
              </svg>
            </div>
            <div className="flex items-center justify-between border-t border-[#14150D]/12 pt-2 font-sans text-[6px] uppercase tracking-[0.18em] text-[#14150D]/52">
              <span className="tabular-nums">13</span>
              <span>ORVIA PRESS</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Back Cover 3D preview
  return (
    <div className="book-stage relative inline-flex items-center justify-center">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10px] left-1/2 h-[20px] w-[78%] -translate-x-1/2 rounded-full bg-[#14150D]/20 blur-[14px]"
      />
      <div
        className="book-object relative aspect-[0.72] w-[198px] sm:w-[228px] md:w-[224px] lg:w-[260px] xl:w-[286px]"
        style={{ transform: 'rotateY(-16deg) rotateX(2deg)' }}
      >
        {/* Right-hand spine edge hinged at x=W swinging into -Z */}
        <div
          aria-hidden="true"
          className="absolute inset-y-0 right-0 origin-right bg-[#163B33]"
          style={{ width: '24px', transform: 'rotateY(-90deg)', backfaceVisibility: 'hidden' }}
        >
          <div className="h-full w-full bg-gradient-to-l from-[#14150D]/22 via-transparent to-[#14150D]/12" />
        </div>

        {/* Left page block slice swinging into -Z */}
        <div
          aria-hidden="true"
          className="absolute inset-y-[2px] left-0 origin-left bg-[#F2ECDE]"
          style={{
            width: '16px',
            transform: 'rotateY(90deg)',
            backfaceVisibility: 'hidden',
            backgroundImage:
              'repeating-linear-gradient(to left, rgba(20,21,13,0.10) 0px, rgba(20,21,13,0.10) 1px, transparent 1px, transparent 2px)',
          }}
        />

        {/* Back cover face */}
        <div
          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2px] border border-[#14150D]/14 bg-[#F2ECDE] p-[12%] text-[#14150D]"
          style={{ backfaceVisibility: 'hidden', transform: 'translateZ(0.5px)' }}
        >
          {/* Subtle back orbital arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 240 330"
            className="pointer-events-none absolute inset-0 h-full w-full"
            fill="none"
          >
            <circle cx="120" cy="145" r="78" stroke="#163B33" strokeOpacity="0.16" strokeWidth="0.9" />
            <ellipse
              cx="120"
              cy="145"
              rx="105"
              ry="34"
              transform="rotate(-22 120 145)"
              stroke="#FF4A10"
              strokeOpacity="0.45"
              strokeWidth="0.9"
            />
            <circle cx="182" cy="112" r="3.4" fill="#FF4A10" />
          </svg>

          <div className="relative z-10 flex items-center justify-between font-sans text-[7px] uppercase tracking-[0.22em] text-[#14150D]/62">
            <span>SYSTEMS</span>
            <span>VOL. 01</span>
          </div>

          <div className="relative z-10 my-auto py-4 text-center">
            <p className="font-serif text-[14px] sm:text-[16px] italic leading-[1.45] text-[#14150D]">
              “Focus is not about doing more. It is about choosing what matters — and protecting it,
              every day.”
            </p>
            <span aria-hidden="true" className="mx-auto mt-4 block h-[1px] w-10 bg-[#FF4A10]" />
            <p className="mt-4 font-sans text-[7.5px] sm:text-[8px] leading-[1.6] text-[#14150D]/74">
              Six concise chapters and three working systems for attention, environment, and calm,
              repeatable output.
            </p>
          </div>

          <div className="relative z-10 flex items-end justify-between border-t border-[#14150D]/14 pt-3">
            <BrandMark tone="light" className="origin-bottom-left scale-[0.58]" />
            <div className="flex flex-col items-end gap-1 font-sans text-[6px] uppercase tracking-[0.2em] text-[#14150D]/58">
              <span>PDF + EPUB</span>
              <span className="tabular-nums">148 PAGES</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ThumbnailTileProps {
  mode: BookPreviewMode;
  label: string;
  active: boolean;
  onSelect: (mode: BookPreviewMode) => void;
}

/**
 * Miniature preview card beneath the main book stage matching Page 5 of ORVIA_PRESS_Design_Book.pdf.
 */
export const BookThumbnailTile: React.FC<ThumbnailTileProps> = ({
  mode,
  label,
  active,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={() => onSelect(mode)}
      aria-pressed={active}
      className="group flex flex-col items-center gap-2.5 text-center focus-visible:outline-offset-4"
    >
      <div
        className={`relative flex aspect-[1.08] w-full items-center justify-center overflow-hidden rounded-[2px] border p-2.5 transition-all duration-200 ${
          active
            ? 'border-[#FF4A10] bg-[#F2ECDE] shadow-[0_8px_20px_-14px_rgba(20,21,13,0.35)]'
            : 'border-[#14150D]/14 bg-[#14150D]/[0.03] hover:border-[#14150D]/38'
        }`}
      >
        {mode === 'cover' && (
          <div className="relative flex h-[86%] aspect-[0.72] flex-col justify-between overflow-hidden rounded-[1px] border border-[#14150D]/16 bg-[#F2ECDE] p-2 text-left shadow-sm">
            <div
              className="uppercase leading-[0.86] tracking-[-0.02em]"
              style={{ fontFamily: 'var(--font-cover)' }}
            >
              <img src={ANSWER_FASTER_COVER} alt="" className="h-full w-full object-contain" />
            </div>
            <svg
              aria-hidden="true"
              viewBox="0 0 60 32"
              className="h-auto w-full opacity-40"
              fill="none"
            >
              <circle cx="44" cy="14" r="11" stroke="#163B33" strokeWidth="0.6" strokeOpacity="0.4" />
              <circle cx="44" cy="14" r="6" stroke="#14150D" strokeWidth="0.6" strokeOpacity="0.45" />
              <circle cx="44" cy="14" r="0.8" fill="#14150D" fillOpacity="0.45" />
              <circle cx="51" cy="9" r="1.5" fill="#FF4A10" />
            </svg>
          </div>
        )}

        {mode === 'spread' && (
          <div className="relative grid h-[64%] w-[92%] grid-cols-2 overflow-hidden rounded-[1px] border border-[#14150D]/16 bg-[#F2ECDE] shadow-sm">
            <div className="flex flex-col gap-1 border-r border-[#14150D]/12 p-1.5">
              <div className="h-[2px] w-4 bg-[#FF4A10]" />
              <div className="mt-1 h-[2px] w-full bg-[#14150D]/25" />
              <div className="h-[2px] w-4/5 bg-[#14150D]/18" />
              <div className="h-[2px] w-3/4 bg-[#14150D]/18" />
            </div>
            <div className="flex flex-col gap-1 bg-[#14150D]/[0.03] p-1.5">
              <div className="h-[2px] w-3/5 bg-[#14150D]/25" />
              <div className="h-[2px] w-full bg-[#14150D]/15" />
              <div className="mt-auto mx-auto h-4 w-4 rounded-full border border-[#FF4A10]/65" />
            </div>
          </div>
        )}

        {mode === 'back' && (
          <div className="relative flex h-[86%] aspect-[0.72] flex-col items-center justify-between overflow-hidden rounded-[1px] border border-[#14150D]/16 bg-[#F2ECDE] p-2 shadow-sm">
            <div className="h-[1.5px] w-5 bg-[#14150D]/25" />
            <svg aria-hidden="true" viewBox="0 0 40 24" className="h-5 w-8" fill="none">
              <ellipse
                cx="20"
                cy="12"
                rx="16"
                ry="6"
                transform="rotate(-20 20 12)"
                stroke="#FF4A10"
                strokeWidth="0.9"
              />
              <circle cx="31" cy="8" r="1.8" fill="#FF4A10" />
            </svg>
            <div className="flex w-full flex-col gap-[2px] items-center">
              <div className="h-[1.5px] w-4/5 bg-[#14150D]/20" />
              <div className="h-[1.5px] w-3/5 bg-[#14150D]/15" />
            </div>
          </div>
        )}
      </div>

      <span
        className={`font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] transition-colors ${
          active ? 'text-[#14150D]' : 'text-[#14150D]/60 group-hover:text-[#14150D]'
        }`}
      >
        {label}
      </span>
    </button>
  );
};
