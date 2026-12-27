import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BookCoverArt } from './BookCoverArt';
import { openEmbeddedPdf } from './openSample';

export const SamplePage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [stage, setStage] = useState('no-views');
  const [priceSignal, setPriceSignal] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    try {
      const key = 'orvia-priced-waitlist-local';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      if (!existing.some((x: { email: string }) => x.email === email)) {
        existing.push({ email, stage, priceSignal, at: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(existing));
      }
    } catch { /* local preview only */ }
    setError('');
    setDone(true);
  };

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8 lg:px-12">
      <p className="font-sans text-[10.5px] font-medium uppercase tracking-[0.26em] text-[#FF4A10]">Coming soon · Validation sample</p>
      <div className="mt-8 grid grid-cols-1 items-start gap-12 md:grid-cols-2">
        <div className="flex justify-center"><BookCoverArt bookId="priced-to-be-chosen" size="hero" /></div>
        <div>
          <h1 className="font-serif text-[44px] font-medium leading-[1.02] text-[#14150D] sm:text-[56px]">Priced to Be Chosen</h1>
          <p className="mt-4 font-sans text-[15px] leading-[1.7] text-[#14150D]/76">
            Freelance pricing and Upwork proposals that earn a reply — without racing to the bottom.
            This book is in preparation and is not for sale yet. Planned launch price $24 (regular $29).
          </p>
          <p className="mt-4 font-sans text-[14px] leading-[1.7] text-[#14150D]/76">
            Read the free 5-page diagnostic, <em>Why Is Nobody Replying?</em>, then join the waitlist.
            Disclosure: the sample was generated with artificial intelligence and edited and approved by Mohamed Issaoui.
            No promise of hiring or income.
          </p>
          <a href="#" onClick={(e) => { e.preventDefault(); void openEmbeddedPdf('priced-diagnostic'); }} className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#14150D] px-7 py-3 font-sans text-[13px] font-medium text-[#F2ECDE] transition-opacity hover:opacity-90">
            <span>Read the free diagnostic</span><ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          {done ? (
            <p className="mt-8 border border-[#14150D]/16 bg-[#F2ECDE] p-5 font-sans text-[14px] text-[#14150D]" role="status">
              You are on the local preview waitlist. Note: this Orvia preview does not yet send signups to a server;
              the live validation gate continues on the existing store until migration is approved.
            </p>
          ) : (
            <form onSubmit={submit} className="mt-8 flex flex-col gap-4 border-t border-[#14150D]/14 pt-7">
              <label className="font-sans text-[13px] text-[#14150D]">Email
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required className="mt-1.5 h-[44px] w-full rounded-full border border-[#14150D]/22 bg-[#F2ECDE] px-4 text-[#14150D] placeholder:text-[#14150D]/45" placeholder="you@example.com" />
              </label>
              <label className="font-sans text-[13px] text-[#14150D]">Where do your proposals stall?
                <select value={stage} onChange={(e) => setStage(e.target.value)} className="mt-1.5 h-[44px] w-full rounded-full border border-[#14150D]/22 bg-[#F2ECDE] px-4 text-[#14150D]">
                  <option value="no-views">No views</option>
                  <option value="views-no-replies">Views, no replies</option>
                  <option value="replies-no-hires">Replies, no hires</option>
                </select>
              </label>
              <label className="flex items-center gap-2.5 font-sans text-[13px] text-[#14150D]">
                <input type="checkbox" checked={priceSignal} onChange={(e) => setPriceSignal(e.target.checked)} className="accent-[#14150D]" />
                I would consider it at the planned $24 launch price
              </label>
              {error && <p className="font-sans text-[13px] text-[#FF4A10]" role="alert">{error}</p>}
              <button type="submit" className="inline-flex min-h-[46px] w-fit items-center gap-2 rounded-full bg-[#14150D] px-7 py-3 font-sans text-[13px] font-medium text-[#F2ECDE] transition-opacity hover:opacity-90">Join the waitlist</button>
              <p className="font-sans text-[12px] leading-[1.6] text-[#14150D]/62">Local preview only: signups are stored in this browser until the server counter is migrated. The current validation gate and its counter remain untouched.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
