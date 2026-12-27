import React, { useCallback, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import { FEATURED_RELEASE, HERO_MINI_PRINCIPLES } from '../data/homepage';
import { HeroBook3D } from './HeroBook3D';
import { CrosshairMark } from './BrandMark';
import { HeroOrbitBg } from './OrbitMotifs';

interface HeroSectionProps {
  onNavigate?: (href: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const orbitRef = useRef<HTMLDivElement>(null);
  // Orbit rings drift at a different depth than the book (light parallax);
  // their design is unchanged, only the wrapper offset moves a few px.
  const onBookParallax = useCallback((x: number, y: number) => {
    const el = orbitRef.current;
    if (el) {
      el.style.transform = `translate(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${y.toFixed(2)}px))`;
    }
  }, []);

  return (
    <section
      aria-label="Featured editorial introduction"
      className="relative overflow-hidden bg-[#FAF6EE]"
    >
      {/* Subtle outer print registration marks matching reference */}
      <CrosshairMark className="absolute left-5 top-5 hidden text-[#0A1F44]/18 xl:block" />
      <CrosshairMark className="absolute right-5 top-5 hidden text-[#0A1F44]/18 xl:block" />
      <CrosshairMark className="absolute bottom-5 left-5 hidden text-[#0A1F44]/18 xl:block" />
      <CrosshairMark className="absolute bottom-5 right-5 hidden text-[#0A1F44]/18 xl:block" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-10 pb-14 sm:px-8 sm:pt-14 sm:pb-16 lg:px-12 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-8 lg:gap-6">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="md:col-span-6 lg:col-span-5">
            {/* Eyebrow */}
            <div className="mb-5 flex items-center gap-3.5 sm:mb-6">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#D99A26]" />
              <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#0A1F44]/75">
                PREMIUM DIGITAL PUBLISHING
              </span>
            </div>

            {/* Hero Serif Headline */}
            <h1 className="font-serif text-[46px] font-medium leading-[0.98] tracking-[-0.02em] text-[#0A1F44] sm:text-[54px] md:text-[52px] lg:text-[66px] xl:text-[74px]">
              Books for the
              <br />
              <em className="font-normal italic">one-person</em>
              <br />
              advantage<span className="text-[#D99A26]">.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-[38ch] font-sans text-[14.5px] leading-[1.68] text-[#0A1F44]/74 sm:text-[15px] lg:mt-7 lg:text-[15.5px]">
              Practical systems and ideas for creators, founders, and independent professionals
              building meaningful work — on your own terms.
            </p>

            {/* Primary & Secondary Actions */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4 lg:mt-8 lg:gap-x-7">
              <a
                href="#books"
                className="inline-flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-full bg-[#D99A26] px-6 py-3 text-[13px] font-medium text-[#0A1F44] transition-colors duration-200 hover:bg-[#C68A1E]"
              >
                <span>Explore Latest Release</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
              </a>

              <a
                href="#/books"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('#/books');
                  }
                }}
                className="editorial-link whitespace-nowrap text-[13px] font-medium text-[#0A1F44] transition-opacity hover:opacity-80"
              >
                <span>View all books</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>

            {/* Editorial Mini Index Strip (01 / 02 / 03) */}
            <div className="mt-10 grid max-w-[440px] grid-cols-3 gap-4 border-t border-[#0A1F44]/12 pt-5 sm:gap-5 lg:mt-12">
              {HERO_MINI_PRINCIPLES.map((item) => (
                <div key={item.number} className="flex flex-col gap-1.5">
                  <span className="font-serif text-[13px] font-medium tabular-nums text-[#8F600B]">
                    {item.number}
                  </span>
                  <span className="whitespace-pre-line font-sans text-[11px] leading-[1.4] text-[#0A1F44]/70">
                    {item.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: 3D Deep Focus OS Book (with anchored orbit) + Featured Release Metadata */}
          <div className="flex flex-col items-center justify-center gap-8 md:col-span-6 md:gap-7 lg:col-span-7 lg:flex-row lg:items-end lg:justify-end lg:gap-10 xl:gap-12">
            {/* 3D Book + tight anchored orbital rings strictly behind it */}
            <div className="book-card-trigger relative isolate flex items-center justify-center px-6 py-8 sm:px-10 sm:py-10 lg:mb-2 lg:px-8 lg:py-8">
              <div
                ref={orbitRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[410px] opacity-90 sm:w-[490px] md:w-[480px] lg:w-[630px] xl:w-[700px]"
                style={{ transform: 'translate(-50%, -50%)' }}
              >
                <HeroOrbitBg className="orbit-drift h-auto w-full" />
              </div>
              <HeroBook3D onParallax={onBookParallax} />
            </div>

            {/* Featured Release Metadata */}
            <div className="relative z-10 w-full max-w-[230px] text-center lg:mb-6 lg:w-[196px] lg:shrink-0 lg:text-left">
              <p className="font-sans text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/55">
                FIRST REAL RELEASE
              </p>
              <h2 className="mt-2 font-serif text-[26px] font-normal italic leading-[1.1] text-[#0A1F44]">
                {FEATURED_RELEASE.title}
              </h2>
              <p className="mt-2 whitespace-pre-line font-sans text-[12px] leading-[1.55] text-[#0A1F44]/72">
                {FEATURED_RELEASE.subtitle}
              </p>
              <div className="mt-3.5 flex items-center justify-center gap-2 border-b border-[#0A1F44]/12 pb-3.5 font-sans text-[11px] tabular-nums text-[#0A1F44]/68 lg:justify-start">
                <span>
                  {FEATURED_RELEASE.volume} — {FEATURED_RELEASE.year}
                </span>
                <span aria-hidden="true" className="text-[#0A1F44]/30">
                  —
                </span>
                <span className="font-medium text-[#8F600B]">{FEATURED_RELEASE.price}</span>
              </div>
              <a
                href={FEATURED_RELEASE.href}
                className="editorial-link mt-3.5 text-[12px] font-medium text-[#0A1F44] transition-opacity hover:opacity-80"
              >
                <span>Discover the book</span>
                <ArrowRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
