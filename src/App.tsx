/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { AboutPage } from './components/AboutPage';
import { BookPage } from './components/BookPage';
import { CatalogPage } from './components/CatalogPage';
import { CheckoutPage } from './components/CheckoutPage';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { LatestReleasesSection } from './components/LatestReleasesSection';
import { Navbar } from './components/Navbar';
import { NewsletterSection } from './components/NewsletterSection';
import { PersonalLibraryPage } from './components/PersonalLibraryPage';
import { PhilosophySection } from './components/PhilosophySection';
import { PrinciplesSection } from './components/PrinciplesSection';
import { SamplePage } from './components/SamplePage';
import { BOOKS_BY_ID, DEEP_FOCUS_OS, type BookId } from './data/books';

export type AppView =
  | 'home'
  | 'catalog'
  | 'book'
  | 'checkout'
  | 'library'
  | 'about'
  | 'sample'
  | 'not-found';

const CATALOG_ROUTE = '#/books';
const LIBRARY_ROUTE = '#/library';
const ABOUT_ROUTE = '#/about';
const CHECKOUT_ROUTE = '#/checkout';
const SAMPLE_ROUTE = '#/sample/priced-to-be-chosen';
const CART_STORAGE_KEY = 'orvia-press-cart-v1';
const HOME_ANCHORS = new Set(['#books', '#principles', '#philosophy', '#newsletter']);

const resolveView = (hash: string): AppView => {
  if (!hash || hash === '#' || hash === '#/' || HOME_ANCHORS.has(hash)) return 'home';
  if (hash === DEEP_FOCUS_OS.href) return 'book';
  if (hash === CATALOG_ROUTE) return 'catalog';
  if (hash === LIBRARY_ROUTE) return 'library';
  if (hash === ABOUT_ROUTE) return 'about';
  if (hash === CHECKOUT_ROUTE) return 'checkout';
  if (hash === SAMPLE_ROUTE) return 'sample';
  return 'not-found';
};

const loadStoredCart = (): BookId[] => {
  if (typeof window === 'undefined') return [DEEP_FOCUS_OS.id];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [DEEP_FOCUS_OS.id];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [DEEP_FOCUS_OS.id];
    const valid = parsed.filter(
      (id): id is BookId => typeof id === 'string' && id in BOOKS_BY_ID
    );
    return valid;
  } catch {
    return [DEEP_FOCUS_OS.id];
  }
};

