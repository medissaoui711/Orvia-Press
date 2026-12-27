# ORVIA PRESS

Books for the one-person advantage.

An independent digital publishing house for professionals and solopreneurs. Practical systems for attention, independence, and calm ambition, published one book at a time. Built with React 19, TypeScript, Tailwind CSS v4, and Vite.

Live site: https://orvia-press.pages.dev/

## Current status

Orvia Press replaced the earlier Paper & Ink storefront as the owner's publishing platform. The catalog today contains **one real release**, **one coming-soon title with a free sample**, and **six roadmap titles** that are not yet in production and are not for sale.

- **First real release:** *Answer Faster, Stay Human* by Mohamed Issaoui — a practical guide to automating customer service with AI for small businesses, without sounding like a robot. 167 pages, PDF + ePub, launch price $19 (regular $24), with a free first-chapter sample. Disclosure shown on the book page: the book was generated with artificial intelligence and edited and approved by Mohamed Issaoui.
- **Coming soon:** *Priced to Be Chosen* — freelance pricing and Upwork proposals that earn a reply. A free 5-page diagnostic sample is available; planned launch price $24 (regular $29). The book is in preparation and is not for sale yet.
- **Roadmap:** six titles (*Deep Focus OS*, *The Solo Founder*, *Prompt to Profit*, *Money Rewired*, *The Automated Freelancer*, *Quiet Morning Systems*) shown without sale prices or delivery claims. Roadmap titles enter production only after demand analysis.

**Not live yet — stated plainly so this README never claims more than the site does:**

- **Payment is being set up.** No payment is taken yet; checkout ends in a demo confirmation and charges nothing.
- **Digital delivery is not enabled.** There is no protected download or email delivery after purchase yet.
- **No refund policy is in force**, because payment is not open. The policy will be published before the first sale.
- **The personal library is a preview** with demo account data and demo PDF/ePub actions; there are no real accounts or owned books yet.
- **The newsletter form is local only**; subscribing changes the button state in the browser and does not send the address to a server.
- **The sample-page waitlist is local only**; signups are stored in the visitor's browser until a server counter is migrated. The existing validation gate and its counter remain untouched.

## Screens & Routes

Routing is hash-based; each screen below is a hash route on the single-page app, not a separate server URL.

| Screen | Route | Description |
| --- | --- | --- |
| Homepage | `#/` | Hero introduction featuring the first real release, principles, coming-soon and roadmap titles, press philosophy, and the (local-only) newsletter form |
| Book Page — *Answer Faster, Stay Human* | `#/books/answer-faster-stay-human` | First real release: cover, specs (167 pages, PDF + ePub), eleven-chapter index, author note, AI-generation disclosure, free sample, and honest "payment being set up" status |
| The Library (Catalog) | `#/books` | One real release, one coming-soon title with sample, and six roadmap titles, with category filters, live search, and sorting |
| Sample Page — *Priced to Be Chosen* | `#/sample/priced-to-be-chosen` | Free 5-page diagnostic sample and a local-only waitlist form for the second book, in preparation and not for sale |
| Cart & Checkout | `#/checkout` | Step bar, item management, email validation, and a demo confirmation — no payment is charged |
| Personal Library | `#/library` | Preview only: demo account, continue-reading card, status filters, and demo PDF/ePub actions with no files attached |
| About & Trust | `#/about` | Press manifesto, three principles, belief band, and an interactive FAQ accordion, including the current refund position |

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
    ├── 07-readme-report.md
    ├── 08-transition-first-release-report.md
    └── 09-hero-book-3d-report.md
```

Note: the design screenshots under `docs/design/` predate the first real release and show the earlier design phase; the live site and the "Current status" section above are the source of truth for what is published today.
