import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Download,
  FileText,
  Globe,
  Lock,
  Mail,
  Plus,
  RotateCcw,
  ShieldCheck,
  X,
  Zap,
} from 'lucide-react';
import { BOOKS_BY_ID, DEEP_FOCUS_OS, type BookId } from '../data/books';
import { BookCoverArt } from './BookCoverArt';
import { CrosshairMark } from './BrandMark';
import { PhilosophyOrbitBg } from './OrbitMotifs';

interface CheckoutPageProps {
  cartIds: BookId[];
  onRemoveItem: (id: BookId) => void;
  onAddItem: (id: BookId) => void;
  onResetCart: () => void;
  onNavigate: (href: string) => void;
}

const SUGGESTION_ID: BookId = 'quiet-morning-systems';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const ScaledMiniCover: React.FC<{ bookId: BookId; variant: 'item' | 'summary' }> = ({
  bookId,
  variant,
}) => {
  // Reuses the canonical BookCoverArt component cleanly without duplicating cover SVGs.
  if (variant === 'summary') {
    return (
      <div className="relative flex h-[62px] w-[46px] shrink-0 items-center justify-center overflow-hidden rounded-[2px]">
        <div className="origin-center scale-[0.38] sm:scale-[0.29] lg:scale-[0.25]">
          <BookCoverArt bookId={bookId} size="catalog" />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-[118px] w-[88px] shrink-0 items-center justify-center sm:h-[132px] sm:w-[98px]">
      <div className="origin-center scale-[0.68] sm:scale-[0.6]">
        <BookCoverArt bookId={bookId} size="catalog" />
      </div>
    </div>
  );
};

/**
 * Clean monochrome/classic payment method badges matching the reference screenshot.
 */
const PaymentMethodBadges: React.FC = () => (
  <div
    aria-label="Accepted payment methods"
    className="grid grid-cols-6 gap-1.5"
  >
    {/* VISA */}
    <span className="flex h-[26px] items-center justify-center rounded-[3px] bg-[#F2ECDE] px-1 font-sans text-[9px] font-bold tracking-[0.04em] text-[#14150D]">
      VISA
    </span>
    {/* Mastercard */}
    <span className="flex h-[26px] items-center justify-center rounded-[3px] bg-[#F2ECDE] px-1">
      <svg aria-hidden="true" viewBox="0 0 28 18" className="h-[14px] w-[22px]">
        <circle cx="11" cy="9" r="6" fill="#14150D" fillOpacity="0.88" />
        <circle cx="17" cy="9" r="6" fill="#FF4A10" fillOpacity="0.92" />
      </svg>
    </span>
    {/* AMEX */}
    <span className="flex h-[26px] items-center justify-center rounded-[3px] bg-[#F2ECDE] px-1 font-sans text-[7.5px] font-bold tracking-[0.03em] text-[#14150D]">
      AMEX
    </span>
    {/* PayPal */}
    <span className="flex h-[26px] items-center justify-center rounded-[3px] bg-[#F2ECDE] px-1 font-serif text-[8.5px] font-semibold italic text-[#14150D]">
      PayPal
    </span>
    {/* Apple Pay */}
    <span className="flex h-[26px] items-center justify-center rounded-[3px] bg-[#F2ECDE] px-1 font-sans text-[8px] font-semibold tracking-[-0.02em] text-[#14150D]">
      Pay
    </span>
    {/* Google Pay */}
    <span className="flex h-[26px] items-center justify-center rounded-[3px] bg-[#F2ECDE] px-1 font-sans text-[7.5px] font-semibold tracking-[-0.01em] text-[#14150D]">
      G Pay
    </span>
  </div>
);

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cartIds,
  onRemoveItem,
  onAddItem,
  onResetCart,
  onNavigate,
}) => {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [orderCompleted, setOrderCompleted] = useState(false);

  const cartBooks = useMemo(
    () => cartIds.map((id) => BOOKS_BY_ID[id]).filter(Boolean),
    [cartIds]
  );

  const suggestionBook = BOOKS_BY_ID[SUGGESTION_ID];
  const showSuggestion = !cartIds.includes(SUGGESTION_ID) && !orderCompleted;

  const subtotal = useMemo(
    () => cartBooks.reduce((sum, book) => sum + book.priceAmount, 0),
    [cartBooks]
  );

  const isEmailValid = EMAIL_PATTERN.test(email.trim());

  // Determine step indicator progress: 1 Cart -> 2 Details -> 3 Done
  const activeStep: 1 | 2 | 3 = orderCompleted
    ? 3
    : cartBooks.length > 0 && isEmailValid
      ? 2
      : 1;

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (cartBooks.length === 0) return;

    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setEmailError('Please enter a valid email address for delivery.');
      return;
    }

    setEmailError('');
    setOrderCompleted(true);
  };

  const handleResetDemo = () => {
    setOrderCompleted(false);
    setEmailError('');
    onResetCart();
  };

  return (
    <div className="bg-[#F2ECDE] text-[#14150D]">
      {/* Step Progress Bar matching reference */}
      <div className="border-b border-[#14150D]/10 bg-[#F2ECDE]">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8 lg:px-12">
          <ol aria-label="Checkout steps" className="flex items-center gap-3 sm:gap-6">
            {[
              { step: 1, label: 'Cart' },
              { step: 2, label: 'Details' },
              { step: 3, label: 'Done' },
            ].map((item, idx) => {
              const isActive = activeStep === item.step;
              const isDone = activeStep > item.step;
              return (
                <React.Fragment key={item.step}>
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="hidden h-[1px] w-7 bg-[#14150D]/16 sm:inline-block"
                    />
                  )}
                  <li className="flex items-center gap-2">
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full font-sans text-[11px] font-medium tabular-nums transition-colors ${
                        isActive
                          ? 'bg-[#14150D] text-[#F2ECDE]'
                          : isDone
                            ? 'bg-[#FF4A10] text-[#F2ECDE]'
                            : 'border border-[#14150D]/24 text-[#14150D]/58'
                      }`}
                    >
                      {isDone ? (
                        <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                      ) : (
                        item.step
                      )}
                    </span>
                    <span
                      className={`relative font-sans text-[12px] font-medium transition-colors ${
                        isActive ? 'text-[#14150D]' : 'text-[#14150D]/52'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 -bottom-1 h-[1.5px] bg-[#FF4A10]"
                        />
                      )}
                    </span>
                  </li>
                </React.Fragment>
              );
            })}
          </ol>

          <div className="flex items-center gap-1.5 font-sans text-[11.5px] text-[#14150D]/68">
            <Lock className="h-3.5 w-3.5 text-[#FF4A10]" strokeWidth={1.7} aria-hidden="true" />
            <span>Checkout preview</span>
          </div>
        </div>
      </div>

      {/* Main Checkout Canvas */}
      <section aria-labelledby="checkout-heading" className="relative overflow-hidden bg-[#F2ECDE]">
        <CrosshairMark className="absolute left-5 top-5 hidden text-[#14150D]/16 xl:block" />
        <CrosshairMark className="absolute right-5 top-5 hidden text-[#14150D]/16 xl:block" />

        <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-24 lg:px-12 lg:pt-14">
          {orderCompleted ? (
            /* Calm In-Page Demo Order Confirmation (Step 3 Done — no popup, no real payment) */
            <div className="mx-auto max-w-[680px] rounded-[6px] border border-[#14150D]/12 bg-[#14150D]/[0.025] px-6 py-12 text-center sm:px-12 sm:py-16">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#FF4A10]/14 text-[#14150D]">
                <Check className="h-6 w-6 text-[#FF4A10]" strokeWidth={1.9} aria-hidden="true" />
              </div>

              <div className="mt-6 flex items-center justify-center gap-3">
                <span aria-hidden="true" className="h-[1px] w-6 bg-[#FF4A10]" />
                <span className="font-sans text-[10px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">
                  DEMO CONFIRMATION
                </span>
                <span aria-hidden="true" className="h-[1px] w-6 bg-[#FF4A10]" />
              </div>

              <h1
                id="checkout-heading"
                className="mt-4 font-serif text-[42px] font-medium leading-[1.04] text-[#14150D] sm:text-[52px]"
              >
                Order <em className="font-normal italic">confirmed</em>
                <span className="text-[#FF4A10]">.</span>
              </h1>

              <p className="mx-auto mt-4 max-w-[46ch] font-sans text-[14.5px] leading-[1.68] text-[#14150D]/74">
                Your digital editions are ready to be sent to{' '}
                <strong className="font-medium text-[#14150D]">{email.trim()}</strong>. No payment
                was charged — checkout is currently in preview mode.
              </p>

              {/* Confirmed Order Summary List */}
              <div className="mx-auto mt-8 max-w-[440px] divide-y divide-[#14150D]/10 border-t border-b border-[#14150D]/10 text-left">
                {cartBooks.map((book) => (
                  <div key={book.id} className="flex items-center justify-between gap-4 py-3.5">
                    <div>
                      <p className="font-serif text-[19px] font-medium text-[#14150D]">
                        {book.title}
                      </p>
                      <p className="font-sans text-[11px] text-[#14150D]/60">
                        Digital Edition (PDF + ePub)
                      </p>
                    </div>
                    <span className="font-sans text-[13.5px] font-medium tabular-nums text-[#14150D]">
                      {book.price}
                    </span>
                  </div>
                ))}
                <div className="flex items-center justify-between py-4">
                  <span className="font-serif text-[20px] text-[#14150D]">Total</span>
                  <span className="font-serif text-[24px] font-medium tabular-nums text-[#14150D]">
                    ${subtotal} USD
                  </span>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#/books"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/books');
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#14150D] px-6 py-2.5 font-sans text-[13px] font-medium text-[#F2ECDE] transition-colors hover:bg-[#14150D]/88"
                >
                  <span>Return to Library</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="editorial-link font-sans text-[13px] font-medium text-[#FF4A10] transition-opacity hover:opacity-75"
                >
                  <span>Review cart again</span>
                </button>
              </div>
            </div>
          ) : cartBooks.length === 0 ? (
            /* Elegant Empty Cart State */
            <div className="mx-auto flex max-w-[540px] flex-col items-center py-20 text-center">
              <svg
                aria-hidden="true"
                viewBox="0 0 96 96"
                className="mb-7 h-20 w-20 text-[#14150D]"
                fill="none"
              >
                <circle cx="48" cy="48" r="36" stroke="currentColor" strokeOpacity="0.14" strokeWidth="0.9" />
                <ellipse
                  cx="48"
                  cy="48"
                  rx="40"
                  ry="15"
                  transform="rotate(-24 48 48)"
                  stroke="#FF4A10"
                  strokeOpacity="0.58"
                  strokeWidth="0.9"
                />
                <circle cx="74" cy="31" r="3.2" fill="#FF4A10" />
              </svg>

              <h1
                id="checkout-heading"
                className="font-serif text-[42px] font-medium leading-[1.06] text-[#14150D] sm:text-[50px]"
              >
                Your order is <em className="font-normal italic">empty</em>
                <span className="text-[#FF4A10]">.</span>
              </h1>

              <p className="mt-4 max-w-[38ch] font-sans text-[14.5px] leading-[1.68] text-[#14150D]/72">
                Explore the catalog to add a digital edition to your order.
              </p>

              <a
                href="#/books"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/books');
                }}
                className="mt-8 inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-[#14150D] px-7 py-3 font-sans text-[13px] font-medium text-[#F2ECDE] transition-colors hover:bg-[#14150D]/88"
              >
                <span>Return to Library</span>
                <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
              </a>
            </div>
          ) : (
            /* Main 2-column Checkout Layout */
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Heading, Cart Items, Suggestion Card */}
              <div className="lg:col-span-7">
                <div className="mb-4 flex items-center gap-3.5">
                  <span aria-hidden="true" className="h-[1px] w-7 bg-[#FF4A10]" />
                  <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">
                    ORVIA PRESS — DIGITAL LIBRARY
                  </span>
                </div>

                <h1
                  id="checkout-heading"
                  className="font-serif text-[48px] font-medium leading-[0.98] tracking-[-0.02em] text-[#14150D] sm:text-[62px]"
                >
                  Your <em className="font-normal italic">order</em>
                  <span className="text-[#FF4A10]">.</span>
                </h1>

                <p className="mt-4 max-w-[40ch] font-sans text-[14.5px] leading-[1.66] text-[#14150D]/74">
                  Review your book and complete your details to receive instant access.
                </p>

                {/* Active Cart Item Cards */}
                <div className="mt-9 flex flex-col gap-5">
                  {cartBooks.map((book) => (
                    <article
                      key={book.id}
                      className="flex flex-col gap-5 rounded-[6px] border border-[#14150D]/12 bg-[#14150D]/[0.025] p-5 shadow-[0_10px_28px_-24px_rgba(20,21,13,0.4)] sm:flex-row sm:items-center sm:p-6"
                    >
                      <ScaledMiniCover bookId={book.id} variant="item" />

                      <div className="flex flex-1 flex-col min-w-0">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <span className="font-sans text-[9.5px] font-medium uppercase tracking-[0.22em] text-[#FF4A10]">
                              DIGITAL EDITION
                            </span>
                            <h2 className="mt-1 font-serif text-[26px] font-medium leading-[1.12] text-[#14150D] sm:text-[28px]">
                              {book.title}
                            </h2>
                            <p className="mt-1 font-sans text-[12.5px] leading-[1.5] text-[#14150D]/68">
                              {book.subtitle}
                            </p>
                          </div>

                          <span className="shrink-0 font-serif text-[26px] font-medium leading-none tabular-nums text-[#14150D]">
                            {book.price}
                          </span>
                        </div>

                        <div className="mt-3.5 flex items-center gap-2 font-sans text-[11.5px] text-[#14150D]/70">
                          <FileText
                            className="h-3.5 w-3.5 text-[#14150D]/52"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span>PDF + ePub</span>
                          <span aria-hidden="true" className="text-[#14150D]/30">
                            ·
                          </span>
                          <span>Delivery details at launch</span>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#14150D]/8 pt-3.5">
                          <span className="inline-flex items-center gap-1.5 font-sans text-[11px] text-[#14150D]/62">
                            <Download className="h-3 w-3 text-[#FF4A10]" strokeWidth={1.7} aria-hidden="true" />
                            <span>For modern work</span>
                          </span>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(book.id)}
                            className="inline-flex min-h-[34px] items-center gap-1.5 font-sans text-[12px] font-medium text-[#14150D]/72 underline decoration-[#14150D]/25 underline-offset-4 transition-colors hover:text-[#FF4A10] hover:decoration-[#FF4A10]"
                          >
                            <span>Remove</span>
                            <X className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Single Calm Suggestion Card: Complete the System */}
                {showSuggestion && (
                  <div className="relative mt-7 overflow-hidden rounded-[6px] border border-[#14150D]/12 bg-[#14150D]/[0.04] p-5 sm:p-6">
                    {/* Subtle editorial orbit arc behind suggestion */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 420 170"
                      className="pointer-events-none absolute -right-10 top-1/2 h-[190px] w-[420px] -translate-y-1/2 opacity-70"
                      fill="none"
                    >
                      <ellipse
                        cx="240"
                        cy="85"
                        rx="190"
                        ry="62"
                        transform="rotate(-14 240 85)"
                        stroke="#FF4A10"
                        strokeOpacity="0.34"
                        strokeWidth="0.9"
                      />
                    </svg>

                    <div className="relative z-10 mb-3.5 flex items-center gap-3">
                      <span aria-hidden="true" className="h-[1px] w-6 bg-[#FF4A10]" />
                      <span className="font-sans text-[9.5px] font-medium uppercase tracking-[0.24em] text-[#FF4A10]">
                        COMPLETE THE SYSTEM
                      </span>
                    </div>

                    <div className="relative z-10 flex items-center gap-4 sm:gap-6">
                      <ScaledMiniCover bookId={suggestionBook.id} variant="item" />

                      <div className="flex flex-1 flex-col min-w-0">
                        <span className="font-serif text-[13px] italic text-[#14150D]/68">
                          Pairs well with
                        </span>
                        <h3 className="mt-0.5 font-serif text-[22px] font-medium leading-[1.15] text-[#14150D] sm:text-[25px]">
                          {suggestionBook.title}
                        </h3>
                        <p className="mt-1 font-sans text-[12px] text-[#14150D]/68">
                          {suggestionBook.subtitle}
                        </p>
                        <div className="mt-3 flex items-center justify-between">
                          <span className="font-sans text-[14px] font-medium tabular-nums text-[#14150D]">
                            <span aria-hidden="true" className="mr-2 text-[#14150D]/35">
                              —
                            </span>
                            {suggestionBook.price}
                          </span>

                          <button
                            type="button"
                            onClick={() => onAddItem(suggestionBook.id)}
                            aria-label={`Add ${suggestionBook.title} to order`}
                            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#14150D]/28 bg-[#F2ECDE] text-[#14150D] transition-all duration-200 hover:border-[#14150D] hover:bg-[#14150D] hover:text-[#F2ECDE]"
                          >
                            <Plus className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Quiet Trust Line below left column */}
                <p className="mt-6 text-center font-sans text-[11px] text-[#14150D]/68">
                  Delivery after payment opens
                  <span aria-hidden="true" className="mx-2.5 text-[#FF4A10]">
                    ·
                  </span>
                  Read on any device
                  <span aria-hidden="true" className="mx-2.5 text-[#FF4A10]">
                    ·
                  </span>
                  DRM-free files
                </p>
              </div>

              {/* Right Column: Sticky Dark Ink Order Summary Panel */}
              <aside
                aria-label="Order summary"
                className="relative overflow-hidden rounded-[8px] bg-[#14150D] p-6 text-[#F2ECDE] sm:p-8 lg:sticky lg:top-[96px] lg:col-span-5"
              >
                {/* Faint orbital ring accent in top right */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-[140px] -top-[90px] w-[300px] opacity-45"
                >
                  <PhilosophyOrbitBg className="h-auto w-full" />
                </div>

                <div className="relative z-10">
                  <h2 className="font-serif text-[30px] font-normal italic leading-[1.1] text-[#F2ECDE]">
                    Order summary
                  </h2>

                  {/* Mini Line Items */}
                  <div className="mt-6 flex flex-col gap-4 border-b border-[#F2ECDE]/14 pb-6">
                    {cartBooks.map((book) => (
                      <div key={book.id} className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <ScaledMiniCover bookId={book.id} variant="summary" />
                          <div className="min-w-0">
                            <p className="font-serif text-[17px] font-medium leading-[1.2] text-[#F2ECDE]">
                              {book.title}
                            </p>
                            <p className="mt-0.5 font-sans text-[10.5px] text-[#F2ECDE]/68">
                              Digital Edition (PDF + ePub)
                            </p>
                            {book.id === DEEP_FOCUS_OS.id && (
                              <span className="mt-1.5 inline-block font-sans text-[9.5px] tracking-[0.14em] tabular-nums text-[#F2ECDE]/55">
                                {DEEP_FOCUS_OS.volume} — {DEEP_FOCUS_OS.year}
                              </span>
                            )}
                          </div>
                        </div>

                        <span className="shrink-0 font-serif text-[18px] tabular-nums text-[#F2ECDE]">
                          {book.price}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Subtotal / Taxes */}
                  <div className="space-y-3 border-b border-[#F2ECDE]/14 py-5 font-sans text-[12.5px]">
                    <div className="flex items-center justify-between">
                      <span className="text-[#F2ECDE]/78">Subtotal</span>
                      <span className="font-medium tabular-nums text-[#F2ECDE]">${subtotal}</span>
                    </div>
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="block text-[#F2ECDE]/78">Taxes</span>
                        <span className="text-[10.5px] text-[#F2ECDE]/54">
                          Calculated at checkout
                        </span>
                      </div>
                      <span aria-hidden="true" className="text-[#F2ECDE]/54">
                        —
                      </span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="flex items-end justify-between py-5">
                    <div>
                      <span className="block font-serif text-[26px] leading-none text-[#F2ECDE]">
                        Total
                      </span>
                      <span className="mt-1 block font-sans text-[10px] uppercase tracking-[0.18em] text-[#F2ECDE]/56">
                        USD
                      </span>
                    </div>
                    <span className="font-serif text-[34px] font-medium leading-none tabular-nums text-[#F2ECDE]">
                      ${subtotal}
                    </span>
                  </div>

                  {/* Delivery Email Form (No account, no password) */}
                  <form onSubmit={handleSubmit} noValidate className="mt-2">
                    <label
                      htmlFor="checkout-email"
                      className="block font-sans text-[12px] text-[#F2ECDE]/84"
                    >
                      Email for delivery
                    </label>
                    <div className="relative mt-2">
                      <Mail
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F2ECDE]/48"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <input
                        id="checkout-email"
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (emailError) setEmailError('');
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(emailError)}
                        aria-describedby={emailError ? 'checkout-email-error' : undefined}
                        className={`h-[46px] w-full rounded-[5px] border bg-[#14150D] pl-10 pr-4 font-sans text-[13.5px] text-[#F2ECDE] placeholder:text-[#F2ECDE]/38 transition-colors focus:outline-none ${
                          emailError
                            ? 'border-[#FF4A10]'
                            : 'border-[#F2ECDE]/20 focus:border-[#D6E44A]'
                        }`}
                      />
                    </div>
                    {emailError && (
                      <p
                        id="checkout-email-error"
                        role="alert"
                        className="mt-2 font-sans text-[11.5px] text-[#FF4A10]"
                      >
                        {emailError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-4 inline-flex h-[48px] w-full items-center justify-center gap-2.5 rounded-full bg-[#FF4A10] px-6 font-sans text-[13.5px] font-medium text-[#F2ECDE] transition-colors duration-200 hover:bg-[#FF4A10]/90"
                    >
                      <Lock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                      <span>Pay securely</span>
                      <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                    </button>

                    <p className="mt-3 text-center font-sans text-[10.5px] text-[#F2ECDE]/62">
                      Payment is being set up. No payment is taken yet.
                    </p>
                  </form>

                  {/* Payment Method Badges */}
                  <div className="mt-6 border-t border-[#F2ECDE]/12 pt-5">
                    <PaymentMethodBadges />
                  </div>

                  {/* 2x2 Trust Grid */}
                  <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-[#F2ECDE]/12 pt-6 font-sans">
                    <div className="flex items-start gap-2.5">
                      <Zap
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D6E44A]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] font-medium text-[#F2ECDE]">Delivery after payment opens</p>
                        <p className="mt-0.5 text-[10px] leading-[1.45] text-[#F2ECDE]/60">
                          Files sent to your email right away
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <ShieldCheck
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D6E44A]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] font-medium text-[#F2ECDE]">Payment being set up</p>
                        <p className="mt-0.5 text-[10px] leading-[1.45] text-[#F2ECDE]/60">
                          No payment is taken yet
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <RotateCcw
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D6E44A]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] font-medium text-[#F2ECDE]">Refund policy pending</p>
                        <p className="mt-0.5 text-[10px] leading-[1.45] text-[#F2ECDE]/60">
                          Published before the first sale
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <Globe
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#D6E44A]"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-[11px] font-medium text-[#F2ECDE]">
                          Taxes handled worldwide
                        </p>
                        <p className="mt-0.5 text-[10px] leading-[1.45] text-[#F2ECDE]/60">
                          VAT and sales tax calculated fairly
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
