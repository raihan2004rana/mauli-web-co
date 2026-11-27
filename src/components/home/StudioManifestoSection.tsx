import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Compass, ShieldCheck, Zap } from 'lucide-react';

export const StudioManifestoSection = () => {
  return (
    <section className="py-28 lg:py-36 bg-warm text-ink border-b border-softGrey/30 relative overflow-hidden">
      
      {/* Background Micro Coordinates */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Section Index Header */}
        <div className="flex items-center justify-between pb-6 border-b border-softGrey/30 text-xs font-mono text-softGrey-dark uppercase tracking-widest">
          <span>02 / STUDIO PHILOSOPHY</span>
          <span>ESTABLISHED TO DEFY UNIFORMITY</span>
        </div>

        {/* Monumental Editorial Headline */}
        <div className="max-w-5xl space-y-8">
          <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
            [ Agency Manifesto ]
          </span>

          <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tightest leading-[1.05] uppercase">
            &ldquo;Digital experiences with{' '}
            <span className="font-serif italic font-normal text-royal lowercase tracking-normal">
              character,
            </span>{' '}
            purpose, and precision.&rdquo;
          </h2>
        </div>

        {/* Asymmetrical Split-Screen Storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-8 items-start">
          
          {/* Left Column: The Creative Standpoint */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-heading font-black text-2xl sm:text-3xl tracking-tight uppercase text-ink">
              We reject the predictable patterns of cookie-cutter agency templates.
            </h3>
            
            <p className="text-base sm:text-lg text-ink/80 leading-relaxed font-normal">
              The modern web is inundated with homogeneous websites &mdash; generic rounded cards, derivative SaaS layouts, and soulless layouts generated without an artistic point of view.
            </p>

            <p className="text-base sm:text-lg text-ink/80 leading-relaxed font-normal">
              At Mauli Web Co., every digital experience is art-directed like a physical exhibition. We marry expressive editorial typography, spatial negative space, and micro-interactions with unyielding engineering discipline.
            </p>

            <div className="pt-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest font-bold text-royal hover:text-ink transition-colors group"
              >
                <span>Read Full Studio Biography</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: The Three Platforms Honest Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="p-8 rounded-sm bg-white border border-softGrey/40 shadow-sm space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-softGrey-dark block border-b border-softGrey/20 pb-3">
                Core Positioning &bull; Vendor-Neutral Truth
              </span>

              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-black text-lg text-ink">01. Custom Code When You Need Moats</h4>
                    <span className="text-xs font-mono text-royal font-bold">Next.js &bull; TS</span>
                  </div>
                  <p className="text-xs text-ink/70 leading-relaxed">
                    We engineer bespoke Next.js 14 web applications when your company demands proprietary computation, authenticated member portals, or high-throughput API integrations.
                  </p>
                </div>

                <div className="pt-3 border-t border-softGrey/20 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-black text-lg text-ink">02. Wix Studio When You Need Speed & Autonomy</h4>
                    <span className="text-xs font-mono text-emerald-600 font-bold">Wix Studio</span>
                  </div>
                  <p className="text-xs text-ink/70 leading-relaxed">
                    We craft pixel-precise, responsive brand flagships on Wix Studio when your marketing team demands day-to-day visual editing autonomy without waiting on developers.
                  </p>
                </div>

                <div className="pt-3 border-t border-softGrey/20 space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-black text-lg text-ink">03. Squarespace When You Need Editorial Elegance</h4>
                    <span className="text-xs font-mono text-sky font-bold">Squarespace</span>
                  </div>
                  <p className="text-xs text-ink/70 leading-relaxed">
                    We build architectural digital monographs on Squarespace for architects, designers, and luxury consultancies demanding serene typography with zero security maintenance.
                  </p>
                </div>
              </div>
            </div>

            {/* Studio Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 text-center font-mono text-xs">
              <div className="p-4 rounded-sm bg-white/60 border border-softGrey/30">
                <span className="font-heading font-black text-2xl text-ink block">100%</span>
                <span className="text-[10px] text-softGrey-dark uppercase mt-0.5 block">IP Ownership</span>
              </div>
              <div className="p-4 rounded-sm bg-white/60 border border-softGrey/30">
                <span className="font-heading font-black text-2xl text-royal block">03</span>
                <span className="text-[10px] text-softGrey-dark uppercase mt-0.5 block">Core Platforms</span>
              </div>
              <div className="p-4 rounded-sm bg-white/60 border border-softGrey/30">
                <span className="font-heading font-black text-2xl text-ink block">Global</span>
                <span className="text-[10px] text-softGrey-dark uppercase mt-0.5 block">International</span>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Infinite Marquee Strip */}
      <div className="mt-20 py-4 bg-ink text-white overflow-hidden whitespace-nowrap select-none border-y border-white/10">
        <div className="inline-block animate-marquee font-heading font-black text-sm tracking-widest uppercase">
          <span className="mx-6 text-royal">&bull;</span>
          <span>Next.js 14 App Router</span>
          <span className="mx-6 text-royal">&bull;</span>
          <span>Wix Studio Certified Craft</span>
          <span className="mx-6 text-royal">&bull;</span>
          <span>Squarespace Fluid Engine Monographs</span>
          <span className="mx-6 text-royal">&bull;</span>
          <span>Bespoke Typography & Art Direction</span>
          <span className="mx-6 text-royal">&bull;</span>
          <span>Sub-Second Server Performance</span>
          <span className="mx-6 text-royal">&bull;</span>
          <span>Productized Digital Marketplace</span>
          <span className="mx-6 text-royal">&bull;</span>
          <span>Zero Vendor Lock-in</span>
        </div>
      </div>

    </section>
  );
};
