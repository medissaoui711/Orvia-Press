# ORVIA PRESS

<p align="center"><img src="docs/design/readme/orvia-homepage.jpg" alt="ORVIA PRESS homepage — Books for the one-person advantage" width="830"></p>

Books for the one-person advantage.

An independent digital publishing house for professionals and solopreneurs. Practical systems for attention, independence, and calm ambition, published one book at a time. Built with React 19, TypeScript, Tailwind CSS v4, and Vite.

## Screens & Routes

| Screen | Route | Description |
| --- | --- | --- |
| Homepage | `#/` | Hero introduction, principles, latest releases, press philosophy, and newsletter form |
| Book Page — *Deep Focus OS* | `#/books/deep-focus-os` | 3D cover & interactive spread/back preview, specs, six-chapter index, quote banner |
| The Library (Catalog) | `#/books` | Full 6-book catalog with category filters, live search, and sorting |
| Cart & Checkout | `#/checkout` | Step bar, item management, companion suggestion, email validation, demo confirmation |
| Personal Library | `#/library` | Continue reading card, status filters, 4-book owned shelf with demo PDF/ePub actions, account panel |
| About & Trust | `#/about` | Press manifesto, three principles, belief band, and interactive FAQ accordion |

Unrecognized hash routes display a calm *Page not found* view with links back to the homepage and catalog.

## Commands

```bash
npm install     # Install dependencies
npm run dev     # Start local Vite dev server on port 3000
npm run build   # Build production bundle into dist/
npm run lint    # Run TypeScript type check (tsc --noEmit)
```

## Documentation Structure

```text
docs/
├── design/
│   ├── ORVIA_PRESS_Design_Book.pdf
│   ├── readme/
│   │   └── orvia-homepage.jpg
│   └── screens/
│       ├── 01-homepage.png
│       ├── 02-book-page.png
│       ├── 03-catalog.png
│       ├── 04-checkout.png
│       ├── 05-personal-library.png
│       └── 06-about.png
└── reports/
    ├── 00-homepage-report.md
    ├── 01-book-page-report.md
    ├── 02-catalog-report.md
    ├── 03-checkout-report.md
    ├── 04-personal-library-report.md
    ├── 05-about-report.md
    ├── 06-review-report.md
    └── 07-readme-report.md
```
