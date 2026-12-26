/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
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
import { DEEP_FOCUS_OS, type BookId } from './data/books';

export type AppView = 'home' | 'catalog' | 'book' | 'checkout' | 'library' | 'about';

const CATALOG_ROUTE = '#/books';
const LIBRARY_ROUTE = '#/library';
const ABOUT_ROUTE = '#/about';
const CHECKOUT_ROUTE = '#/checkout';

const resolveView = (hash: string): AppView => {
  if (hash === DEEP_FOCUS_OS.href) return 'book';
  if (hash === CATALOG_ROUTE) return 'catalog';
  if (hash === LIBRARY_ROUTE) return 'library';
  if (hash === ABOUT_ROUTE) return 'about';
  if (hash === CHECKOUT_ROUTE) return 'checkout';
  return 'home';
};

export default function App() {
  const [view, setView] = useState<AppView>(() =>
    typeof window !== 'undefined' ? resolveView(window.location.hash) : 'home'
  );
  const [cartIds, setCartIds] = useState<BookId[]>([DEEP_FOCUS_OS.id]);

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

    // Section anchor link on Homepage (e.g. #books, #principles, #philosophy)
    if (href.startsWith('#')) {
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
    }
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

  return (
    <div className="min-h-screen bg-[#FAF6EE] text-[#0A1F44]">
      <Navbar activeView={view} onNavigate={handleNavigate} />
      <main>
        {view === 'book' && (
          <BookPage
            onBackHome={() => handleNavigate('#/')}
            onOpenCatalog={() => handleNavigate(CATALOG_ROUTE)}
            onGetBook={handleGetBook}
          />
        )}
        {view === 'catalog' && <CatalogPage onOpenBook={handleNavigate} />}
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
