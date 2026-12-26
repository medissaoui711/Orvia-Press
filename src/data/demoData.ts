import { DEEP_FOCUS_OS, type BookId } from './books';

/**
 * TEMPORARY DEMO DATA — FOR FRONTEND PREVIEW ONLY.
 *
 * This module centralizes all placeholder/mock display data used in the
 * Personal Library screen before real authentication, order history, and
 * file delivery are connected. All book titles, subtitles, and metadata are
 * referenced by BookId from src/data/books.ts (single source of truth).
 */

export type ReadingStatus = 'in-progress' | 'completed' | 'not-started';

export interface OwnedLibraryEntry {
  bookId: BookId;
  status: ReadingStatus;
  /** Temporary demo progress value (0–100). */
  progressPercent: number;
  pagesLabel: string;
  currentLabel: string;
  statusLabel?: string;
}

/** Temporary demo reading shelf (4 owned books). */
export const OWNED_LIBRARY_ENTRIES: OwnedLibraryEntry[] = [
  {
    bookId: 'deep-focus-os',
    status: 'in-progress',
    progressPercent: 42,
    pagesLabel: '62 of 148 pages',
    currentLabel: 'Chapter 3 — Environment',
  },
  {
    bookId: 'the-solo-founder',
    status: 'in-progress',
    progressPercent: 18,
    pagesLabel: '36 of 204 pages',
    currentLabel: 'Chapter 1 — The one-person model',
  },
  {
    bookId: 'quiet-morning-systems',
    status: 'completed',
    progressPercent: 100,
    pagesLabel: 'Completed',
    currentLabel: 'Finished Mar 12, 2026',
    statusLabel: 'Completed',
  },
  {
    bookId: 'the-systems-workbook',
    status: 'not-started',
    progressPercent: 0,
    pagesLabel: '0 of 168 pages',
    currentLabel: 'Ready to begin',
    statusLabel: 'Not started',
  },
];

/** Temporary demo state for the Continue Reading hero card. */
export const CONTINUE_READING_DEMO = {
  bookId: 'deep-focus-os' as BookId,
  chapter: 'Chapter 3 — Environment',
  progressPercent: 42,
  pagesLabel: '62 of 148 pages',
  excerpt: 'Currently reading: Designing your environment for deep work...',
  lastOpened: 'Last opened Yesterday · 11:42 PM',
  edition: `${DEEP_FOCUS_OS.volume} — ${DEEP_FOCUS_OS.year}`,
};

/** Temporary demo account profile displayed in the Personal Library sidebar. */
export const DEMO_ACCOUNT_PROFILE = {
  name: 'Alex Morgan',
  initials: 'AM',
  email: 'alex@orviapress.com',
  memberSince: 'Member since 2026',
  plan: 'Individual',
  devices: '3 synced',
  orderCount: 4,
};
