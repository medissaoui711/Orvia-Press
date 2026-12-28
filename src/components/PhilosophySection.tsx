import React from 'react';
import { PHILOSOPHY_PILLARS } from '../data/homepage';
import { PhilosophyOrbitBg } from './OrbitMotifs';
import { Reveal } from './Reveal';

export const PhilosophySection: React.FC = () => {
  return (
    <section
      id="philosophy"
      aria-labelledby="philosophy-heading"
      className="relative overflow-hidden bg-[#163B33] text-[#F2ECDE]"
    >
      {/* Large sweeping orbital motif on the right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-[220px] top-1/2 w-[560px] -translate-y-1/2 opacity-80 sm:-right-[160px] sm:w-[680px] lg:-right-[80px] lg:w-[740px]"
      >
        <PhilosophyOrbitBg className="h-auto w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-end">
          {/* Left Editorial Column */}
          <Reveal className="lg:col-span-8">
            <div className="mb-7 flex items-center gap-3.5">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#D6E44A]" />
              <h2
                id="philosophy-heading"
                className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#D6E44A]"
              >
                OUR PHILOSOPHY
              </h2>
            </div>

            <blockquote className="max-w-[19ch] font-serif text-[34px] font-normal leading-[1.12] tracking-[-0.01em] text-[#F2ECDE] sm:text-[46px] lg:text-[54px]">
              “We believe the most meaningful work is built by{' '}
              <em className="italic text-[#D6E44A]">one person,</em> with intention.”
            </blockquote>

            <p className="mt-7 max-w-[52ch] font-sans text-[14px] leading-[1.72] text-[#F2ECDE]/80 sm:text-[15px]">
              Orvia Press is an independent publishing house for the modern solo professional. We
              create books that are not just read, but lived with — systems for attention,
              independence, and calm ambition.
            </p>

            {/* Hairline divider + 3 pillars */}
            <div className="mt-12 grid max-w-[540px] grid-cols-1 gap-6 border-t border-[#F2ECDE]/16 pt-7 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#F2ECDE]/16">
              {PHILOSOPHY_PILLARS.map((pillar, index) => (
                <div
                  key={pillar.label}
                  className={`flex flex-col gap-2 ${
                    index === 0 ? 'sm:pr-6' : index === 1 ? 'sm:px-6' : 'sm:pl-6'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-[5px] w-[5px] rounded-full bg-[#D6E44A]"
                  />
                  <span className="mt-0.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#F2ECDE]/90">
                    {pillar.label}
                  </span>
                  <span className="whitespace-pre-line font-sans text-[15px] leading-[1.5] text-[#F2ECDE]/72">
                    {pillar.description}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Right bottom editorial mark */}
          <Reveal
            delayMs={120}
            className="flex flex-col items-start lg:col-span-4 lg:items-end lg:pb-1 lg:text-right"
          >
            <p className="font-sans text-[12px] leading-[1.55] text-[#F2ECDE]/78">
              Independent publishing
              <br />
              for independent work.
            </p>
            <p className="mt-4 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#D6E44A]">
              EST. 2026
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
