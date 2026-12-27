import React from 'react';
import { FOOTER_COLUMNS } from '../data/homepage';
import { BrandMark } from './BrandMark';

interface FooterProps {
  onNavigate?: (href: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href === '#') {
      event.preventDefault();
      return;
    }
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <footer className="relative bg-[#14150D] text-[#F2ECDE]">
      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-9 sm:px-8 sm:pt-16 sm:pb-10 lg:px-12 lg:pt-20">
        {/* Top Block: Unclipped BrandMark + Verbatim Description */}
        <div>
          <a
            href="#/"
            onClick={(e) => handleLinkClick(e, '#/')}
            aria-label="Orvia Press Home"
            className="inline-block overflow-visible"
          >
            <BrandMark tone="dark" size="footer" />
          </a>

          <p className="mt-6 max-w-[52ch] font-sans text-[14px] leading-[1.65] text-[#F2ECDE]/82">
            Independent digital publishing for professionals
            <br className="hidden sm:inline" /> and solopreneurs. One book a month.
          </p>
        </div>

        {/* Middle Block: 3 Honest Link Columns */}
        <div className="mt-12 grid grid-cols-2 gap-x-8 gap-y-10 sm:mt-14 sm:grid-cols-3 lg:gap-x-12">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.heading}>
              <h3 className="font-sans text-[13.5px] font-medium text-[#D6E44A]">
                {column.heading}
              </h3>
              <ul className="mt-4 flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => handleLinkClick(e, link.href)}
                      className="font-sans text-[13.5px] text-[#F2ECDE]/90 transition-colors hover:text-[#FF4A10]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Values Row & Established Line */}
        <div className="mt-12 border-t border-[#F2ECDE]/18 pt-7 sm:mt-14">
          <p className="flex flex-nowrap items-center gap-2.5 whitespace-nowrap font-sans text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F2ECDE] sm:gap-3.5 sm:text-[12px] sm:tracking-[0.2em]">
            <span>CONCENTRATION</span>
            <span aria-hidden="true" className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#FF4A10]" />
            <span>CLARITY</span>
            <span aria-hidden="true" className="h-[5px] w-[5px] shrink-0 rounded-full bg-[#FF4A10]" />
            <span>OUTPUT</span>
          </p>

          <p className="mt-4 whitespace-nowrap font-sans text-[10px] font-medium uppercase tracking-[0.16em] text-[#F2ECDE]/65 sm:text-[11px] sm:tracking-[0.2em]">
            EST. 2026 — INDEPENDENT PUBLISHING
          </p>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-7 flex flex-col gap-2 border-t border-[#F2ECDE]/18 pt-6 font-sans text-[12px] text-[#F2ECDE]/68 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ORVIA PRESS — Published digitally.</p>
          <p>Made with intention.</p>
        </div>
      </div>
    </footer>
  );
};
