import React from 'react';
import { PRINCIPLES } from '../data/homepage';
import { PrincipleIcon } from './OrbitMotifs';
import { Reveal } from './Reveal';

export const PrinciplesSection: React.FC = () => {
  return (
    <section
      id="principles"
      aria-labelledby="principles-heading"
      className="relative bg-[#163B33] py-16 text-[#F2ECDE] sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Centered Eyebrow Divider */}
        <div className="mb-12 flex items-center justify-center gap-5 sm:mb-16">
          <span aria-hidden="true" className="h-[1px] flex-1 bg-[#F2ECDE]/16" />
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[1px] w-4 bg-[#D6E44A]" />
            <h2
              id="principles-heading"
              className="whitespace-nowrap font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#D6E44A]"
            >
              OUR PRINCIPLES
            </h2>
            <span aria-hidden="true" className="h-[1px] w-4 bg-[#D6E44A]" />
          </div>
          <span aria-hidden="true" className="h-[1px] flex-1 bg-[#F2ECDE]/16" />
        </div>

        {/* 3 Columns separated by thin vertical hairlines on desktop */}
        <div className="grid grid-cols-1 divide-y divide-[#F2ECDE]/16 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PRINCIPLES.map((item, idx) => (
            <Reveal
              key={item.number}
              delayMs={idx * 90}
              className="flex flex-col items-center px-6 py-10 text-center first:pt-2 last:pb-2 md:px-10 md:py-4 lg:px-14"
            >
              <div className="mb-7 flex h-[108px] items-center justify-center">
                <PrincipleIcon type={item.icon} />
              </div>

              <span className="font-serif text-[26px] font-normal tabular-nums leading-none text-[#D6E44A]">
                {item.number}
              </span>

              <h3 className="mt-3 font-serif text-[28px] font-medium leading-[1.08] tracking-[-0.01em] text-[#F2ECDE] sm:text-[31px]">
                {item.titleLine1}
                <br />
                {item.titleLine2}
              </h3>

              <p className="mt-4 max-w-[29ch] font-sans text-[13px] leading-[1.68] text-[#F2ECDE]/78 sm:text-[13.5px]">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};
