import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  FileText,
  RefreshCw,
  Zap,
} from 'lucide-react';
import { DEEP_FOCUS_OS, type BookSpecItem } from '../data/books';
import { BookPreviewStage, BookThumbnailTile, type BookPreviewMode } from './BookPreviewArt';
import { CrosshairMark } from './BrandMark';
import { HeroOrbitBg, PhilosophyOrbitBg } from './OrbitMotifs';
import { Reveal } from './Reveal';
import { openEmbeddedPdf } from './openSample';

interface BookPageProps {
  onBackHome: () => void;
  onOpenCatalog?: () => void;
  onGetBook?: () => void;
}

const PREVIEW_TABS: { mode: BookPreviewMode; label: string }[] = [
  { mode: 'cover', label: 'COVER' },
  { mode: 'spread', label: 'INSIDE SPREAD' },
  { mode: 'back', label: 'BACK COVER' },
];

const SpecIcon: React.FC<{ type: BookSpecItem['icon'] }> = ({ type }) => {
  switch (type) {
    case 'pages':
      return <FileText className="h-4 w-4 text-[#0A1F44]/58" strokeWidth={1.5} aria-hidden="true" />;
    case 'delivery':
      return <Zap className="h-4 w-4 text-[#0A1F44]/58" strokeWidth={1.5} aria-hidden="true" />;
    case 'formats':
      return <BookOpen className="h-4 w-4 text-[#0A1F44]/58" strokeWidth={1.5} aria-hidden="true" />;
    case 'updates':
      return <RefreshCw className="h-4 w-4 text-[#0A1F44]/58" strokeWidth={1.5} aria-hidden="true" />;
  }
};

