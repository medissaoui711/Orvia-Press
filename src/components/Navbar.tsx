import React, { useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/homepage';
import { BrandMark } from './BrandMark';

interface NavbarProps {
  activeView?: 'home' | 'catalog' | 'book' | 'checkout' | 'library' | 'about';
  onNavigate?: (href: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeView = 'home', onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMenuOpen(false);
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
    <header className="sticky top-0 z-40 border-b border-[#0A1F44]/10 bg-[#FAF6EE]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
        {/* Left: Brand Logo — always returns to Homepage */}
        <a
          href="#/"
          onClick={(e) => {
            if (onNavigate) {
              e.preventDefault();
              setMenuOpen(false);
              onNavigate('#/');
            }
          }}
          aria-label="Orvia Press Home"
          className="shrink-0 whitespace-nowrap py-1 focus-visible:rounded-sm"
        >
          <BrandMark />
        </a>

        {/* Right group on desktop: Nav links + Primary Navy CTA */}
        <div className="hidden items-center gap-9 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-8">
            {NAV_LINKS.map((item) => {
              const isCurrent =
                (activeView === 'catalog' && item.href === '#/books') ||
                (activeView === 'book' && item.label === 'Books') ||
                (activeView === 'library' && item.href === '#/library') ||
                (activeView === 'about' && item.href === '#/about');
              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`relative whitespace-nowrap shrink-0 text-[13.5px] font-medium transition-colors duration-200 hover:text-[#0A1F44] after:absolute after:bottom-[-4px] after:left-0 after:h-[1px] after:bg-[#D99A26] after:transition-all after:duration-200 hover:after:w-full ${
                    isCurrent
                      ? 'text-[#0A1F44] after:w-full'
                      : 'text-[#0A1F44]/85 after:w-0'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <a
            href="#/books"
            onClick={(e) => handleLinkClick(e, '#/books')}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0A1F44] px-5 py-2.5 text-[13px] font-medium text-[#FAF6EE] transition-colors duration-200 hover:bg-[#071734]"
          >
            <span>Browse the Library</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#0A1F44]/15 text-[#0A1F44] transition-colors hover:bg-[#0A1F44]/5 md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" strokeWidth={1.6} />
          ) : (
            <Menu className="h-5 w-5" strokeWidth={1.6} />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#0A1F44]/10 bg-[#FAF6EE] px-5 py-6 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-[44px] items-center border-b border-[#0A1F44]/8 text-[15px] font-medium text-[#0A1F44] transition-colors hover:text-[#8F600B]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5">
            <a
              href="#/books"
              onClick={(e) => handleLinkClick(e, '#/books')}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0A1F44] px-6 py-3 text-[13.5px] font-medium text-[#FAF6EE] transition-colors hover:bg-[#071734]"
            >
              <span>Browse the Library</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
