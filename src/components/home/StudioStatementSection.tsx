import React from 'react';

export const StudioStatementSection = () => {
  return (
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#F4EFE6] text-[#0D0D0D] border-b border-[#E8E4DA] relative overflow-hidden select-none">
      
      {/* Background Subtle Grid */}
      <div className="absolute inset-0 bg-cream-grid opacity-50 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-12">
        
        <div className="flex items-center justify-between pb-6 border-b border-[#E8E4DA] text-xs font-mono text-[#8C8C8C] uppercase tracking-widest">
          <span>07 / Studio Statement</span>
          <span>Discipline &bull; Point of View</span>
        </div>

        <div className="max-w-5xl space-y-8">
          <p className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-[#0D0D0D]">
            We don&apos;t build websites that look like{' '}
            <span className="font-serif italic font-normal text-[#666666] lowercase text-4xl sm:text-6xl lg:text-7xl">
              every other
            </span>{' '}
            website on the internet.
          </p>

          <p className="text-base sm:text-xl text-[#525252] leading-relaxed font-normal max-w-3xl">
            True digital distinction is not accidental. It is the calculated intersection of editorial typography, uncompromising engineering, and intentional storytelling tailored to your international clientele.
          </p>
        </div>

        {/* Dual Statement Tickers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-[#E8E4DA] font-mono text-xs">
          <div className="space-y-1.5 p-6 rounded-2xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-sm">
            <span className="text-[#0D0D0D] font-bold block">01 / ART-DIRECTED</span>
            <p className="text-[#525252] leading-relaxed">
              Every layout is composed with deliberate visual hierarchy, intentional negative space, and custom typography pairings.
            </p>
          </div>
          <div className="space-y-1.5 p-6 rounded-2xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-sm">
            <span className="text-[#0D0D0D] font-bold block">02 / PLATFORM-AGNOSTIC</span>
            <p className="text-[#525252] leading-relaxed">
              We recommend the optimal technology stack for your actual operational reality &mdash; Custom Next.js, Wix, or Squarespace.
            </p>
          </div>
          <div className="space-y-1.5 p-6 rounded-2xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-sm">
            <span className="text-[#0D0D0D] font-bold block">03 / COMMERCIAL FOCUS</span>
            <p className="text-[#525252] leading-relaxed">
              Aesthetic prestige is meaningless without high conversion rates, rapid load times, and effortless client inquiries.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
