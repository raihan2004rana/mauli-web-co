import React from 'react';

export const StudioStatementSection = () => {
  return (
    <section className="py-24 lg:py-32 bg-ink text-white border-b border-white/10 relative overflow-hidden select-none">
      
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#245BDB_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 space-y-12">
        
        <div className="flex items-center justify-between pb-6 border-b border-white/10 text-xs font-mono text-softGrey uppercase tracking-widest">
          <span>07 / STUDIO STATEMENT</span>
          <span>DISCIPLINE &bull; POINT OF VIEW</span>
        </div>

        <div className="max-w-6xl space-y-8">
          <p className="font-heading font-black text-3xl sm:text-5xl lg:text-7xl tracking-tightest uppercase leading-[1.05] text-white">
            We don&apos;t build websites that look like{' '}
            <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-4xl sm:text-6xl lg:text-8xl">
              every other
            </span>{' '}
            website on the internet.
          </p>

          <p className="text-base sm:text-2xl text-softGrey leading-relaxed font-normal max-w-3xl">
            True digital distinction is not accidental. It is the calculated intersection of editorial typography, uncompromising engineering, and intentional storytelling tailored to your international clientele.
          </p>
        </div>

        {/* Dual Statement Tickers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-white/10 font-mono text-xs">
          <div className="space-y-1">
            <span className="text-royal font-bold">01 / ART-DIRECTED</span>
            <p className="text-softGrey leading-relaxed">
              Every layout is composed with deliberate hierarchy, intentional negative space, and custom typography pairings.
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-royal font-bold">02 / PLATFORM-AGNOSTIC</span>
            <p className="text-softGrey leading-relaxed">
              We recommend the optimal technology stack for your actual operational reality &mdash; Custom Next.js, Wix, or Squarespace.
            </p>
          </div>
          <div className="space-y-1">
            <span className="text-royal font-bold">03 / COMMERCIAL FOCUS</span>
            <p className="text-softGrey leading-relaxed">
              Aesthetic prestige is meaningless without high conversion rates, rapid load times, and effortless client inquiries.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
