import React from 'react';
import { ArrowRight } from 'lucide-react';
import { FOOTER_COLUMNS } from '../data/homepage';
import { BrandMark, CrosshairMark } from './BrandMark';
import { FooterOrbitAccent } from './OrbitMotifs';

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
    <footer className="relative overflow-hidden border-t border-[#0A1F44]/10 bg-[#FAF6EE]">
      {/* Subtle sweeping orbital accent at bottom right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 bottom-[-14px] w-[240px] opacity-85 sm:w-[270px]"
      >
        <FooterOrbitAccent className="h-auto w-full" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 pt-16 pb-8 sm:px-8 lg:px-12 lg:pt-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <a
              href="#/"
              onClick={(e) => handleLinkClick(e, '#/')}
              aria-label="Orvia Press Home"
              className="inline-block"
            >
              <BrandMark />
            </a>

            <p className="mt-5 max-w-[30ch] font-sans text-[12.5px] leading-[1.65] text-[#0A1F44]/72">
              Premium digital publishing for creators, founders, and independent professionals.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex flex-wrap items-center gap-5 text-[11.5px] text-[#0A1F44]/72">
              <a
                href="#"
                onClick={(e) => handleLinkClick(e, '#')}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A1F44]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>

              <a
                href="#"
                onClick={(e) => handleLinkClick(e, '#')}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-[#0A1F44]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2.5" />
                  <path d="M8 10.5V16M8 8V8.01M12 16V12.8C12 11.4 13 10.5 14.3 10.5C15.5 10.5 16 11.3 16 12.6V16" />
                </svg>
                <span>LinkedIn</span>
              </a>

              <a
                href="#"
                onClick={(e) => handleLinkClick(e, '#')}
                aria-label="X"
                className="inline-flex items-center transition-colors hover:text-[#0A1F44]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M4 4L20 20M20 4L4 20" />
                </svg>
              </a>
            </div>
          </div>

          {/* 3 Link Columns */}
          <div className="grid grid-cols-3 gap-6 sm:col-span-2 lg:col-span-5 lg:gap-8">
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.heading}>
                <h3 className="font-sans text-[12px] font-medium text-[#0A1F44]">
                  {column.heading}
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        onClick={(e) => handleLinkClick(e, link.href)}
                        className="font-sans text-[12px] text-[#0A1F44]/68 transition-colors hover:text-[#0A1F44]"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Right Editorial Pillars & Established Stamp */}
          <div className="flex flex-col items-start justify-center border-t border-[#0A1F44]/10 pt-8 sm:col-span-2 lg:col-span-3 lg:items-center lg:border-t-0 lg:pt-0 lg:text-center">
            <div className="flex flex-col items-start gap-2 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/82 lg:items-center">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-[#D99A26]" />
                <span>CONCENTRATION</span>
                <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-[#D99A26]" />
              </div>
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-[#D99A26]" />
                <span>CLARITY</span>
                <span aria-hidden="true" className="h-[4px] w-[4px] rounded-full bg-[#D99A26]" />
                <span>OUTPUT</span>
              </div>
            </div>

            <div className="mt-6 flex w-full max-w-[240px] flex-col gap-3 border-t border-[#0A1F44]/12 pt-5">
              <a
                href="#philosophy"
                onClick={(e) => handleLinkClick(e, '#philosophy')}
                className="inline-flex items-center gap-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.2em] text-[#0A1F44]/72 transition-colors hover:text-[#0A1F44] lg:justify-center"
              >
                <span>EST. 2026</span>
                <span aria-hidden="true" className="text-[#0A1F44]/35">
                  —
                </span>
                <span>INDEPENDENT PUBLISHING</span>
                <ArrowRight className="h-3 w-3 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[#0A1F44]/10 pt-6 font-sans text-[11px] text-[#0A1F44]/64 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Orvia Press — Published Digitally.</p>
          <p className="sm:text-center">Designed for clarity.</p>
          <div className="flex items-center gap-3 sm:justify-end">
            <span>Made with intention.</span>
            <CrosshairMark className="text-[#0A1F44]/40" />
          </div>
        </div>
      </div>
    </footer>
  );
};