export default function App() {
  const [view, setView] = useState<AppView>(() =>
    typeof window !== 'undefined' ? resolveView(window.location.hash) : 'home'
  );
  const [cartIds, setCartIds] = useState<BookId[]>(loadStoredCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartIds));
    } catch {
      // Storage may be unavailable in restricted contexts; keep in-memory state cleanly.
    }
  }, [cartIds]);

  useEffect(() => {
    const syncRoute = () => {
      const nextView = resolveView(window.location.hash);
      setView(nextView);
      if (nextView !== 'home') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };

    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  const handleNavigate = useCallback((href: string) => {
    if (href === '#/' || href === '') {
      window.location.hash = '';
      setView('home');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (href === '#') {
      return;
    }

    if (href === DEEP_FOCUS_OS.href) {
      window.location.hash = href;
      setView('book');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href === CATALOG_ROUTE) {
      window.location.hash = href;
      setView('catalog');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href === LIBRARY_ROUTE) {
      window.location.hash = href;
      setView('library');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href === ABOUT_ROUTE) {
      window.location.hash = href;
      setView('about');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href === CHECKOUT_ROUTE) {
      window.location.hash = href;
      setView('checkout');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    if (href === SAMPLE_ROUTE) {
      window.location.hash = href;
      setView('sample');
      window.scrollTo({ top: 0, behavior: 'auto' });
      return;
    }

    // Section anchor link on Homepage (e.g. #books, #principles, #philosophy)
    if (HOME_ANCHORS.has(href)) {
      const targetId = href.slice(1);
      const currentView = resolveView(window.location.hash);
      window.location.hash = href;
      if (currentView !== 'home') {
        setView('home');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          });
        });
      } else {
        document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    window.location.hash = href;
    setView('not-found');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleGetBook = useCallback(() => {
    setCartIds((prev) =>
      prev.includes(DEEP_FOCUS_OS.id) ? prev : [DEEP_FOCUS_OS.id, ...prev]
    );
    handleNavigate(CHECKOUT_ROUTE);
  }, [handleNavigate]);

  const handleAddCartItem = useCallback((id: BookId) => {
    setCartIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const handleRemoveCartItem = useCallback((id: BookId) => {
    setCartIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const handleResetCart = useCallback(() => {
    setCartIds([DEEP_FOCUS_OS.id]);
  }, []);

  const navbarActiveView = view === 'not-found' || view === 'sample' ? undefined : view;

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#0A1F44]">
      <Navbar activeView={navbarActiveView} onNavigate={handleNavigate} />
      <main>
        {view === 'book' && (
          <BookPage
            onBackHome={() => handleNavigate('#/')}
            onOpenCatalog={() => handleNavigate(CATALOG_ROUTE)}
            onGetBook={handleGetBook}
          />
        )}
        {view === 'catalog' && <CatalogPage onOpenBook={handleNavigate} />}
        {view === 'sample' && <SamplePage />}
        {view === 'library' && <PersonalLibraryPage onNavigate={handleNavigate} />}
        {view === 'about' && <AboutPage />}
        {view === 'checkout' && (
          <CheckoutPage
            cartIds={cartIds}
            onAddItem={handleAddCartItem}
            onRemoveItem={handleRemoveCartItem}
            onResetCart={handleResetCart}
            onNavigate={handleNavigate}
          />
        )}
        {view === 'not-found' && (
          <section
            aria-labelledby="not-found-heading"
            className="mx-auto flex max-w-[680px] flex-col items-center px-5 py-24 text-center sm:px-8 sm:py-32"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 96 96"
              className="mb-8 h-20 w-20 text-[#0A1F44]"
              fill="none"
            >
              <circle cx="48" cy="48" r="36" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.9" />
              <ellipse
                cx="48"
                cy="48"
                rx="40"
                ry="15"
                transform="rotate(-24 48 48)"
                stroke="#D99A26"
                strokeOpacity="0.62"
                strokeWidth="0.9"
              />
              <circle cx="74" cy="31" r="3.4" fill="#D99A26" />
            </svg>

            <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#8F600B]">
              404 — NOT FOUND
            </span>
            <h1
              id="not-found-heading"
              className="mt-4 font-serif text-[44px] font-medium leading-[1.04] text-[#0A1F44] sm:text-[54px]"
            >
              Page not <em className="font-normal italic">found</em>
              <span className="text-[#D99A26]">.</span>
            </h1>
            <p className="mt-4 max-w-[40ch] font-sans text-[14.5px] leading-[1.68] text-[#0A1F44]/74">
              The page you’re looking for doesn’t exist or may have moved.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
              <a
                href="#/"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate('#/');
                }}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#0A1F44] px-7 py-3 font-sans text-[13px] font-medium text-[#FAF6EE] transition-colors hover:bg-[#071734]"
              >
                <span>Return to Home</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
              <a
                href={CATALOG_ROUTE}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigate(CATALOG_ROUTE);
                }}
                className="editorial-link font-sans text-[13px] font-medium text-[#0A1F44] transition-opacity hover:opacity-75"
              >
                <span>Browse Books</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          </section>
        )}
        {view === 'home' && (
          <>
            <HeroSection onNavigate={handleNavigate} />
            <PrinciplesSection />
            <LatestReleasesSection onNavigate={handleNavigate} />
            <PhilosophySection />
            <NewsletterSection />
          </>
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
