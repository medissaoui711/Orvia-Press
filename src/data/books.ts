import { ANSWER_FASTER_COVER, PRICED_TO_BE_CHOSEN_COVER } from './covers';

export type BookId =
  | 'answer-faster-stay-human'
  | 'priced-to-be-chosen'
  | 'deep-focus-os'
  | 'the-solo-founder'
  | 'prompt-to-profit'
  | 'money-rewired'
  | 'the-automated-freelancer'
  | 'quiet-morning-systems'
  | 'designing-your-life'
  | 'the-systems-workbook';

export type BookCategory = 'Practical AI' | 'Systems' | 'Solo Business' | 'Money' | 'AI Workflows';
export type BookStatus = 'available' | 'coming-soon' | 'roadmap';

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
  status: BookStatus;
  statusLabel: string;
  coverImage?: string;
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
  'Practical AI',
  'Systems',
  'Solo Business',
  'Money',
  'AI Workflows',
];

/**
 * Single source of truth for the featured book (used by Homepage, Catalog, and Book Page).
 */
export const FEATURED_BOOK: BookDetail = {
  id: 'answer-faster-stay-human',
  category: 'Practical AI',
  volume: 'Vol. 01',
  year: '2026',
  title: 'Answer Faster, Stay Human',
  subtitle: 'A Practical Guide to Automating Customer Service with AI for Small Businesses — Without Sounding Like a Robot',
  description:
    'A supervised system for small-business customer messages: AI sorts, drafts, and answers the routine, while the owner decides anything sensitive. Includes 22 message templates, 13 prompts, and checklists.',
  priceAmount: 19,
  price: '$19',
  currencyNote: 'USD — LAUNCH PRICE (REGULAR $24)',
  deliveryNote: 'Payment is being set up.\nNo payment is taken yet.',
  releaseOrder: 100,
  href: '#/books/answer-faster-stay-human',
  status: 'available',
  statusLabel: 'First real release · Payment being set up',
  coverImage: ANSWER_FASTER_COVER,
  keywords: ['customer service','ai automation','small business','whatsapp','inbox','templates'],
  specs: [
    { label: 'PAGES', value: '167 pages', icon: 'pages' },
    { label: 'STATUS', value: 'Payment being set up', icon: 'delivery' },
    { label: 'FORMATS', value: 'PDF + EPUB', icon: 'formats' },
    { label: 'SAMPLE', value: 'Free first chapter', icon: 'updates' },
  ],
  pillars: ['TRIAGE','VOICE','HUMAN JUDGMENT'],
  chaptersIntro: 'Eleven chapters, 22 message templates, 13 prompts, and checklists — a complete operating system for customer messages.',
  chapters: [
    { number: '01', title: 'The Inbox That Runs Your Business', description: 'See where customer messages consume the owner’s day.', page: '' },
    { number: '02', title: 'Know Your Questions', description: 'Inventory questions before automating anything.', page: '' },
    { number: '03', title: 'Your Voice and Your Facts', description: 'A one-page brief that keeps AI on-brand and accurate.', page: '' },
    { number: '04', title: 'Choosing Your Tools', description: 'Pick tools without buying the wrong thing.', page: '' },
    { number: '05', title: 'The Triage System', description: 'Answer, draft, or escalate — every message has a lane.', page: '' },
    { number: '06', title: 'Drafting Replies That Sound Like You', description: 'Prompts and checks for human-sounding drafts.', page: '' },
    { number: '07', title: 'The Routine Questions', description: 'Answer routine questions in minutes, with a human exit.', page: '' },
    { number: '08', title: 'Complaints and Refunds', description: 'Handle the messages that matter most.', page: '' },
    { number: '09', title: 'Follow-Ups Without Spamming', description: 'Bring customers back with consent and timing.', page: '' },
    { number: '10', title: 'Measuring What Matters', description: 'A weekly scorecard for speed and quality.', page: '' },
    { number: '11', title: 'Your 30-Day Implementation Plan', description: 'Install the system day by day.', page: '' }
  ],
  quote: {
    beforeItalic: 'Speed is useful only when customers still feel ',
    italic: 'a human is responsible',
    afterItalic: '.',
    attribution: 'ANSWER FASTER, STAY HUMAN',
  },
  closingNote: 'Read the free first chapter. Payment is being set up, so no payment is taken yet.',
};

/** Backwards-compatible alias during the Orvia transition. */
export const DEEP_FOCUS_OS = FEATURED_BOOK;

/**
 * Shared catalog of all 6 approved Library titles (single source of truth).
 */
