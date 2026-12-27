import React, { useState } from 'react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { CrosshairMark } from './BrandMark';
import { Reveal } from './Reveal';

interface AboutPrinciple {
  number: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const ABOUT_PRINCIPLES: AboutPrinciple[] = [
  {
    number: '01',
    titleLine1: 'One book',
    titleLine2: 'a month',
    description:
      'We publish deliberately — one considered title each month. No filler, no volume for volume’s sake. Each book earns its place.',
  },
  {
    number: '02',
    titleLine1: 'Systems not',
    titleLine2: 'motivation',
    description:
      'Motivation fades. Systems stay. Our books give you frameworks, routines, and structures you can return to daily.',
  },
  {
    number: '03',
    titleLine1: 'Designed to',
    titleLine2: 'be used',
    description:
      'Every Orvia book is a working tool — clean typography, clear hierarchy, and space to think. Made to be annotated, referenced, and lived with.',
  },
];

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'delivery',
    question: 'How do I receive my book after purchase?',
    answer:
      'Immediately after checkout you’ll receive an email with your download links. Your books are delivered digitally — no shipping, no waiting — and you can access them anytime from the link in your library email.',
  },
  {
    id: 'formats',
    question: 'What formats are included?',
    answer:
      'Every edition includes both PDF and ePub, formatted cleanly for desktops, tablets, phones, and e-readers. All files are DRM-free so you can read and annotate them on every device you own.',
  },
  {
    id: 'refund',
    question: 'What is your refund policy?',
    answer:
      'Payment is not open yet, so no refund policy is in force. The policy will be published here before the first sale.',
  },
  {
    id: 'updates',
    question: 'Do books receive updates?',
    answer:
      'Yes. Whenever a book you own is revised or expanded, the new edition is added to your library automatically at no extra cost.',
  },
];

/**
 * Calm editorial right-side orbital motif for the About hero.
 */
const AboutHeroOrbit: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 540 360"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    <circle cx="340" cy="175" r="165" stroke="#14150D" strokeOpacity="0.06" strokeWidth="0.85" />
    <circle cx="340" cy="175" r="122" stroke="#14150D" strokeOpacity="0.05" strokeWidth="0.8" />
    <ellipse
      cx="270"
      cy="185"
      rx="240"
      ry="80"
      transform="rotate(-24 270 185)"
      stroke="#14150D"
      strokeOpacity="0.34"
      strokeWidth="0.9"
    />
    <ellipse
      cx="274"
      cy="192"
      rx="214"
      ry="64"
      transform="rotate(-22 274 192)"
      stroke="#FF4A10"
      strokeOpacity="0.54"
      strokeWidth="0.9"
    />
    <circle cx="458" cy="70" r="10.5" fill="#FF4A10" />
    <circle cx="242" cy="264" r="4" fill="#14150D" />
  </svg>
);

/**
 * Wide sweeping orbital rings for the dark Green Belief section.
 */
const BeliefOrbitBg: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 1280 520"
    className={`pointer-events-none select-none overflow-visible ${className}`}
    fill="none"
  >
    <circle cx="640" cy="260" r="420" stroke="#F2ECDE" strokeOpacity="0.08" strokeWidth="0.9" />
    <ellipse
      cx="640"
      cy="275"
      rx="610"
      ry="210"
      transform="rotate(-14 640 275)"
      stroke="#D6E44A"
      strokeOpacity="0.46"
      strokeWidth="1"
    />
    <ellipse
      cx="650"
      cy="260"
      rx="520"
      ry="170"
      transform="rotate(-16 650 260)"
      stroke="#F2ECDE"
      strokeOpacity="0.16"
      strokeWidth="0.9"
    />
    <ellipse
      cx="625"
      cy="285"
      rx="460"
      ry="135"
      transform="rotate(-12 625 285)"
      stroke="#D6E44A"
      strokeOpacity="0.24"
      strokeWidth="0.85"
    />
    <circle cx="902" cy="68" r="15" fill="#FF4A10" />
  </svg>
);

