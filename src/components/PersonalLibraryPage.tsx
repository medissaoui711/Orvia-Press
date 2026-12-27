import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  Download,
  FileText,
  HelpCircle,
  Receipt,
  Settings,
  X,
} from 'lucide-react';
import {
  BOOKS_BY_ID,
  DEEP_FOCUS_OS,
  type BookId,
} from '../data/books';
import {
  CONTINUE_READING_DEMO,
  DEMO_ACCOUNT_PROFILE,
  OWNED_LIBRARY_ENTRIES,
  type OwnedLibraryEntry,
} from '../data/demoData';
import { BookCoverArt } from './BookCoverArt';
import { CrosshairMark } from './BrandMark';
import { Reveal } from './Reveal';

type LibraryFilter = 'all' | 'in-progress' | 'completed';
type DownloadFormat = 'PDF' | 'ePub';

interface PersonalLibraryPageProps {
  onNavigate: (href: string) => void;
}

const FILTER_OPTIONS: { id: LibraryFilter; label: string }[] = [
  { id: 'all', label: 'All books' },
  { id: 'in-progress', label: 'In progress' },
  { id: 'completed', label: 'Completed' },
];

/**
 * Subtle header orbital motif tucked behind the "Your library." editorial heading.
 */
const LibraryHeaderOrbit: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 640 280"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    <ellipse
      cx="330"
      cy="145"
      rx="268"
      ry="86"
      transform="rotate(-18 330 145)"
      stroke="#14150D"
      strokeOpacity="0.16"
      strokeWidth="0.85"
    />
    <ellipse
      cx="330"
      cy="148"
      rx="236"
      ry="66"
      transform="rotate(-18 330 148)"
      stroke="#FF4A10"
      strokeOpacity="0.38"
      strokeWidth="0.85"
    />
    <circle cx="524" cy="64" r="9" fill="#FF4A10" />
    <circle cx="118" cy="212" r="2.6" fill="#14150D" fillOpacity="0.35" />
    <path d="M220 120V132M214 126H226" stroke="#14150D" strokeOpacity="0.18" strokeWidth="0.8" />
  </svg>
);

/**
 * Whisper-light background orbital arc inside each shelf book frame (strictly behind the cover).
 */
const ShelfFrameOrbit: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 240 220"
    className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    fill="none"
  >
    <ellipse
      cx="132"
      cy="126"
      rx="126"
      ry="44"
      transform="rotate(-26 132 126)"
      stroke="#14150D"
      strokeOpacity="0.08"
      strokeWidth="0.8"
    />
    <ellipse
      cx="124"
      cy="130"
      rx="108"
      ry="34"
      transform="rotate(-20 124 130)"
      stroke="#FF4A10"
      strokeOpacity="0.22"
      strokeWidth="0.75"
    />
  </svg>
);

/**
 * Minimal orbital refresh emblem for the "Free updates forever." card.
 */
