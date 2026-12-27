import { BOOKS_BY_ID, DEEP_FOCUS_OS, type BookId } from './books';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface PrincipleItem {
  number: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  icon: 'concentric' | 'target' | 'tablet';
}

export interface BookItem {
  id: BookId;
  title: string;
  subtitle: string;
  price: string;
  volume?: string;
  year?: string;
  href: string;
}

export interface PhilosophyPillar {
  label: string;
  description: string;
}

export interface FooterColumn {
  heading: string;
  links: { label: string; href: string }[];
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Books', href: '#/books' },
  { label: 'Systems', href: '#principles' },
  { label: 'About', href: '#/about' },
  { label: 'Library', href: '#/library' },
];

export const HERO_MINI_PRINCIPLES = [
  { number: '01', text: 'Systems for\nmodern work' },
  { number: '02', text: 'Designed for\nclarity' },
  { number: '03', text: 'Published\ndigitally' },
];

export const FEATURED_RELEASE: BookItem = {
  id: DEEP_FOCUS_OS.id,
  title: DEEP_FOCUS_OS.title,
  subtitle: 'Automating customer service\nwithout sounding like a robot',
  volume: DEEP_FOCUS_OS.volume,
  year: DEEP_FOCUS_OS.year,
  price: DEEP_FOCUS_OS.price,
  href: DEEP_FOCUS_OS.href,
};

export const PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    titleLine1: 'Systems for',
    titleLine2: 'modern work',
    description:
      'Not motivation. Not hustle. Practical frameworks you can apply today to focus deeply and build consistently.',
    icon: 'concentric',
  },
  {
    number: '02',
    titleLine1: 'Designed',
    titleLine2: 'for clarity',
    description:
      'Every book is designed to be read, applied, and returned to — clear structure, generous space, and ideas that stay with you.',
    icon: 'target',
  },
  {
    number: '03',
    titleLine1: 'Published',
    titleLine2: 'digitally',
    description:
      'Beautifully crafted digital editions for delivery once payment opens, thoughtful on every device, and made to last.',
    icon: 'tablet',
  },
];

export const LATEST_BOOKS: BookItem[] = [
  BOOKS_BY_ID['priced-to-be-chosen'],
  BOOKS_BY_ID['deep-focus-os'],
  BOOKS_BY_ID['the-solo-founder'],
].map((book) => ({
  id: book.id,
  title: book.title,
  subtitle: book.subtitle,
  price: book.price || book.statusLabel,
  href: book.href,
}));

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    label: 'CONCENTRATION',
    description: 'Protect what\nmatters.',
  },
  {
    label: 'CLARITY',
    description: 'Simplify and\nsee clearly.',
  },
  {
    label: 'OUTPUT',
    description: 'Build what\nendures.',
  },
];

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    heading: 'Explore',
    links: [
      { label: 'Books', href: '#/books' },
      { label: 'Systems', href: '#principles' },
      { label: 'Library', href: '#/library' },
      { label: 'New Releases', href: '#books' },
    ],
  },
  {
    heading: 'Press',
    links: [
      { label: 'About', href: '#/about' },
      { label: 'Philosophy', href: '#philosophy' },
      { label: 'Authors', href: '#' },
      { label: 'Contact', href: '#' },
    ],
  },
  {
    heading: 'Support',
    links: [
      { label: 'FAQ', href: '#' },
      { label: 'Delivery', href: '#' },
      { label: 'Licensing', href: '#' },
      { label: 'Privacy', href: '#' },
    ],
  },
];