export const AboutPage: React.FC = () => {
  // First FAQ item open by default as requested in Message 05.
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className="bg-[#F2ECDE] text-[#14150D]">
      {/* Section 1: Manifesto Hero (2 columns on desktop, 1 column on mobile) */}
      <section aria-labelledby="about-title" className="relative overflow-hidden bg-[#F2ECDE]">
        <CrosshairMark className="absolute left-5 top-5 hidden text-[#14150D]/16 xl:block" />
        <CrosshairMark className="absolute right-5 top-5 hidden text-[#14150D]/16 xl:block" />

        <div className="mx-auto max-w-[1280px] px-5 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-20 lg:px-12 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Eyebrow, Display Heading, 2-Column Manifesto */}
            <div className="relative z-10 lg:col-span-7">
              <div className="mb-5 flex items-center gap-3.5 sm:mb-6">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#FF4A10]" />
                <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">
                  ABOUT ORVIA PRESS
                </span>
              </div>

              <h1
                id="about-title"
                className="font-serif text-[46px] font-medium leading-[0.98] tracking-[-0.02em] text-[#14150D] sm:text-[62px] lg:text-[72px]"
              >
                A publishing house
                <br />
                for the <em className="font-normal italic">one-person</em>
                <br />
                <em className="font-normal italic">era</em>
                <span className="text-[#FF4A10]">.</span>
              </h1>

              {/* Two Manifesto Columns (stacks to 1 column on mobile) */}
              <div className="mt-10 grid grid-cols-1 gap-7 border-t border-[#14150D]/10 pt-8 sm:grid-cols-2 sm:gap-0 lg:mt-12">
                <p className="font-sans text-[14px] leading-[1.72] text-[#14150D]/78 sm:border-r sm:border-[#14150D]/12 sm:pr-8">
                  Orvia Press was founded on a simple observation: some of the most meaningful work
                  today is built by one person — not a team of hundreds, but a focused individual
                  with a clear system, a quiet discipline, and a long horizon.
                </p>
                <p className="font-sans text-[14px] leading-[1.72] text-[#14150D]/78 sm:pl-8">
                  We publish practical books for creators, founders, and independent professionals
                  who work on their own terms. Every title is designed to be clear, considered, and
                  immediately usable — an operating system for meaningful work, not another shelf
                  of inspiration.
                </p>
              </div>
            </div>

            {/* Right Column: Calm Orbital Motif & EST. 2026 Stamp */}
            <div className="relative flex flex-col items-center justify-center lg:col-span-5 lg:items-end">
              <div className="w-full max-w-[440px] lg:max-w-[500px]">
                <AboutHeroOrbit className="h-auto w-full" />
              </div>
              <div className="mt-2 inline-flex items-center gap-2.5 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-[#14150D]/72">
                <span>EST. 2026</span>
                <span aria-hidden="true" className="text-[#14150D]/32">
                  —
                </span>
                <span>INDEPENDENT PUBLISHING</span>
                <span
                  aria-hidden="true"
                  className="ml-0.5 h-[5px] w-[5px] rounded-full bg-[#FF4A10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Principles (01, 02, 03) */}
      <section
        aria-labelledby="about-principles-heading"
        className="relative border-t border-[#F2ECDE]/12 bg-[#163B33] py-16 text-[#F2ECDE] sm:py-20 lg:py-24"
      >
        <CrosshairMark className="absolute left-5 top-5 hidden text-[#F2ECDE]/16 xl:block" />
        <CrosshairMark className="absolute right-5 top-5 hidden text-[#F2ECDE]/16 xl:block" />

        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-wrap items-center justify-between gap-4 sm:mb-14">
            <div className="flex items-center gap-3.5">
              <span aria-hidden="true" className="h-[1px] w-7 bg-[#D6E44A]" />
              <h2
                id="about-principles-heading"
                className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#D6E44A]"
              >
                OUR PRINCIPLES
              </h2>
            </div>

            <p className="font-serif text-[16px] italic text-[#F2ECDE]/76">
              What guides every book we make.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-0">
            {ABOUT_PRINCIPLES.map((item, idx) => (
              <Reveal key={item.number} delayMs={idx * 80}>
                <article
                  className={`flex h-full flex-col ${
                    idx === 0
                      ? 'md:pr-9 lg:pr-12'
                      : idx === 1
                        ? 'border-t border-[#F2ECDE]/16 pt-9 md:border-t-0 md:border-l md:pt-0 md:px-9 lg:px-12'
                        : 'border-t border-[#F2ECDE]/16 pt-9 md:border-t-0 md:border-l md:pt-0 md:pl-9 lg:pl-12'
                  }`}
                >
                  <span className="font-serif text-[52px] font-medium leading-none tabular-nums text-[#D6E44A] sm:text-[58px]">
                    {item.number}
                  </span>

                  <div aria-hidden="true" className="mt-5 h-[1px] w-full bg-[#F2ECDE]/16" />

                  <h3 className="mt-6 font-serif text-[29px] font-medium leading-[1.12] text-[#F2ECDE] sm:text-[32px]">
                    {item.titleLine1}
                    <br />
                    {item.titleLine2}
                  </h3>

                  <p className="mt-4 max-w-[32ch] font-sans text-[13.5px] leading-[1.68] text-[#F2ECDE]/76">
                    {item.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Full-Width Dark Green Belief Band */}
      <section
        aria-labelledby="about-belief-heading"
        className="relative overflow-hidden border-t border-[#F2ECDE]/12 bg-[#163B33] py-20 text-[#F2ECDE] sm:py-28 lg:py-32"
      >
        {/* Orbital rings & orange satellite dot */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
        >
          <BeliefOrbitBg className="h-auto w-[1320px] max-w-none opacity-95" />
        </div>

        <div className="relative z-10 mx-auto max-w-[920px] px-5 text-center sm:px-8">
          <div className="mb-8 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="h-[1px] w-7 bg-[#F2ECDE]/35" />
            <h2
              id="about-belief-heading"
              className="font-sans text-[10.5px] font-medium uppercase tracking-[0.28em] text-[#D6E44A]"
            >
              OUR BELIEF
            </h2>
            <span aria-hidden="true" className="h-[1px] w-7 bg-[#F2ECDE]/35" />
          </div>

          <blockquote className="font-serif text-[36px] font-normal leading-[1.14] tracking-[-0.015em] text-[#F2ECDE] sm:text-[50px] lg:text-[58px]">
            We believe the future will be built by
            <br className="hidden sm:inline" />{' '}
            <em className="font-normal italic text-[#D6E44A]">individuals with clarity,</em>
            <br className="hidden sm:inline" /> not by noise<span className="text-[#D6E44A]">.</span>
          </blockquote>

          <p className="mt-9 font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#F2ECDE]/82">
            — THE ORVIA PRESS MANIFESTO
          </p>

          <p className="mt-3.5 font-sans text-[9.5px] font-medium uppercase tracking-[0.26em] text-[#F2ECDE]/56">
            CONCENTRATION
            <span aria-hidden="true" className="mx-2.5 text-[#D6E44A]">
              ·
            </span>
            CLARITY
            <span aria-hidden="true" className="mx-2.5 text-[#D6E44A]">
              ·
            </span>
            OUTPUT
          </p>
        </div>
      </section>

      {/* Section 4: FAQ Accordion ("Good to know, before you read.") */}
      <section
        aria-labelledby="about-faq-heading"
        className="relative bg-[#F2ECDE] py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro Column */}
            <div className="lg:col-span-5">
              <div className="mb-5 flex items-center gap-3.5">
                <span aria-hidden="true" className="h-[1px] w-7 bg-[#FF4A10]" />
                <span className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">
                  QUESTIONS
                </span>
              </div>

              <h2
                id="about-faq-heading"
                className="font-serif text-[42px] font-medium leading-[1.04] tracking-[-0.015em] text-[#14150D] sm:text-[52px]"
              >
                Good to know,
                <br />
                <em className="font-normal italic">before you read</em>
                <span className="text-[#FF4A10]">.</span>
              </h2>

              <p className="mt-5 max-w-[34ch] font-sans text-[14px] leading-[1.66] text-[#14150D]/74">
                Everything about how our books reach you — clearly answered.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4 font-sans text-[12.5px]">
                <span className="border-b border-[#14150D]/28 pb-0.5 text-[#14150D]/76">
                  Still have a question?
                </span>
                <a
                  href="#"
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-center gap-1.5 font-medium text-[#FF4A10] transition-opacity hover:opacity-75"
                >
                  <span>Contact us</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Right Accordion Column */}
            <div className="border-t border-[#14150D]/12 lg:col-span-7">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const triggerId = `faq-trigger-${item.id}`;

                return (
                  <div key={item.id} className="border-b border-[#14150D]/12">
                    <h3 className="m-0">
                      <button
                        id={triggerId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleFaq(item.id)}
                        className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors hover:text-[#14150D]/80"
                      >
                        <span className="font-serif text-[22px] font-medium leading-[1.22] text-[#14150D] sm:text-[26px]">
                          {item.question}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                            isOpen
                              ? 'bg-[#14150D] text-[#F2ECDE]'
                              : 'border border-[#14150D]/32 text-[#14150D]'
                          }`}
                        >
                          {isOpen ? (
                            <Minus className="h-3.5 w-3.5" strokeWidth={1.8} />
                          ) : (
                            <Plus className="h-3.5 w-3.5" strokeWidth={1.7} />
                          )}
                        </span>
                      </button>
                    </h3>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[58ch] pb-6 font-sans text-[13.5px] leading-[1.7] text-[#14150D]/74">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
