import React, { useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  CATALOG_BOOKS,
  CATALOG_CATEGORIES,
  type BookCategory,
} from '../data/books';
import { BookCoverArt } from './BookCoverArt';
import { CrosshairMark } from './BrandMark';
import { Reveal } from './Reveal';

type SortOption = 'latest' | 'price-asc' | 'price-desc';

interface CatalogPageProps {
  onOpenBook: (href: string) => void;
}

/**
 * Decorative right-side orbital motif for the Catalog hero header.
 */
const CatalogHeroOrbit: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 540 310"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    <circle cx="320" cy="145" r="145" stroke="#0A1F44" strokeOpacity="0.06" strokeWidth="0.85" />
    <ellipse
      cx="275"
      cy="155"
      rx="225"
      ry="72"
      transform="rotate(-22 275 155)"
      stroke="#0A1F44"
      strokeOpacity="0.34"
      strokeWidth="0.9"
    />
    <ellipse
      cx="275"
      cy="155"
      rx="202"
      ry="56"
      transform="rotate(-22 275 155)"
      stroke="#D99A26"
      strokeOpacity="0.56"
      strokeWidth="0.95"
    />
    <circle cx="436" cy="56" r="11" fill="#D99A26" />
    <circle cx="192" cy="242" r="3.6" fill="#0A1F44" />
    <path d="M235 144V158M228 151H242" stroke="#0A1F44" strokeOpacity="0.22" strokeWidth="0.8" />
  </svg>
);

/**
 * Whisper-light background orbital arc inside each catalog card frame (always strictly behind the book cover).
 */
const CardFrameOrbit: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 260 280"
    className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    fill="none"
  >
    <ellipse
      cx="148"
      cy="148"
      rx="150"
      ry="52"
      transform="rotate(-32 148 148)"
      stroke="#0A1F44"
      strokeOpacity="0.09"
      strokeWidth="0.85"
    />
    <ellipse
      cx="138"
      cy="152"
      rx="128"
      ry="40"
      transform="rotate(-26 138 152)"
      stroke="#D99A26"
      strokeOpacity="0.24"
      strokeWidth="0.8"
    />
  </svg>
);

