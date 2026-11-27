import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles, ShieldCheck } from 'lucide-react';

export const FinalCtaSection = () => {
  return (
    <section className="py-28 lg:py-36 bg-ink text-white relative overflow-hidden border-t border-white/10">
      
      {/* Background Subtle Gradient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-royal/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 sm:px-10 lg:px-12 text-center space-y-12">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 text-softGrey-light text-xs font-mono uppercase tracking-widest border border-white/10">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-subtle" />
          <span>Now Accepting New International Commissions</span>
        </div>

        {/* Monumental Headline */}
        <div className="space-y-4">
          <h2 className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tightest uppercase text-white leading-[0.95]">
            Have something <br />
            <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-6xl sm:text-8xl lg:text-9xl">
              good
            </span>{' '}
            in mind?
          </h2>
          <p className="text-base sm:text-xl text-softGrey font-normal max-w-2xl mx-auto leading-relaxed pt-2">
            Whether you need custom-engineered software, an autonomous Wix Studio build, or an editorial Squarespace monograph, our senior studio is ready to build it.
          </p>
        </div>

        {/* Giant Primary Action Button */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-5">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-sm bg-royal hover:bg-royal-hover text-white font-heading font-black text-sm uppercase tracking-wider shadow-glow-royal transition-all duration-300 group"
          >
            <span>Let&apos;s Make It Real.</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-5 rounded-sm bg-white/5 hover:bg-white/10 text-white border border-white/15 font-heading font-bold text-sm uppercase tracking-wider transition-all duration-300"
          >
            <span>Browse Instant Packages</span>
          </Link>
        </div>

        {/* Studio Guarantees */}
        <div className="pt-12 border-t border-white/10 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-softGrey">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-royal" />
            <span>Guaranteed Initial Response &lt; 24h</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-royal" />
            <span>Vendor-Neutral Architecture Audit</span>
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-royal" />
            <span>100% Client Intellectual Property</span>
          </span>
        </div>

      </div>
    </section>
  );
};