const FreeUpdatesMotif: React.FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 96"
    className="pointer-events-none h-[84px] w-full overflow-visible"
    fill="none"
  >
    <circle cx="54" cy="48" r="36" stroke="#FF4A10" strokeOpacity="0.28" strokeWidth="0.9" />
    <circle cx="54" cy="48" r="24" stroke="#FF4A10" strokeOpacity="0.2" strokeWidth="0.8" />
    <ellipse
      cx="96"
      cy="48"
      rx="76"
      ry="24"
      transform="rotate(-22 96 48)"
      stroke="#FF4A10"
      strokeOpacity="0.32"
      strokeWidth="0.8"
    />
    <circle cx="144" cy="26" r="6" fill="#FF4A10" fillOpacity="0.85" />
    {/* Subtle two-arc sync icon inside left circle */}
    <path
      d="M44 45A10.5 10.5 0 0 1 63 42M63 42V37M63 42H58M64 51A10.5 10.5 0 0 1 45 54M45 54V59M45 54H50"
      stroke="#14150D"
      strokeOpacity="0.6"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ProgressBar: React.FC<{ percent: number; status: OwnedLibraryEntry['status'] }> = ({
  percent,
  status,
}) => {
  const fillClass =
    status === 'completed'
      ? 'bg-[#14150D]'
      : percent > 0
        ? 'bg-gradient-to-r from-[#FF4A10] to-[#14150D]'
        : 'bg-transparent';

  return (
    <div
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Reading progress ${percent}%`}
      className="h-[5px] w-full overflow-hidden rounded-full bg-[#14150D]/12"
    >
      <div
        className={`h-full rounded-full transition-all duration-500 ${fillClass}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
};

export const PersonalLibraryPage: React.FC<PersonalLibraryPageProps> = ({ onNavigate }) => {
  const [activeFilter, setActiveFilter] = useState<LibraryFilter>('all');
  const [cardNotice, setCardNotice] = useState<Partial<Record<BookId, string>>>({});
  const [featuredNotice, setFeaturedNotice] = useState<string | null>(null);

  const featuredBook = BOOKS_BY_ID[CONTINUE_READING_DEMO.bookId];

  const filteredEntries = useMemo(() => {
    if (activeFilter === 'in-progress') {
      return OWNED_LIBRARY_ENTRIES.filter((entry) => entry.status === 'in-progress');
    }
    if (activeFilter === 'completed') {
      return OWNED_LIBRARY_ENTRIES.filter((entry) => entry.status === 'completed');
    }
    return OWNED_LIBRARY_ENTRIES;
  }, [activeFilter]);

  const handleShelfDownload = (bookId: BookId, format: DownloadFormat) => {
    setCardNotice((prev) => ({
      ...prev,
      [bookId]: `${format} download queued — preview mode, no file attached yet.`,
    }));
  };

  const dismissCardNotice = (bookId: BookId) => {
    setCardNotice((prev) => {
      const next = { ...prev };
      delete next[bookId];
      return next;
    });
  };

  const handleInertClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
  };

  const handleBookNav = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (href === '#') return;
    onNavigate(href);
  };

  return (
    <div className="bg-[#F2ECDE] text-[#14150D]">
      {/* Top Collection Grid + Sidebar (Sidebar drops below content on mobile/tablet) */}
      <section aria-labelledby="personal-library-title" className="relative overflow-hidden bg-[#F2ECDE]">
        <CrosshairMark className="absolute left-5 top-5 hidden text-[#14150D]/16 xl:block" />
        <CrosshairMark className="absolute right-5 top-5 hidden text-[#14150D]/16 xl:block" />

        <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-14 sm:px-8 sm:pt-12 lg:px-12 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_286px] xl:gap-10">
            {/* Main Column: Header + Filters + Continue Reading Hero Card */}
            <div className="min-w-0">
              {/* Heading Block with anchored orbital arc strictly behind text */}
              <div className="relative isolate pb-8 sm:pb-10">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-6 right-0 z-0 w-[340px] opacity-80 sm:w-[460px] lg:right-4 lg:w-[520px]"
                >
                  <LibraryHeaderOrbit className="h-auto w-full" />
                </div>

                <div className="relative z-10">
                  <div className="mb-4 flex items-center gap-3.5">
                    <span aria-hidden="true" className="h-[1px] w-7 bg-[#FF4A10]" />
                    <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">
                      YOUR COLLECTION
                    </span>
                  </div>

                  <h1
                    id="personal-library-title"
                    className="font-serif text-[48px] font-medium leading-[0.98] tracking-[-0.02em] text-[#14150D] sm:text-[62px] lg:text-[70px]"
                  >
                    Your <em className="font-normal italic">library</em>
                    <span className="text-[#FF4A10]">.</span>
                  </h1>

                  <p className="mt-4 max-w-[40ch] font-sans text-[15px] leading-[1.6] text-[#14150D]/78 sm:text-[16px]">
                    Everything you own, ready on every device.
                  </p>

                  <p className="mt-3 font-sans text-[11.5px] text-[#14150D]/58">
                    {OWNED_LIBRARY_ENTRIES.length} books
                    <span aria-hidden="true" className="mx-2 text-[#FF4A10]">
                      ·
                    </span>
                    Purchased digitally
                    <span aria-hidden="true" className="mx-2 text-[#FF4A10]">
                      ·
                    </span>
                    Synced just now
                  </p>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                    <div
                      role="group"
                      aria-label="Filter your library"
                      className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#14150D]/14 bg-[#F2ECDE] p-1"
                    >
                      {FILTER_OPTIONS.map((option) => {
                        const isActive = activeFilter === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setActiveFilter(option.id)}
                            aria-pressed={isActive}
                            className={`min-h-[34px] whitespace-nowrap rounded-full px-4 py-1.5 font-sans text-[12px] font-medium transition-colors duration-200 ${
                              isActive
                                ? 'bg-[#14150D] text-[#F2ECDE]'
                                : 'text-[#14150D]/76 hover:text-[#14150D]'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>

                    <a
                      href="#/books"
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate('#/books');
                      }}
                      className="editorial-link whitespace-nowrap font-sans text-[12.5px] font-medium text-[#FF4A10] transition-opacity hover:opacity-75"
                    >
                      <span>Browse the catalogue</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Continue Reading Featured Card — Deep Focus OS */}
              <article className="rounded-[8px] border border-[#14150D]/12 bg-[#14150D]/[0.025] p-5 shadow-[0_14px_38px_-28px_rgba(20,21,13,0.42)] sm:p-7 lg:p-8">
                <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-8">
                  {/* Left: 3D Deep Focus OS Cover (strictly above faint background orbit) */}
                  <div className="relative isolate flex items-center justify-center rounded-[4px] bg-[#14150D]/[0.04] px-4 py-7 md:col-span-5 md:py-8">
                    <ShelfFrameOrbit />
                    <a
                      href={DEEP_FOCUS_OS.href}
                      onClick={(e) => handleBookNav(e, DEEP_FOCUS_OS.href)}
                      aria-label={`Open ${featuredBook.title}`}
                      className="book-card-trigger relative z-20 block focus-visible:outline-offset-4"
                      style={{ transform: 'translateZ(0)' }}
                    >
                      <BookCoverArt bookId={featuredBook.id} size="card" />
                    </a>
                  </div>

                  {/* Right: Reading Progress & Actions */}
                  <div className="flex flex-col md:col-span-7">
                    <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">
                      CONTINUE READING
                    </span>

                    <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.08] text-[#14150D] sm:text-[38px]">
                      <a
                        href={DEEP_FOCUS_OS.href}
                        onClick={(e) => handleBookNav(e, DEEP_FOCUS_OS.href)}
                        className="transition-colors hover:text-[#FF4A10]"
                      >
                        {featuredBook.title}
                      </a>
                    </h2>

                    <p className="mt-1.5 font-sans text-[13.5px] leading-[1.5] text-[#14150D]/72">
                      {featuredBook.subtitle}
                    </p>

                    <p className="mt-4 font-sans text-[12.5px] font-medium text-[#14150D]/85">
                      {CONTINUE_READING_DEMO.chapter}
                    </p>

                    {/* Percentage & Page Count */}
                    <div className="mt-4 flex items-baseline justify-between gap-4">
                      <span className="font-serif text-[34px] font-medium leading-none tabular-nums text-[#14150D]">
                        {CONTINUE_READING_DEMO.progressPercent}%
                      </span>
                      <span className="font-sans text-[12px] tabular-nums text-[#14150D]/62">
                        {CONTINUE_READING_DEMO.pagesLabel}
                      </span>
                    </div>

                    <div className="mt-3">
                      <ProgressBar
                        percent={CONTINUE_READING_DEMO.progressPercent}
                        status="in-progress"
                      />
                    </div>

                    <p className="mt-4 font-serif text-[14.5px] italic text-[#14150D]/72">
                      “{CONTINUE_READING_DEMO.excerpt}”
                    </p>

                    {/* Primary Ink Continue Reading + Calm Demo Download */}
                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() =>
                          setFeaturedNotice(
                            `Reader preview ready — resuming at ${CONTINUE_READING_DEMO.chapter}.`
                          )
                        }
                        className="inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-[#14150D] px-6 py-2.5 font-sans text-[13px] font-medium text-[#F2ECDE] transition-colors duration-200 hover:bg-[#14150D]/88"
                      >
                        <span>Continue Reading</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setFeaturedNotice(
                            'Demo mode — PDF & ePub delivery will be enabled in a later phase.'
                          )
                        }
                        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#14150D]/22 bg-transparent px-5 py-2.5 font-sans text-[12.5px] font-medium text-[#14150D] transition-colors hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
                      >
                        <Download className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                        <span>Download</span>
                      </button>
                    </div>

                    {featuredNotice && (
                      <div
                        role="status"
                        className="mt-4 flex items-start justify-between gap-3 rounded-[5px] border border-[#FF4A10]/35 bg-[#14150D]/[0.04] px-3.5 py-2.5 font-sans text-[11.5px] leading-[1.45] text-[#14150D]/85"
                      >
                        <span className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF4A10]"
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{featuredNotice}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setFeaturedNotice(null)}
                          aria-label="Dismiss notice"
                          className="shrink-0 text-[#14150D]/48 transition-colors hover:text-[#14150D]"
                        >
                          <X className="h-3.5 w-3.5" strokeWidth={1.8} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Card Bottom Metadata Row */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#14150D]/10 pt-4 font-sans text-[11px] text-[#14150D]/58">
                  <span>{CONTINUE_READING_DEMO.lastOpened}</span>
                  <span className="tabular-nums">{CONTINUE_READING_DEMO.edition}</span>
                </div>
              </article>
            </div>

            {/* Right Sidebar: Account Panel + Free Updates Forever Card */}
            <aside aria-label="Account summary and updates" className="flex flex-col gap-5">
              {/* Account Panel */}
              <div className="rounded-[8px] border border-[#14150D]/12 bg-[#14150D]/[0.025] p-5 shadow-[0_10px_28px_-24px_rgba(20,21,13,0.38)]">
                {/* Profile Header */}
                <div className="flex items-center gap-3.5 border-b border-[#14150D]/10 pb-5">
                  <div
                    aria-hidden="true"
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#14150D]/22 bg-[#14150D] font-serif text-[17px] font-medium tracking-[0.04em] text-[#F2ECDE]"
                  >
                    {DEMO_ACCOUNT_PROFILE.initials}
                  </div>
                  <div className="min-w-0">
                    <h2 className="truncate font-serif text-[20px] font-medium leading-tight text-[#14150D]">
                      {DEMO_ACCOUNT_PROFILE.name}
                    </h2>
                    <p className="mt-0.5 truncate font-sans text-[11.5px] text-[#14150D]/64">
                      {DEMO_ACCOUNT_PROFILE.email}
                    </p>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 font-sans text-[10px] font-medium text-[#14150D]/72">
                      <span
                        aria-hidden="true"
                        className="h-[5px] w-[5px] rounded-full bg-[#FF4A10]"
                      />
                      <span>{DEMO_ACCOUNT_PROFILE.memberSince}</span>
                    </span>
                  </div>
                </div>

                {/* Account Details Table */}
                <dl className="divide-y divide-[#14150D]/8 border-b border-[#14150D]/10 py-1 font-sans text-[11.5px]">
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <dt className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#14150D]/52">
                      NAME
                    </dt>
                    <dd className="font-medium text-[#14150D]">{DEMO_ACCOUNT_PROFILE.name}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <dt className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#14150D]/52">
                      EMAIL
                    </dt>
                    <dd className="truncate font-medium text-[#14150D]">
                      {DEMO_ACCOUNT_PROFILE.email}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <dt className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#14150D]/52">
                      PLAN
                    </dt>
                    <dd className="font-medium text-[#14150D]">{DEMO_ACCOUNT_PROFILE.plan}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2.5">
                    <dt className="text-[9.5px] font-medium uppercase tracking-[0.18em] text-[#14150D]/52">
                      DEVICES
                    </dt>
                    <dd className="font-medium text-[#14150D]">{DEMO_ACCOUNT_PROFILE.devices}</dd>
                  </div>
                </dl>

                {/* Account Action Links (inert # per brief) */}
                <nav aria-label="Account links" className="mt-2 flex flex-col">
                  <a
                    href="#"
                    onClick={handleInertClick}
                    className="flex min-h-[40px] items-center justify-between border-b border-[#14150D]/8 py-2 font-sans text-[12px] text-[#14150D]/84 transition-colors hover:text-[#FF4A10]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Receipt
                        className="h-3.5 w-3.5 text-[#14150D]/56"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>Order history</span>
                    </span>
                    <span className="font-medium tabular-nums text-[#14150D]/68">
                      {DEMO_ACCOUNT_PROFILE.orderCount}
                    </span>
                  </a>

                  <a
                    href="#"
                    onClick={handleInertClick}
                    className="flex min-h-[40px] items-center justify-between border-b border-[#14150D]/8 py-2 font-sans text-[12px] text-[#14150D]/84 transition-colors hover:text-[#FF4A10]"
                  >
                    <span className="flex items-center gap-2.5">
                      <FileText
                        className="h-3.5 w-3.5 text-[#14150D]/56"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>Download receipts</span>
                    </span>
                    <ArrowRight
                      className="h-3 w-3 text-[#14150D]/48"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="#"
                    onClick={handleInertClick}
                    className="flex min-h-[40px] items-center justify-between border-b border-[#14150D]/8 py-2 font-sans text-[12px] text-[#14150D]/84 transition-colors hover:text-[#FF4A10]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Settings
                        className="h-3.5 w-3.5 text-[#14150D]/56"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>Account settings</span>
                    </span>
                    <ArrowRight
                      className="h-3 w-3 text-[#14150D]/48"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    href="#"
                    onClick={handleInertClick}
                    className="flex min-h-[40px] items-center justify-between py-2 font-sans text-[12px] text-[#14150D]/84 transition-colors hover:text-[#FF4A10]"
                  >
                    <span className="flex items-center gap-2.5">
                      <HelpCircle
                        className="h-3.5 w-3.5 text-[#14150D]/56"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <span>Help & support</span>
                    </span>
                    <ArrowRight
                      className="h-3 w-3 text-[#14150D]/48"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </a>
                </nav>
              </div>

              {/* Free Updates Forever Card */}
              <div className="overflow-hidden rounded-[8px] border border-[#14150D]/12 bg-[#14150D]/[0.04] p-5">
                <FreeUpdatesMotif />
                <h2 className="mt-2 font-serif text-[23px] font-medium leading-[1.15] text-[#14150D]">
                  Free updates forever.
                </h2>
                <p className="mt-2 font-sans text-[12px] leading-[1.6] text-[#14150D]/72">
                  Whenever a book you own is revised or expanded, the new edition is added to your
                  library automatically — at no extra cost.
                </p>
                <a
                  href="#"
                  onClick={handleInertClick}
                  className="editorial-link mt-4 font-sans text-[12px] font-medium text-[#FF4A10] transition-opacity hover:opacity-75"
                >
                  <span>Learn more</span>
                  <ArrowRight className="h-3 w-3" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Bottom Owned Shelf Section: YOUR SHELF */}
      <section aria-labelledby="shelf-heading" className="bg-[#F2ECDE] pb-20 sm:pb-24 lg:pb-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          {/* Centered Eyebrow Divider */}
          <div className="mb-10 flex items-center justify-center gap-5 sm:mb-12">
            <span aria-hidden="true" className="h-[1px] flex-1 bg-[#14150D]/12" />
            <h2
              id="shelf-heading"
              className="whitespace-nowrap font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]"
            >
              YOUR SHELF
            </h2>
            <span aria-hidden="true" className="h-[1px] flex-1 bg-[#14150D]/12" />
          </div>

          {filteredEntries.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-[8px] border border-[#14150D]/12 bg-[#14150D]/[0.025] py-16 text-center">
              <BookOpen className="h-8 w-8 text-[#14150D]/40" strokeWidth={1.4} aria-hidden="true" />
              <p className="mt-4 font-serif text-[24px] text-[#14150D]">
                No books in this view yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="mt-5 inline-flex min-h-[40px] items-center rounded-full border border-[#14150D]/24 px-5 py-2 font-sans text-[12px] font-medium text-[#14150D] transition-colors hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
              >
                Show all books
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {filteredEntries.map((entry, idx) => {
                const book = BOOKS_BY_ID[entry.bookId];
                const isCompleted = entry.status === 'completed';
                const notice = cardNotice[entry.bookId];

                return (
                  <Reveal key={entry.bookId} delayMs={Math.min(idx * 55, 180)}>
                    <article className="book-card-trigger flex h-full flex-col rounded-[8px] border border-[#14150D]/12 bg-[#14150D]/[0.025] p-4 shadow-[0_10px_28px_-26px_rgba(20,21,13,0.45)] sm:p-5">
                      {/* Isolated Book Pedestal */}
                      <a
                        href={book.href}
                        onClick={(e) => handleBookNav(e, book.href)}
                        aria-label={book.title}
                        className="relative isolate flex aspect-[0.98] w-full items-center justify-center overflow-hidden rounded-[4px] bg-[#14150D]/[0.04] p-4 focus-visible:outline-offset-2"
                      >
                        <ShelfFrameOrbit />
                        <div className="relative z-20 flex items-center justify-center">
                          <BookCoverArt bookId={book.id} size="catalog" />
                        </div>
                      </a>

                      {/* Book Title & Subtitle */}
                      <div className="mt-5 flex flex-1 flex-col">
                        <h3 className="font-serif text-[21px] font-medium leading-[1.15] text-[#14150D]">
                          <a
                            href={book.href}
                            onClick={(e) => handleBookNav(e, book.href)}
                            className="transition-colors hover:text-[#FF4A10]"
                          >
                            {book.title}
                          </a>
                        </h3>
                        <p className="mt-1 font-sans text-[11.5px] leading-[1.45] text-[#14150D]/66">
                          {book.subtitle}
                        </p>

                        {/* Progress Track */}
                        <div className="mt-4">
                          <ProgressBar percent={entry.progressPercent} status={entry.status} />
                          <div className="mt-2 flex items-center justify-between gap-2 font-sans text-[11px] tabular-nums">
                            <span className="font-medium text-[#14150D]">
                              {isCompleted ? 'Completed' : `${entry.progressPercent}%`}
                            </span>
                            <span className="text-[#14150D]/58">
                              {isCompleted ? (
                                <Check
                                  className="h-3.5 w-3.5 text-[#FF4A10]"
                                  strokeWidth={2}
                                  aria-label="Completed"
                                />
                              ) : (
                                entry.pagesLabel
                              )}
                            </span>
                          </div>
                          {entry.status === 'not-started' && (
                            <p className="mt-1 font-sans text-[10.5px] font-medium text-[#14150D]/64">
                              {entry.statusLabel}
                            </p>
                          )}
                          <p className="mt-1 font-sans text-[10.5px] text-[#14150D]/60">
                            {entry.currentLabel}
                          </p>
                        </div>

                        {/* Demo Download Buttons (PDF & ePub) + Action Circle */}
                        <div className="mt-auto pt-4">
                          <div className="flex items-center justify-between gap-2 border-t border-[#14150D]/8 pt-3.5">
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => handleShelfDownload(book.id, 'PDF')}
                                aria-label={`Download ${book.title} as PDF`}
                                className="inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-[#14150D]/22 bg-transparent px-3 py-1 font-sans text-[11px] font-medium text-[#14150D] transition-colors hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
                              >
                                <Download
                                  className="h-3 w-3"
                                  strokeWidth={1.7}
                                  aria-hidden="true"
                                />
                                <span>PDF</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => handleShelfDownload(book.id, 'ePub')}
                                aria-label={`Download ${book.title} as ePub`}
                                className="inline-flex min-h-[34px] items-center rounded-full border border-[#14150D]/22 bg-transparent px-3 py-1 font-sans text-[11px] font-medium text-[#14150D] transition-colors hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
                              >
                                ePub
                              </button>
                            </div>

                            {isCompleted ? (
                              <span
                                aria-label={`${book.title} completed`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#FF4A10]/55 bg-[#F2ECDE] text-[#FF4A10]"
                              >
                                <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                              </span>
                            ) : (
                              <a
                                href={book.href}
                                onClick={(e) => handleBookNav(e, book.href)}
                                aria-label={`Open ${book.title}`}
                                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14150D]/20 text-[#14150D] transition-all duration-200 hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
                              >
                                <ArrowRight
                                  className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5"
                                  strokeWidth={1.6}
                                  aria-hidden="true"
                                />
                              </a>
                            )}
                          </div>

                          {/* Calm Inline Download Confirmation inside the card */}
                          {notice && (
                            <div
                              role="status"
                              className="mt-3 flex items-start justify-between gap-2 rounded-[5px] border border-[#FF4A10]/35 bg-[#14150D]/[0.04] px-2.5 py-2 font-sans text-[10.5px] leading-[1.4] text-[#14150D]/84"
                            >
                              <span className="flex items-start gap-1.5">
                                <Check
                                  className="mt-0.5 h-3 w-3 shrink-0 text-[#FF4A10]"
                                  strokeWidth={2}
                                  aria-hidden="true"
                                />
                                <span>{notice}</span>
                              </span>
                              <button
                                type="button"
                                onClick={() => dismissCardNotice(book.id)}
                                aria-label="Dismiss download confirmation"
                                className="shrink-0 text-[#14150D]/45 transition-colors hover:text-[#14150D]"
                              >
                                <X className="h-3 w-3" strokeWidth={1.8} />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
