import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Sparkles, ShieldCheck, Globe2, Award, Zap } from 'lucide-react';

export const StudioStatementSection = () => {
  return (
    <section className="py-24 sm:py-32 bg-deepBlack text-white relative overflow-hidden">
      
      {/* Background Architectural Grid */}
      <div className="absolute inset-0 bg-dark-grid opacity-30 pointer-events-none" />

      {/* Halo Lab / AWSMD Subtle Glow Accents */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-royalBlue/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-24 left-1/4 w-96 h-96 bg-vibrantYellow/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-6 border-b border-charcoal text-xs font-mono text-neutral-400 uppercase tracking-widest">
          <span>04 / Studio Ethos</span>
          <span>Independent Digital Agency</span>
        </div>

        {/* Statement Typography Composition */}
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-vibrantYellow text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Experiences With Character</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-white uppercase leading-[1.08]">
            We reject generic templates to build websites that{' '}
            <span className="text-vibrantYellow">
              command attention.
            </span>
          </h2>

          <p className="text-sm sm:text-lg text-neutral-300 leading-relaxed font-normal max-w-2xl">
            From custom cloud software to expressive Wix Studio and Squarespace portfolios, we align engineering discipline with world-class editorial polish.
          </p>

          <div className="pt-2">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-vibrantYellow hover:underline underline-offset-4 transition-colors group"
            >
              <span>Read Studio Biography</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Metric Impact Counters (Concise Visual Storytelling) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-6 border-t border-charcoal">
          <div className="p-6 rounded-2xl bg-charcoal/60 border border-charcoal space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-vibrantYellow block">40+</span>
            <span className="text-xs text-neutral-300 font-medium">Digital Builds Launched</span>
          </div>

          <div className="p-6 rounded-2xl bg-charcoal/60 border border-charcoal space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-white block">100%</span>
            <span className="text-xs text-neutral-300 font-medium">Source Code &amp; IP Transfer</span>
          </div>

          <div className="p-6 rounded-2xl bg-charcoal/60 border border-charcoal space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-softSkyBlue block">12</span>
            <span className="text-xs text-neutral-300 font-medium">Countries Worldwide</span>
          </div>

          <div className="p-6 rounded-2xl bg-charcoal/60 border border-charcoal space-y-1">
            <span className="text-3xl sm:text-4xl font-black text-emerald-400 block">&lt;24h</span>
            <span className="text-xs text-neutral-300 font-medium">Guaranteed Initial Response</span>
          </div>
        </div>

      </div>
    </section>
  );
};
