import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, CheckCircle2, Sparkles, Layers, ShieldCheck, Code, Globe2 } from 'lucide-react';

export const HeroSection = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center pt-32 pb-20 overflow-hidden bg-hero-mesh text-white">
      {/* Decorative background grid and gradients */}
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#60A5FA_1px,transparent_1px)] [background-size:32px_32px] pointer-events-none" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-royal/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-sky/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Main Hero Copy */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-medium text-sky tracking-wide shadow-sm">
              <span className="w-2 h-2 rounded-full bg-sky animate-pulse" />
              <span>Web Design &bull; Development &bull; Digital Growth</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.08] text-white">
              Websites That Turn Your Vision Into{' '}
              <span className="bg-gradient-to-r from-sky via-sky-light to-white bg-clip-text text-transparent">
                Digital Reality.
              </span>
            </h1>

            {/* Supporting Text */}
            <p className="text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-2xl mx-auto lg:mx-0">
              We design and develop exceptional digital experiences for businesses worldwide — from custom-coded applications to beautiful Wix and Squarespace websites.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button
                href="/contact"
                size="lg"
                className="w-full sm:w-auto bg-royal hover:bg-royal-hover text-white shadow-glow-royal font-semibold text-base px-8 h-14"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-5 h-5 ml-2" />
              </Button>

              <Button
                href="/portfolio"
                variant="outline"
                size="lg"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm text-base px-8 h-14"
              >
                <span>Explore Our Work</span>
              </Button>
            </div>

            {/* Highlights Bar */}
            <div className="pt-6 border-t border-white/10 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0 text-left">
              <div>
                <p className="font-heading font-bold text-2xl text-white">3</p>
                <p className="text-xs text-slate-400 mt-0.5">Flexible Platforms</p>
              </div>
              <div>
                <p className="font-heading font-bold text-2xl text-white">100%</p>
                <p className="text-xs text-slate-400 mt-0.5">Client Ownership</p>
              </div>
              <div>
                <p className="font-heading font-bold text-2xl text-white">Global</p>
                <p className="text-xs text-slate-400 mt-0.5">Client Acquisition</p>
              </div>
            </div>
          </div>

          {/* Interactive Hero Visual Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Main Preview Glass Card */}
              <div className="bg-navy-surface/90 border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl backdrop-blur-xl space-y-6">
                
                {/* Header of Card */}
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-xs font-mono text-sky/80 font-medium">mauliweb.co/platform-match</span>
                </div>

                {/* Platform Card 1: Custom */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-royal/50 transition-all flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-blue-600/30 border border-blue-400/30 flex items-center justify-center shrink-0 text-sky">
                    <Code className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">Custom Development</h4>
                      <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-mono">Next.js &bull; TS</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      Tailored web applications, portals & scalable SaaS solutions with limitless possibilities.
                    </p>
                  </div>
                </div>

                {/* Platform Card 2: Wix Studio */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400/50 transition-all flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-amber-500/20 border border-amber-400/30 flex items-center justify-center shrink-0 text-amber-300">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">Wix Studio</h4>
                      <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded font-mono">E-Commerce & CMS</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      Dynamic visual designs, flexible CMS collections & easy client autonomy.
                    </p>
                  </div>
                </div>

                {/* Platform Card 3: Squarespace */}
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400/50 transition-all flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center shrink-0 text-emerald-300">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold text-white">Squarespace</h4>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">Editorial Portfolio</span>
                    </div>
                    <p className="text-xs text-slate-300 mt-1 line-clamp-2">
                      Timeless typography, aesthetic minimalism & zero-maintenance tranquility.
                    </p>
                  </div>
                </div>

                {/* Bottom Trust Tag */}
                <div className="pt-2 flex items-center justify-between text-xs text-slate-300">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-sky" />
                    <span>Vendor-Neutral Advisory</span>
                  </span>
                  <Link href="/services#comparison" className="text-sky hover:underline flex items-center gap-1 font-medium">
                    <span>Compare All</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
