import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, CheckCircle2, Shield, Globe2 } from 'lucide-react';

export const FinalCtaSection = () => {
  return (
    <section className="py-24 bg-navy-dark text-white relative overflow-hidden">
      {/* Background radial glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-royal/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider border border-white/10">
          <Globe2 className="w-3.5 h-3.5" />
          <span>Now Accepting New International Clients</span>
        </div>

        <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
          Ready to Build a Website That Drives Real Growth?
        </h2>

        <p className="text-slate-300 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto font-normal">
          Whether you need a custom-engineered web application, a high-converting Wix store, or an editorial Squarespace portfolio, we deliver excellence.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Button
            href="/contact"
            size="lg"
            className="w-full sm:w-auto bg-royal hover:bg-royal-hover text-white shadow-glow-royal font-semibold text-base px-8 h-14"
          >
            <span>Start Your Project Inquiry</span>
            <ArrowUpRight className="w-5 h-5 ml-2" />
          </Button>

          <Button
            href="/portfolio"
            variant="outline"
            size="lg"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20 text-base px-8 h-14"
          >
            <span>Browse Case Studies</span>
          </Button>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky" />
            <span>Guaranteed Response within 24h</span>
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky" />
            <span>Neutral Platform Assessment</span>
          </span>
          <span className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-sky" />
            <span>No Obligation Proposal</span>
          </span>
        </div>

      </div>
    </section>
  );
};