export const CATALOG_BOOKS: CatalogBook[] = [
  {
    id: FEATURED_BOOK.id,
    category: FEATURED_BOOK.category,
    title: FEATURED_BOOK.title,
    subtitle: FEATURED_BOOK.subtitle,
    priceAmount: FEATURED_BOOK.priceAmount,
    price: FEATURED_BOOK.price,
    releaseOrder: FEATURED_BOOK.releaseOrder,
    href: FEATURED_BOOK.href,
    status: FEATURED_BOOK.status,
    statusLabel: FEATURED_BOOK.statusLabel,
    coverImage: FEATURED_BOOK.coverImage,
    keywords: FEATURED_BOOK.keywords,
  },
  {
    id: 'priced-to-be-chosen',
    category: 'Practical AI',
    title: 'Priced to Be Chosen',
    subtitle: 'Freelance pricing and Upwork proposals that earn a reply',
    priceAmount: 0,
    price: '',
    releaseOrder: 99,
    href: '#/sample/priced-to-be-chosen',
    status: 'coming-soon',
    statusLabel: 'Coming soon · Free diagnostic sample',
    coverImage: PRICED_TO_BE_CHOSEN_COVER,
    keywords: ['freelance','pricing','upwork','proposals','connects'],
  },
  {
    id: 'deep-focus-os',
    category: 'Systems',
    title: 'Deep Focus OS',
    subtitle: 'A system for work in a distracted world',
    priceAmount: 0,
    price: '',
    releaseOrder: 6,
    href: '#',
    status: 'roadmap',
    statusLabel: 'Roadmap · Not yet in production',
    keywords: ['focus','attention','deep work','systems'],
  },
  {
    id: 'the-solo-founder',
    category: 'Solo Business',
    title: 'The Solo Founder',
    subtitle: 'Building a business of one',
    priceAmount: 0,
    price: '',
    releaseOrder: 5,
    href: '#',
    status: 'roadmap',
    statusLabel: 'Roadmap · Not yet in production',
    keywords: ['solo', 'founder', 'business', 'one-person', 'independent'],
  },
  {
    id: 'prompt-to-profit',
    category: 'AI Workflows',
    title: 'Prompt to Profit',
    subtitle: 'Practical AI workflows that earn',
    priceAmount: 0,
    price: '',
    releaseOrder: 4,
    href: '#',
    status: 'roadmap',
    statusLabel: 'Roadmap · Not yet in production',
    keywords: ['prompt', 'profit', 'ai', 'workflows', 'automation'],
  },
  {
    id: 'money-rewired',
    category: 'Money',
    title: 'Money Rewired',
    subtitle: 'A calmer system for personal finance',
    priceAmount: 0,
    price: '',
    releaseOrder: 3,
    href: '#',
    status: 'roadmap',
    statusLabel: 'Roadmap · Not yet in production',
    keywords: ['money', 'finance', 'personal', 'budget', 'calm'],
  },
  {
    id: 'the-automated-freelancer',
    category: 'AI Workflows',
    title: 'The Automated Freelancer',
    subtitle: 'Systems to scale your freelance practice',
    priceAmount: 0,
    price: '',
    releaseOrder: 2,
    href: '#',
    status: 'roadmap',
    statusLabel: 'Roadmap · Not yet in production',
    keywords: ['automated', 'freelancer', 'scale', 'practice', 'workflows', 'ai'],
  },
  {
    id: 'quiet-morning-systems',
    category: 'Systems',
    title: 'Quiet Morning Systems',
    subtitle: 'Routines for deep, calm work',
    priceAmount: 0,
    price: '',
    releaseOrder: 1,
    href: '#',
    status: 'roadmap',
    statusLabel: 'Roadmap · Not yet in production',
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
  priceAmount: 0,
  price: '',
  releaseOrder: 0,
  href: '#',
  status: 'roadmap',
  statusLabel: 'Roadmap · Not yet in production',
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
  status: 'roadmap',
  statusLabel: 'Roadmap · Not yet in production',
  keywords: ['systems', 'workbook', 'templates', 'checklists', 'tools'],
};

export const BOOKS_BY_ID: Record<BookId, CatalogBook> = {
  'answer-faster-stay-human': FEATURED_BOOK,
  'priced-to-be-chosen': CATALOG_BOOKS[1],
  'deep-focus-os': CATALOG_BOOKS[2],
  'the-solo-founder': CATALOG_BOOKS[3],
  'prompt-to-profit': CATALOG_BOOKS[4],
  'money-rewired': CATALOG_BOOKS[5],
  'the-automated-freelancer': CATALOG_BOOKS[6],
  'quiet-morning-systems': CATALOG_BOOKS[7],
  'designing-your-life': DESIGNING_YOUR_LIFE,
  'the-systems-workbook': THE_SYSTEMS_WORKBOOK,
};
