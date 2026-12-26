export type BookId =
  | 'deep-focus-os'
  | 'the-solo-founder'
  | 'prompt-to-profit'
  | 'money-rewired'
  | 'the-automated-freelancer'
  | 'quiet-morning-systems'
  | 'designing-your-life'
  | 'the-systems-workbook';

export type BookCategory = 'Systems' | 'Solo Business' | 'Money' | 'AI Workflows';

export interface BookChapter {
  number: string;
  title: string;
  description: string;
  page: string;
}

export interface BookSpecItem {
  label: string;
  value: string;
  icon: 'pages' | 'delivery' | 'formats' | 'updates';
}

export interface CatalogBook {
  id: BookId;
  category: BookCategory;
  title: string;
  subtitle: string;
  priceAmount: number;
  price: string;
  releaseOrder: number; // Higher = newer (used for "Latest" sort)
  href: string;
  keywords: string[];
}

export interface BookDetail extends CatalogBook {
  volume: string;
  year: string;
  description: string;
  currencyNote: string;
  deliveryNote: string;
  specs: BookSpecItem[];
  pillars: string[];
  chaptersIntro: string;
  chapters: BookChapter[];
  quote: {
    beforeItalic: string;
    italic: string;
    afterItalic: string;
    attribution: string;
  };
  closingNote: string;
}

export const CATALOG_CATEGORIES: ('All Books' | BookCategory)[] = [
  'All Books',
  'Systems',
  'Solo Business',
  'Money',
  'AI Workflows',
];

/**
 * Single source of truth for the featured book (used by Homepage, Catalog, and Book Page).
 */
export const DEEP_FOCUS_OS: BookDetail = {
  id: 'deep-focus-os',
  category: 'Systems',
  volume: 'Vol. 01',
  year: '2026',
  title: 'Deep Focus OS',
  subtitle: 'A System for Work in a Distracted World',
  description:
    'A practical operating system for attention, environment, and output — designed for creators, founders, and independent professionals who need to do deep work on their own terms.',
  priceAmount: 24,
  price: '$24',
  currencyNote: 'USD — DIGITAL EDITION',
  deliveryNote: 'Instant access\nafter purchase',
  releaseOrder: 6,
  href: '#/books/deep-focus-os',
  keywords: ['focus', 'attention', 'deep work', 'systems', 'output', 'environment'],
  specs: [
    { label: 'PAGES', value: '148 pages', icon: 'pages' },
    { label: 'DELIVERY', value: 'Instant delivery', icon: 'delivery' },
    { label: 'FORMATS', value: 'PDF + ePub', icon: 'formats' },
    { label: 'UPDATES', value: 'Free updates', icon: 'updates' },
  ],
  pillars: ['CONCENTRATION', 'CLARITY', 'OUTPUT'],
  chaptersIntro:
    'Six concise chapters and three working systems — each with checklists, templates, and a weekly reset to put focus into practice.',
  chapters: [
    {
      number: '01',
      title: 'Attention',
      description:
        'Reclaim your focus with time-blocking, deep work rituals, and a distraction audit.',
      page: 'p. 12',
    },
    {
      number: '02',
      title: 'Environment',
      description:
        'Design a workspace and digital environment that protects quiet, sustained effort.',
      page: 'p. 38',
    },
    {
      number: '03',
      title: 'Rituals',
      description:
        'Morning, midday, and shutdown routines that make deep work repeatable.',
      page: 'p. 64',
    },
    {
      number: '04',
      title: 'Energy',
      description:
        'Work with your natural rhythm — plan sprints, recovery, and single-tasking.',
      page: 'p. 88',
    },
    {
      number: '05',
      title: 'Output',
      description:
        'Turn focused hours into finished work with weekly planning and review.',
      page: 'p. 112',
    },
    {
      number: '06',
      title: 'The System',
      description:
        'Bring it together: your personal Focus OS, maintained in under 30 minutes a week.',
      page: 'p. 134',
    },
  ],
  quote: {
    beforeItalic: 'Focus is not about doing more. It is about choosing ',
    italic: 'what matters',
    afterItalic: ' — and protecting it, every day.',
    attribution: 'DEEP FOCUS OS, VOL. 01',
  },
  closingNote:
    'Read the first chapter free and see if this system is for your next season of work.',
};

/**
 * Shared catalog of all 6 approved Library titles (single source of truth).
 */
