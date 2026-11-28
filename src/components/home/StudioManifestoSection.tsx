import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Compass, ShieldCheck, Zap, Sparkles } from 'lucide-react';

export const StudioManifestoSection = () => {
  return (
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-16">
        
        {/* Section Index Header */}
        <div className="flex items-center justify-between pb-6 border-b border-[#E8E4DA] text-xs font-mono text-[#8C8C8C] uppercase tracking-widest">
          <span>02 / Studio Philosophy</span>
          <span>Defying Web Uniformity</span>
        </div>

        {/* Monumental Editorial Headline */}
        <div className="max-w-5xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
            <span>Agency Manifesto</span>
          </div>

          <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.05] text-[#0D0D0D]">
            &ldquo;Digital experiences with{' '}
            <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-7xl lg:text-8xl">
              character,
            </span>{' '}
            purpose, and precision.&rdquo;
          </h2>
        </div>

        {/* Asymmetrical Split-Screen Storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-4 items-start">
          
          {/* Left Column: The Creative Standpoint */}
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-heading font-black text-2xl sm:text-3xl tracking-tight text-[#0D0D0D]">
              We reject the predictable patterns of cookie-cutter templates.
            </h3>
            
            <p className="text-base text-[#525252] leading-relaxed font-normal">
              The modern web is inundated with homogeneous websites &mdash; generic rounded cards, derivative SaaS layouts, and soulless templates generated without a real artistic point of view.
            </p>

            <p className="text-base text-[#525252] leading-relaxed font-normal">
              At Mauli Web Co., every digital experience is art-directed like a physical exhibition. We marry expressive editorial typography, spatial negative space, and micro-interactions with unyielding engineering discipline.
            </p>

            <div className="pt-2">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-xs uppercase font-mono tracking-widest font-bold text-[#0D0D0D] hover:underline underline-offset-4 transition-colors group"
              >
                <span>Read Full Studio Biography</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
          </div>

          {/* Right Column: The Three Platforms Honest Breakdown */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] block border-b border-[#E8E4DA] pb-3">
                Core Positioning &bull; Vendor-Neutral Truth
              </span>

              <div className="space-y-4">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-bold text-base text-[#0D0D0D]">01. Custom Code When You Need Moats</h4>
                    <span className="text-xs font-mono text-[#0D0D0D] font-bold">Next.js &bull; TS</span>
                  </div>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    We engineer bespoke Next.js 14 web applications when your company demands proprietary computation, authenticated member portals, or high-throughput API integrations.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E4DA] space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-bold text-base text-[#0D0D0D]">02. Wix Studio When You Need Speed &amp; Autonomy</h4>
                    <span className="text-xs font-mono text-emerald-700 font-bold">Wix Studio</span>
                  </div>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    We craft pixel-precise, responsive brand flagships on Wix Studio when your marketing team demands day-to-day visual editing autonomy without waiting on developers.
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E4DA] space-y-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-heading font-bold text-base text-[#0D0D0D]">03. Squarespace When You Need Editorial Elegance</h4>
                    <span className="text-xs font-mono text-[#525252] font-bold">Squarespace 7.1</span>
                  </div>
                  <p className="text-xs text-[#525252] leading-relaxed">
                    We build architectural digital monographs on Squarespace for architects, designers, and luxury consultancies demanding serene typography with zero security maintenance.
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#F4EFE6] border border-[#E8E4DA] flex items-center justify-between">
              <span className="text-xs font-mono text-[#525252]">
                Guaranteed: Zero platform bias, 100% tailored to your business model.
              </span>
              <Link
                href="/services"
                className="text-xs font-bold text-[#0D0D0D] hover:underline underline-offset-4 shrink-0 ml-4"
              >
                View Packages &rarr;
              </Link>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
