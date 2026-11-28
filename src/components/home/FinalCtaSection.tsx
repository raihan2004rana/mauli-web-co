import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export const FinalCtaSection = () => {
  return (
    <section className="py-24 sm:py-36 bg-deepBlack text-white relative overflow-hidden">
      
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-dark-grid opacity-35 pointer-events-none" />

      {/* Radiant Color Accents (Halo Lab / AWSMD) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-royalBlue/25 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-vibrantYellow/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 lg:px-12 text-center space-y-10 z-10">
        
        {/* Availability Badge */}
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 text-neutral-300 text-xs font-mono uppercase tracking-widest border border-white/10 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>Accepting New Commissions &bull; Worldwide</span>
        </div>

        {/* Monumental Headline */}
        <div className="space-y-4">
          <h2 className="font-heading font-black text-4xl sm:text-6xl lg:text-7xl xl:text-8xl tracking-tight uppercase text-white leading-[1.02]">
            Have a project <br />
            <span className="font-serif italic font-normal text-vibrantYellow lowercase tracking-normal text-6xl sm:text-8xl lg:text-9xl">
              in mind?
            </span>
          </h2>
          <p className="text-base sm:text-lg text-neutral-300 font-normal max-w-xl mx-auto leading-relaxed">
            Let&apos;s build an exceptional website that makes your brand stand out and drives measurable growth.
          </p>
        </div>

        {/* Large Prominent Action Button */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto btn-yellow px-10 py-5 text-sm font-black uppercase tracking-wider shadow-yellow-glow group inline-flex items-center justify-center gap-2"
          >
            <span>Let&apos;s Talk About Your Project</span>
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </Link>

          <Link
            href="/services"
            className="w-full sm:w-auto px-8 py-5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-sm uppercase tracking-wider transition-colors inline-flex items-center justify-center"
          >
            <span>Browse Instant Packages</span>
          </Link>
        </div>

        {/* Guarantees */}
        <div className="pt-12 border-t border-charcoal flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-neutral-400">
          <span>&bull; Response &lt; 24h</span>
          <span>&bull; 100% Code &amp; IP Ownership</span>
          <span>&bull; Zero Platform Lock-in</span>
        </div>

      </div>
    </section>
  );
};