export const CATALOG_BOOKS: CatalogBook[] = [
  {
    id: DEEP_FOCUS_OS.id,
    category: DEEP_FOCUS_OS.category,
    title: DEEP_FOCUS_OS.title,
    subtitle: DEEP_FOCUS_OS.subtitle,
    priceAmount: DEEP_FOCUS_OS.priceAmount,
    price: DEEP_FOCUS_OS.price,
    releaseOrder: DEEP_FOCUS_OS.releaseOrder,
    href: DEEP_FOCUS_OS.href,
    keywords: DEEP_FOCUS_OS.keywords,
  },
  {
    id: 'the-solo-founder',
    category: 'Solo Business',
    title: 'The Solo Founder',
    subtitle: 'Building a business of one',
    priceAmount: 22,
    price: '$22',
    releaseOrder: 5,
    href: '#',
    keywords: ['solo', 'founder', 'business', 'one-person', 'independent'],
  },
  {
    id: 'prompt-to-profit',
    category: 'AI Workflows',
    title: 'Prompt to Profit',
    subtitle: 'Practical AI workflows that earn',
    priceAmount: 29,
    price: '$29',
    releaseOrder: 4,
    href: '#',
    keywords: ['prompt', 'profit', 'ai', 'workflows', 'automation'],
  },
  {
    id: 'money-rewired',
    category: 'Money',
    title: 'Money Rewired',
    subtitle: 'A calmer system for personal finance',
    priceAmount: 24,
    price: '$24',
    releaseOrder: 3,
    href: '#',
    keywords: ['money', 'finance', 'personal', 'budget', 'calm'],
  },
  {
    id: 'the-automated-freelancer',
    category: 'AI Workflows',
    title: 'The Automated Freelancer',
    subtitle: 'Systems to scale your freelance practice',
    priceAmount: 26,
    price: '$26',
    releaseOrder: 2,
    href: '#',
    keywords: ['automated', 'freelancer', 'scale', 'practice', 'workflows', 'ai'],
  },
  {
    id: 'quiet-morning-systems',
    category: 'Systems',
    title: 'Quiet Morning Systems',
    subtitle: 'Routines for deep, calm work',
    priceAmount: 18,
    price: '$18',
    releaseOrder: 1,
    href: '#',
    keywords: ['quiet', 'morning', 'routines', 'calm', 'systems', 'habits'],
  },
];

/**
 * Additional Homepage-only title kept in the same shared data module (zero duplication).
 */
export const DESIGNING_YOUR_LIFE: CatalogBook = {
  id: 'designing-your-life',
  category: 'Systems',
  title: 'Designing Your Life',
  subtitle: 'A workbook for intentional living',
  priceAmount: 20,
  price: '$20',
  releaseOrder: 0,
  href: '#',
  keywords: ['designing', 'life', 'workbook', 'intentional'],
};

/**
 * Additional Personal Library workbook title kept in the same shared data module (zero duplication).
 */
export const THE_SYSTEMS_WORKBOOK: CatalogBook = {
  id: 'the-systems-workbook',
  category: 'Systems',
  title: 'The Systems Workbook',
  subtitle: 'Templates, checklists & tools',
  priceAmount: 0,
  price: '',
  releaseOrder: -1,
  href: '#',
  keywords: ['systems', 'workbook', 'templates', 'checklists', 'tools'],
};

export const BOOKS_BY_ID: Record<BookId, CatalogBook> = {
  'deep-focus-os': DEEP_FOCUS_OS,
  'the-solo-founder': CATALOG_BOOKS[1],
  'prompt-to-profit': CATALOG_BOOKS[2],
  'money-rewired': CATALOG_BOOKS[3],
  'the-automated-freelancer': CATALOG_BOOKS[4],
  'quiet-morning-systems': CATALOG_BOOKS[5],
  'designing-your-life': DESIGNING_YOUR_LIFE,
  'the-systems-workbook': THE_SYSTEMS_WORKBOOK,
};

export type ReadingStatus = 'in-progress' | 'completed' | 'not-started';

export interface OwnedLibraryEntry {
  bookId: BookId;
  status: ReadingStatus;
  /** Temporary demo progress values (0–100) for display purposes only. */
  progressPercent: number;
  pagesLabel: string;
  currentLabel: string;
  statusLabel?: string;
}

/**
 * Shared Personal Library shelf entries referencing the canonical BOOKS_BY_ID records.
 * Note: progress percentages and page counters are temporary demo display data.
 */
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

export const CONTINUE_READING_DEMO = {
  bookId: 'deep-focus-os' as BookId,
  chapter: 'Chapter 3 — Environment',
  progressPercent: 42,
  pagesLabel: '62 of 148 pages',
  excerpt: 'Currently reading: Designing your environment for deep work...',
  lastOpened: 'Last opened Yesterday · 11:42 PM',
  edition: `${DEEP_FOCUS_OS.volume} — ${DEEP_FOCUS_OS.year}`,
};

export const DEMO_ACCOUNT_PROFILE = {
  name: 'Alex Morgan',
  initials: 'AM',
  email: 'alex@orviapress.com',
  memberSince: 'Member since 2026',
  plan: 'Individual',
  devices: '3 synced',
  orderCount: 4,
};
