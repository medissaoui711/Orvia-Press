import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { CrosshairMark } from './BrandMark';
import { NewsletterEnvelopeOrbit } from './OrbitMotifs';
import { Reveal } from './Reveal';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden border-t border-[#14150D]/10 bg-[#F2ECDE]"
    >
      {/* Registration crosshair marks */}
      <CrosshairMark className="absolute left-5 top-5 hidden text-[#14150D]/18 xl:block" />
      <CrosshairMark className="absolute right-5 top-5 hidden text-[#14150D]/18 xl:block" />
      <CrosshairMark className="absolute bottom-5 right-5 hidden text-[#14150D]/18 xl:block" />

      <div className="relative z-10 mx-auto max-w-[1280px] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Newsletter Form */}
          <Reveal className="lg:col-span-6">
            <div className="mb-5 flex items-center gap-3.5">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#FF4A10]" />
              <h2
                id="newsletter-heading"
                className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]"
              >
                THE ORVIA LETTER
              </h2>
            </div>

            <h3 className="font-serif text-[38px] font-medium leading-[1.04] tracking-[-0.015em] text-[#14150D] sm:text-[48px] lg:text-[52px]">
              Ideas for <em className="font-normal italic">focused,</em>
              <br />
              independent work.
            </h3>

            <p className="mt-5 max-w-[46ch] font-sans text-[14px] leading-[1.68] text-[#14150D]/76 sm:text-[14.5px]">
              A monthly note on systems, attention, and building a business of one — coming soon.
              No noise. Just clarity.
            </p>

            {/* Form */}
            <form
              onSubmit={handleSubmit}
              className="mt-7 flex max-w-[460px] flex-col gap-3 sm:flex-row sm:items-center"
            >
              <label htmlFor="orvia-letter-email" className="sr-only">
                Your email address
              </label>
              <input
                id="orvia-letter-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (submitted) setSubmitted(false);
                }}
                placeholder="Your email address"
                className="h-[46px] flex-1 rounded-[4px] border border-[#14150D]/45 bg-[#F2ECDE] px-4 font-sans text-[13.5px] text-[#14150D] placeholder:text-[#14150D]/55 transition-colors focus:border-[#FF4A10] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex h-[46px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FF4A10] px-6 font-sans text-[13px] font-medium text-[#F2ECDE] transition-opacity duration-200 hover:opacity-90"
              >
                {submitted ? (
                  <>
                    <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                    <span>Coming soon</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <p className="mt-3.5 font-sans text-[12px] text-[#14150D]/68" aria-live="polite">
              {submitted
                ? 'Sign-up is not live yet — this preview does not store or send your email.'
                : 'The monthly letter is coming soon. Sign-ups are not connected to a mail server yet.'}
            </p>
          </Reveal>

          {/* Right Column: Envelope Orbital Graphic & Quote */}
          <Reveal
            delayMs={100}
            className="relative flex flex-col items-center justify-center lg:col-span-6"
          >
            <div className="flex w-full max-w-[440px] flex-col items-center">
              <NewsletterEnvelopeOrbit className="h-auto w-full" />
              <div className="mt-2 flex flex-col items-center text-center">
                <p className="font-serif text-[22px] font-normal italic leading-[1.2] text-[#14150D] sm:text-[25px]">
                  “One thoughtful email,
                  <br />
                  once a month.”
                </p>
                <span aria-hidden="true" className="mt-3 h-[1px] w-16 bg-[#FF4A10]/70" />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