export const CatalogPage: React.FC<CatalogPageProps> = ({ onOpenBook }) => {
  const [selectedCategory, setSelectedCategory] = useState<'All Books' | BookCategory>('All Books');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('latest');
  const filterBarRef = useRef<HTMLDivElement>(null);

  const filteredBooks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const list = CATALOG_BOOKS.filter((book) => {
      const matchesCategory =
        selectedCategory === 'All Books' || book.category === selectedCategory;

      const matchesQuery =
        !query ||
        book.title.toLowerCase().includes(query) ||
        book.subtitle.toLowerCase().includes(query) ||
        book.category.toLowerCase().includes(query) ||
        book.keywords.some((kw) => kw.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.priceAmount - b.priceAmount);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.priceAmount - a.priceAmount);
    } else {
      sorted.sort((a, b) => b.releaseOrder - a.releaseOrder);
    }

    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleClearSearch = () => {
    setSearchQuery('');
    setSelectedCategory('All Books');
  };

  const handleBrowseBySystem = () => {
    setSelectedCategory('Systems');
    setSearchQuery('');
    filterBarRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBookClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href === '#') return;
    onOpenBook(href);
  };

  return (
    <div className="bg-[#FAF6EE] text-[#0A1F44]">
      {/* Hero Header */}
      <section aria-labelledby="catalog-title" className="relative overflow-hidden bg-[#FAF6EE]">
        <CrosshairMark className="absolute left-5 top-5 hidden text-[#0A1F44]/16 xl:block" />
        <CrosshairMark className="absolute right-5 top-5 hidden text-[#0A1F44]/16 xl:block" />

        <div className="mx-auto max-w-[1280px] px-5 pt-12 pb-12 sm:px-8 sm:pt-16 sm:pb-14 lg:px-12 lg:pt-16 lg:pb-16">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Heading Block */}
            <div className="lg:col-span-6">
              <div className="mb-5 flex items-center gap-3.5">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#D99A26]" />
                <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#0A1F44]/72">
                  ORVIA PRESS — CATALOG
                </span>
              </div>

              <h1
                id="catalog-title"
                className="font-serif text-[52px] font-medium leading-[0.98] tracking-[-0.02em] text-[#0A1F44] sm:text-[66px] lg:text-[74px]"
              >
                The <em className="font-normal italic">Library</em>
                <span className="text-[#D99A26]">.</span>
              </h1>

              <p className="mt-5 max-w-[42ch] font-sans text-[14.5px] leading-[1.68] text-[#0A1F44]/74 sm:text-[15.5px]">
                Practical systems for creators, founders, and independent professionals — designed
                for clarity, built for output.
              </p>

              {/* Editorial Summary Row */}
              <div className="mt-10 grid max-w-[420px] grid-cols-3 gap-4 border-t border-[#0A1F44]/12 pt-5 sm:gap-6">
                <div className="flex flex-col gap-1 border-r border-[#0A1F44]/10 pr-3">
                  <span className="font-serif text-[19px] font-medium leading-none tabular-nums text-[#8F600B]">
                    01
                  </span>
                  <span className="font-sans text-[10.5px] text-[#0A1F44]/68">Real release</span>
                </div>
                <div className="flex flex-col gap-1 border-r border-[#0A1F44]/10 pr-3">
                  <span className="font-serif text-[19px] font-medium leading-none tabular-nums text-[#8F600B]">
                    05
                  </span>
                  <span className="font-sans text-[10.5px] text-[#0A1F44]/68">Categories</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="font-serif text-[19px] font-medium leading-none tabular-nums text-[#8F600B]">
                    100%
                  </span>
                  <span className="font-sans text-[10.5px] text-[#0A1F44]/68">
                    Digitally published
                  </span>
                </div>
              </div>
            </div>

            {/* Right Orbital Visual & Note */}
            <div className="relative flex flex-col items-end justify-center lg:col-span-6">
              <div className="relative w-full max-w-[480px] sm:max-w-[540px]">
                <CatalogHeroOrbit className="h-auto w-full" />
              </div>
              <div className="mt-2 text-right font-sans">
                <p className="text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/72">
                  ONE REAL RELEASE,
                  <br />
                  A ROADMAP AFTER IT
                </p>
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-[1px] w-6 bg-[#D99A26]"
                />
                <p className="mt-1.5 text-[11px] text-[#0A1F44]/62">Roadmap titles enter production only after demand analysis.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters, Search & Sort Toolbar */}
      <section
        aria-label="Filter and search catalog"
        ref={filterBarRef}
        className="scroll-mt-20 border-t border-[#0A1F44]/10 bg-[#FAF6EE]"
      >
        <div className="mx-auto max-w-[1280px] px-5 pt-9 pb-16 sm:px-8 sm:pt-10 sm:pb-24 lg:px-12">
          {/* Controls Row */}
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            {/* Category Filter Pills */}
            <div
              role="group"
              aria-label="Book categories"
              className="flex flex-wrap items-center gap-2"
            >
              {CATALOG_CATEGORIES.map((category) => {
                const isActive = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={isActive}
                    className={`min-h-[38px] whitespace-nowrap rounded-full px-4 py-1.5 font-sans text-[12px] font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-[#0A1F44] text-[#FAF6EE]'
                        : 'border border-[#0A1F44]/22 bg-transparent text-[#0A1F44]/85 hover:border-[#0A1F44] hover:text-[#0A1F44]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            {/* Live Search Field */}
            <div className="relative w-full lg:w-[270px]">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#0A1F44]/48"
                strokeWidth={1.7}
                aria-hidden="true"
              />
              <label htmlFor="catalog-search" className="sr-only">
                Search titles, topics
              </label>
              <input
                id="catalog-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search titles, topics..."
                className="h-[40px] w-full rounded-full border border-[#0A1F44]/18 bg-[#FDFBF6] pl-9 pr-9 font-sans text-[12.5px] text-[#0A1F44] placeholder:text-[#0A1F44]/45 transition-colors focus:border-[#0A1F44]/55 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-[#0A1F44]/55 transition-colors hover:bg-[#0A1F44]/8 hover:text-[#0A1F44]"
                >
                  <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                </button>
              )}
            </div>
          </div>

          {/* Count & Sort Row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#0A1F44]/10 pb-4">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] tabular-nums text-[#0A1F44]/58">
              SHOWING {filteredBooks.length} OF {CATALOG_BOOKS.length} TITLES
            </p>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort"
                className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/58"
              >
                SORT:
              </label>
              <select
                id="catalog-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="cursor-pointer bg-transparent pr-1 font-sans text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#0A1F44] focus:outline-none"
              >
                <option value="latest">Latest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Catalog Grid (2 columns on mobile, 3 on desktop) OR Calm Empty State */}
          {filteredBooks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 88 88"
                className="mb-6 h-16 w-16 text-[#0A1F44]"
                fill="none"
              >
                <circle cx="44" cy="44" r="34" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.9" />
                <ellipse
                  cx="44"
                  cy="44"
                  rx="36"
                  ry="14"
                  transform="rotate(-24 44 44)"
                  stroke="#D99A26"
                  strokeOpacity="0.55"
                  strokeWidth="0.9"
                />
                <circle cx="67" cy="30" r="3" fill="#D99A26" />
              </svg>
              <h2 className="font-serif text-[28px] font-medium text-[#0A1F44] sm:text-[32px]">
                No titles match your search.
              </h2>
              <p className="mt-2 max-w-[38ch] font-sans text-[13.5px] leading-[1.6] text-[#0A1F44]/68">
                Try a different title or return to all categories in the catalog.
              </p>
              <button
                type="button"
                onClick={handleClearSearch}
                className="mt-7 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-[#0A1F44]/28 px-6 py-2.5 font-sans text-[12.5px] font-medium text-[#0A1F44] transition-colors hover:border-[#0A1F44] hover:bg-[#0A1F44] hover:text-[#FAF6EE]"
              >
                <span>Clear search</span>
              </button>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-9 sm:gap-x-7 sm:gap-y-12 lg:grid-cols-3 lg:gap-x-9 lg:gap-y-14">
              {filteredBooks.map((book, idx) => (
                <Reveal key={book.id} delayMs={Math.min(idx * 50, 220)}>
                  <article className="book-card-trigger group flex h-full flex-col">
                    {/* Framed ivory book pedestal with orbit strictly behind cover */}
                    <a
                      href={book.href}
                      onClick={(e) => handleBookClick(e, book.href)}
                      aria-label={book.title}
                      className="relative isolate flex aspect-[0.94] w-full items-center justify-center overflow-hidden rounded-[2px] border border-[#0A1F44]/8 bg-[#F5F0E5]/85 p-3 sm:p-6 focus-visible:outline-offset-2"
                    >
                      <CardFrameOrbit />
                      <div className="relative z-20 flex items-center justify-center">
                        <BookCoverArt bookId={book.id} size="catalog" />
                      </div>
                    </a>

                    {/* Card Details */}
                    <div className="flex flex-1 flex-col pt-4">
                      <span className="font-sans text-[9px] font-medium uppercase tracking-[0.22em] text-[#8F600B] sm:text-[9.5px]">
                        {book.category} · {book.statusLabel}
                      </span>

                      <h2 className="mt-1 font-serif text-[18px] font-medium leading-[1.16] text-[#0A1F44] sm:text-[23px] lg:text-[25px]">
                        <a
                          href={book.href}
                          onClick={(e) => handleBookClick(e, book.href)}
                          className="transition-colors hover:text-[#071734]"
                        >
                          {book.title}
                        </a>
                      </h2>

                      <p className="mt-1 font-sans text-[11px] leading-[1.48] text-[#0A1F44]/68 sm:text-[12px]">
                        {book.subtitle}
                      </p>

                      {/* Price & Arrow Button */}
                      <div className="mt-auto flex items-center justify-between pt-3.5 sm:pt-4">
                        <span className="font-sans text-[12.5px] font-medium tabular-nums text-[#0A1F44] sm:text-[13.5px]">
                          <span aria-hidden="true" className="mr-1.5 text-[#0A1F44]/35">
                            —
                          </span>
                          {book.price || book.statusLabel}
                        </span>

                        <a
                          href={book.href}
                          onClick={(e) => handleBookClick(e, book.href)}
                          aria-label={`Open ${book.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#0A1F44]/22 text-[#0A1F44] transition-all duration-200 hover:border-[#0A1F44] hover:bg-[#0A1F44] hover:text-[#FAF6EE] sm:h-9 sm:w-9"
                        >
                          <ArrowRight
                            className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 sm:h-3.5 sm:w-3.5"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                        </a>
                      </div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          {/* Quiet Closing Prompt matching reference */}
          <div className="mt-16 flex flex-col items-center border-t border-[#0A1F44]/10 pt-10 text-center sm:mt-20">
            <span className="font-sans text-[9.5px] font-medium uppercase tracking-[0.26em] text-[#0A1F44]/60">
              CAN’T DECIDE WHERE TO START?
            </span>
            <button
              type="button"
              onClick={handleBrowseBySystem}
              className="mt-4 inline-flex min-h-[42px] items-center gap-2.5 rounded-full border border-[#0A1F44]/28 px-6 py-2.5 font-sans text-[12.5px] font-medium text-[#0A1F44] transition-colors hover:border-[#0A1F44] hover:bg-[#0A1F44] hover:text-[#FAF6EE]"
            >
              <span>Browse by System</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
