import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const FinalCtaSection = () => {
  return (
    <section className="py-24 sm:py-32 bg-[#0D0D0D] text-white relative overflow-hidden">
      
      {/* Subtle Blueprint Grid Line */}
      <div className="absolute inset-0 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-10 z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-neutral-300 text-xs font-mono uppercase tracking-widest border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-subtle" />
          <span>Now Accepting New International Commissions</span>
        </div>

        {/* Monumental Headline */}
        <div className="space-y-4">
          <h2 className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-white leading-[0.95]">
            Have something <br />
            <span className="font-serif italic font-normal text-neutral-400 lowercase tracking-normal text-6xl sm:text-8xl lg:text-9xl">
              good
            </span>{' '}
            in mind?
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 font-normal max-w-2xl mx-auto leading-relaxed pt-2">
            Whether you need custom-engineered software, an autonomous Wix Studio build, or an editorial Squarespace monograph, our senior studio is ready to build it.
          </p>
        </div>

        {/* Action Button Cluster */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-full bg-[#FFFFFF] hover:bg-neutral-100 text-[#0D0D0D] font-heading font-bold text-sm uppercase tracking-wider transition-all duration-200 shadow-lg group"
          >
            <span>Let&apos;s Make It Real.</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/20 font-heading font-bold text-sm uppercase tracking-wider transition-all duration-200"
          >
            <span>Browse Instant Packages</span>
          </Link>
        </div>

        {/* Studio Guarantees */}
        <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-neutral-400">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Guaranteed Initial Response &lt; 24h</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>Vendor-Neutral Architecture Audit</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white" />
            <span>Direct Stripe Checkout Available</span>
          </span>
        </div>

      </div>
    </section>
  );
};