export const BookPage: React.FC<BookPageProps> = ({ onBackHome, onOpenCatalog, onGetBook }) => {
  const [previewMode, setPreviewMode] = useState<BookPreviewMode>('cover');
  const book = DEEP_FOCUS_OS;

  const leftChapters = book.chapters.slice(0, 6);
  const rightChapters = book.chapters.slice(6);

  const scrollToChapters = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById('inside-the-book');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-[#FAF6EE] text-[#0A1F44]">
      {/* Sections 2–5: Book Hero Showcase & Details */}
      <section aria-labelledby="book-title" className="relative overflow-hidden bg-[#FAF6EE]">
        <CrosshairMark className="absolute left-5 top-5 hidden text-[#0A1F44]/16 xl:block" />
        <CrosshairMark className="absolute right-5 top-5 hidden text-[#0A1F44]/16 xl:block" />

        <div className="mx-auto max-w-[1280px] px-5 pt-7 pb-16 sm:px-8 sm:pt-9 sm:pb-20 lg:px-12 lg:pb-24">
          {/* Working back-to-home breadcrumb matching Page 5 */}
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2.5 sm:mb-10">
            <button
              type="button"
              onClick={onOpenCatalog ?? onBackHome}
              className="inline-flex min-h-[36px] items-center gap-1.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/72 transition-colors hover:text-[#0A1F44]"
            >
              <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              <span>BOOKS</span>
            </button>
            <span aria-hidden="true" className="text-[10px] text-[#0A1F44]/28">
              /
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] text-[#0A1F44]/55">
              {book.category}
            </span>
            <span aria-hidden="true" className="text-[10px] text-[#0A1F44]/28">
              /
            </span>
            <span className="font-sans text-[10px] uppercase tracking-[0.22em] tabular-nums text-[#0A1F44]/55">
              {book.volume} — {book.year}
            </span>
          </nav>

          {/* Main 2-column split: Book Left + Info Right */}
          <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-10 lg:gap-12">
            {/* Left Column: 3D Book + Anchored Orbit + 3 Interactive Thumbnails */}
            <div className="flex flex-col items-center md:col-span-6 lg:col-span-6">
              <div className="book-card-trigger relative isolate flex min-h-[340px] w-full items-center justify-center px-6 py-10 sm:min-h-[390px] sm:py-12 lg:min-h-[450px]">
                {/* Orbit anchored strictly behind the book container */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[410px] -translate-x-1/2 -translate-y-1/2 opacity-90 sm:w-[490px] md:w-[470px] lg:w-[620px] xl:w-[690px]"
                >
                  <HeroOrbitBg className="orbit-drift h-auto w-full" />
                </div>

                <div
                  className="relative z-20 flex items-center justify-center"
                  style={{ transform: 'translateZ(0)' }}
                >
                  <BookPreviewStage mode={previewMode} />
                </div>
              </div>

              {/* 3 Interactive Thumbnail Previews */}
              <div
                role="group"
                aria-label="Book preview views"
                className="mt-4 grid w-full max-w-[360px] grid-cols-3 gap-3 sm:gap-4"
              >
                {PREVIEW_TABS.map((tab) => (
                  <BookThumbnailTile
                    key={tab.mode}
                    mode={tab.mode}
                    label={tab.label}
                    active={previewMode === tab.mode}
                    onSelect={setPreviewMode}
                  />
                ))}
              </div>
            </div>

            {/* Right Column: Title, Price, Actions, Specs */}
            <div className="md:col-span-6 lg:col-span-6 lg:pl-6 lg:pt-4">
              {/* Eyebrow: SYSTEMS · VOL. 01 */}
              <div className="mb-4 flex items-center gap-3.5">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#D99A26]" />
                <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#0A1F44]/72">
                  {book.category} · {book.volume.toUpperCase()}
                </span>
              </div>

              {/* Book Title */}
              <h1
                id="book-title"
                className="font-serif text-[46px] font-medium leading-[0.98] tracking-[-0.02em] text-[#0A1F44] sm:text-[54px] lg:text-[62px]"
              >
                {book.title}
              </h1>

              {/* Book Subtitle */}
              <p className="mt-3 whitespace-pre-line font-serif text-[25px] font-normal italic leading-[1.16] text-[#0A1F44]/90 sm:text-[28px]">
                {book.subtitle}
              </p>

              {/* Editorial Summary */}
              <p className="mt-6 max-w-[44ch] font-sans text-[14.5px] leading-[1.7] text-[#0A1F44]/74">
                {book.description}
              </p>

              {/* Price Row */}
              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#0A1F44]/12 pt-6">
                <div className="flex items-baseline gap-3">
                  <span className="font-serif text-[36px] font-medium leading-none tabular-nums text-[#0A1F44]">
                    {book.price}
                  </span>
                  <span aria-hidden="true" className="h-[4px] w-[4px] self-center rounded-full bg-[#D99A26]" />
                  <span className="font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/60">
                    {book.currencyNote}
                  </span>
                </div>

                <span className="whitespace-pre-line font-sans text-[11px] leading-[1.45] text-[#0A1F44]/60 sm:text-right">
                  {book.deliveryNote}
                </span>
              </div>

              {/* Primary & Secondary Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                <a
                  href="#/checkout"
                  onClick={(e) => {
                    e.preventDefault();
                    onGetBook?.();
                  }}
                  className="inline-flex min-h-[46px] items-center gap-2.5 whitespace-nowrap rounded-full bg-[#D99A26] px-7 py-3 font-sans text-[13px] font-medium text-[#0A1F44] transition-colors duration-200 hover:bg-[#C68A1E]"
                >
                  <span>Payment being set up</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                </a>

                <a
                  href="#" onClick={(e) => { e.preventDefault(); void openEmbeddedPdf('answer-faster'); }}
                  className="editorial-link whitespace-nowrap font-sans text-[13px] font-medium text-[#0A1F44] transition-opacity hover:opacity-80"
                >
                  <span>Read the free sample</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>

              {/* Book Details 2x2 Grid */}
              <div className="mt-9 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-b border-[#0A1F44]/12 py-6">
                {book.specs.map((spec) => (
                  <div key={spec.label} className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0">
                      <SpecIcon type={spec.icon} />
                    </span>
                    <div className="flex flex-col gap-0.5">
                      <span className="font-sans text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/52">
                        {spec.label}
                      </span>
                      <span className="font-sans text-[13.5px] font-medium tabular-nums text-[#0A1F44]">
                        {spec.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Editorial Pillars line */}
              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 font-sans text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#0A1F44]/68">
                {book.pillars.map((pillar, idx) => (
                  <React.Fragment key={pillar}>
                    {idx > 0 && (
                      <span
                        aria-hidden="true"
                        className="h-[3.5px] w-[3.5px] rounded-full bg-[#D99A26]"
                      />
                    )}
                    <span>{pillar}</span>
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[900px] px-5 pb-4 sm:px-8">
        <div className="border-t border-[#0A1F44]/12 pt-8 font-sans text-[14px] leading-[1.7] text-[#0A1F44]/78">
          <h2 className="font-serif text-[28px] text-[#0A1F44]">About the author</h2>
          <p className="mt-3">Mohamed Issaoui is an AI-powered full-stack developer who builds practical software for small businesses, including customer-messaging and order-confirmation systems. He also creates practical content that simplifies artificial intelligence and programming for non-specialists.</p>
          <p className="mt-3">He writes guides for owners who want the speed of AI without losing the human judgment their customers trust. This book was generated with artificial intelligence and edited and approved by the author.</p>
          <p className="mt-3 font-medium text-[#0A1F44]">Disclosure: this book was generated with artificial intelligence and edited and approved by Mohamed Issaoui. Payment is being set up; no payment is taken yet.</p>
        </div>
      </section>
      {/* Section 6: Inside the Book (6 Chapters in 2 Columns) */}
      <section
        id="inside-the-book"
        aria-labelledby="inside-book-heading"
        className="scroll-mt-20 bg-[#FAF6EE] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          {/* Centered Eyebrow Divider */}
          <div className="mb-12 flex items-center justify-center gap-5">
            <span aria-hidden="true" className="h-[1px] flex-1 bg-[#0A1F44]/10" />
            <h2
              id="inside-book-heading"
              className="whitespace-nowrap font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#0A1F44]/75"
            >
              INSIDE THE BOOK
            </h2>
            <span aria-hidden="true" className="h-[1px] flex-1 bg-[#0A1F44]/10" />
          </div>

          {/* Header split */}
          <Reveal className="flex flex-col gap-5 pb-10 border-b border-[#0A1F44]/12 md:flex-row md:items-end md:justify-between">
            <h3 className="font-serif text-[38px] font-medium leading-[1.06] tracking-[-0.015em] text-[#0A1F44] sm:text-[46px]">
              What you’ll find <em className="font-normal italic">inside.</em>
            </h3>
            <p className="max-w-[40ch] font-sans text-[13.5px] leading-[1.68] text-[#0A1F44]/72 md:text-right">
              {book.chaptersIntro}
            </p>
          </Reveal>

          {/* 2-column chapter index (01-03 left, 04-06 right) */}
          <div className="grid grid-cols-1 gap-x-12 md:grid-cols-2 lg:gap-x-16">
            <div>
              {leftChapters.map((chapter, idx) => (
                <Reveal key={chapter.number} delayMs={idx * 60}>
                  <div className="flex items-start gap-5 border-b border-[#0A1F44]/10 py-7">
                    <span className="shrink-0 font-serif text-[26px] font-normal leading-none tabular-nums text-[#8F600B]">
                      {chapter.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-[24px] font-medium leading-[1.15] text-[#0A1F44]">
                          {chapter.title}
                        </h4>
                        <span className="shrink-0 font-sans text-[11px] tabular-nums text-[#0A1F44]/52">
                          {chapter.page}
                        </span>
                      </div>
                      <p className="mt-2 max-w-[42ch] font-sans text-[13px] leading-[1.62] text-[#0A1F44]/70">
                        {chapter.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <div>
              {rightChapters.map((chapter, idx) => (
                <Reveal key={chapter.number} delayMs={(idx + 3) * 60}>
                  <div className="flex items-start gap-5 border-b border-[#0A1F44]/10 py-7">
                    <span className="shrink-0 font-serif text-[26px] font-normal leading-none tabular-nums text-[#8F600B]">
                      {chapter.number}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="font-serif text-[24px] font-medium leading-[1.15] text-[#0A1F44]">
                          {chapter.title}
                        </h4>
                        <span className="shrink-0 font-sans text-[11px] tabular-nums text-[#0A1F44]/52">
                          {chapter.page}
                        </span>
                      </div>
                      <p className="mt-2 max-w-[42ch] font-sans text-[13px] leading-[1.62] text-[#0A1F44]/70">
                        {chapter.description}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Dark Navy Quote Banner & Closing Call to Action */}
      <section aria-label="Book quote and closing call to action" className="bg-[#FAF6EE] pb-20 sm:pb-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <Reveal>
            <div className="relative overflow-hidden rounded-[6px] bg-[#0A1F44] px-6 py-12 text-[#FAF6EE] sm:px-12 sm:py-16 lg:px-16 lg:py-16">
              {/* Decorative right orbital rings */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-[160px] top-1/2 w-[460px] -translate-y-1/2 opacity-70 sm:-right-[110px] sm:w-[540px]"
              >
                <PhilosophyOrbitBg className="h-auto w-full" />
              </div>

              <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
                {/* Left: Editorial Quote */}
                <div className="lg:col-span-7">
                  <span
                    aria-hidden="true"
                    className="block font-serif text-[44px] leading-[0.6] text-[#D99A26]"
                  >
                    “
                  </span>
                  <blockquote className="mt-4 max-w-[26ch] font-serif text-[27px] font-normal leading-[1.22] text-[#FAF6EE] sm:text-[34px] lg:text-[38px]">
                    “{book.quote.beforeItalic}
                    <em className="italic">{book.quote.italic}</em>
                    {book.quote.afterItalic}”
                  </blockquote>
                  <p className="mt-6 font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-[#D99A26]">
                    — {book.quote.attribution}
                  </p>
                </div>

                {/* Right: Closing CTAs */}
                <div className="flex flex-col items-start gap-5 border-t border-[#FAF6EE]/14 pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
                  <p className="max-w-[30ch] font-sans text-[13.5px] leading-[1.68] text-[#FAF6EE]/78">
                    {book.closingNote}
                  </p>

                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href="#" onClick={(e) => { e.preventDefault(); void openEmbeddedPdf('answer-faster'); }}
                      className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-full border border-[#FAF6EE]/35 px-5 py-2.5 font-sans text-[12.5px] font-medium text-[#FAF6EE] transition-colors hover:border-[#FAF6EE] hover:bg-[#FAF6EE]/10"
                    >
                      <span>Read the free sample</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </a>

                    <a
                      href="#"
                      onClick={(e) => e.preventDefault()}
                      className="editorial-link whitespace-nowrap font-sans text-[12.5px] font-medium text-[#FAF6EE] transition-opacity hover:opacity-80"
                    >
                      <span>Launch price {book.price} · payment being set up</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};
