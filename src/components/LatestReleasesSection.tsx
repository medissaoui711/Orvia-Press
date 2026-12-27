import React from 'react';
import { ArrowRight } from 'lucide-react';
import { LATEST_BOOKS } from '../data/homepage';
import { BookCoverArt } from './BookCoverArt';
import { Reveal } from './Reveal';

interface LatestReleasesSectionProps {
  onNavigate?: (href: string) => void;
}

export const LatestReleasesSection: React.FC<LatestReleasesSectionProps> = ({ onNavigate }) => {
  return (
    <section
      id="books"
      aria-labelledby="latest-heading"
      className="relative bg-[#F2ECDE] pt-8 pb-20 sm:pt-12 sm:pb-24 lg:pt-14 lg:pb-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Centered Eyebrow Divider */}
        <div className="mb-14 flex items-center justify-center gap-5 sm:mb-16">
          <span aria-hidden="true" className="h-[1px] flex-1 bg-[#14150D]/12" />
          <h2
            id="latest-heading"
            className="whitespace-nowrap font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]"
          >
            COMING SOON & ROADMAP
          </h2>
          <span aria-hidden="true" className="h-[1px] flex-1 bg-[#14150D]/12" />
        </div>

        {/* 3 Book Cards Grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
          {LATEST_BOOKS.map((book, idx) => (
            <Reveal key={book.id} delayMs={idx * 90}>
              <article className="book-card-trigger group flex h-full flex-col">
                {/* Book display stage */}
                <a
                  href={book.href}
                  onClick={(e) => {
                    if (book.href === '#') e.preventDefault();
                  }}
                  aria-label={`View ${book.title}`}
                  className="relative flex items-center justify-center pt-4 pb-9 focus-visible:outline-offset-4"
                >
                  <BookCoverArt bookId={book.id} size="card" />
                </a>

                {/* Subtle hairline floor rule */}
                <div className="border-t border-[#14150D]/14 pt-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-[25px] font-medium leading-[1.15] text-[#14150D] transition-opacity group-hover:opacity-80">
                        <a
                          href={book.href}
                          onClick={(e) => {
                            if (book.href === '#') e.preventDefault();
                          }}
                        >
                          {book.title}
                        </a>
                      </h3>
                      <p className="mt-1.5 font-sans text-[12.5px] leading-[1.5] text-[#14150D]/68">
                        {book.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Price & Circular Arrow Button */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-sans text-[13.5px] font-medium tabular-nums text-[#14150D]">
                      <span aria-hidden="true" className="mr-2 text-[#14150D]/35">
                        —
                      </span>
                      {book.price}
                    </span>

                    <a
                      href={book.href}
                      onClick={(e) => {
                        if (book.href === '#') e.preventDefault();
                      }}
                      aria-label={`Open ${book.title}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#14150D]/25 text-[#14150D] transition-all duration-200 hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
                    >
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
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

        {/* Centered Footer Link */}
        <div className="mt-16 flex justify-center sm:mt-20">
          <a
            href="#/books"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('#/books');
              }
            }}
            className="editorial-link text-[13.5px] font-medium text-[#FF4A10] transition-opacity hover:opacity-75"
          >
            <span>View all books</span>
            <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};
