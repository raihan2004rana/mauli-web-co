'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ArrowDown, Code2, Palette, Layout, Sparkles, Globe, Shield } from 'lucide-react';
import { cn } from '@/lib/utils';

export const HeroSection = () => {
  const [activePlatformIndex, setActivePlatformIndex] = useState(0);

  const platformShowcases = [
    {
      id: 'custom',
      number: '01',
      name: 'Custom Next.js & TS',
      tagline: 'Proprietary Cloud Applications & Enterprise SaaS',
      stack: ['Next.js 14 App Router', 'TypeScript', 'MongoDB', 'Cloud APIs'],
      speedScore: '100/100',
      autonomy: 'Full Source Code & Git Transfer',
      highlight: 'For complex computation, proprietary business logic, and venture-scale applications.',
      accentColor: 'text-royal',
      accentBg: 'bg-royal/10',
      badge: 'Full Stack',
    },
    {
      id: 'wix',
      number: '02',
      name: 'Wix Studio Websites',
      tagline: 'Pixel-Crafted Visual Commerce & Dynamic Portals',
      stack: ['Wix Studio Engine', 'Fluid Grids', 'CMS Collections', 'Velo JS'],
      speedScore: '96/100',
      autonomy: 'Complete Marketing Team Autonomy',
      highlight: 'For modern businesses who demand visual prestige without writing code to edit content.',
      accentColor: 'text-emerald-400',
      accentBg: 'bg-emerald-500/10',
      badge: 'Certified Partner',
    },
    {
      id: 'squarespace',
      number: '03',
      name: 'Squarespace Monograph',
      tagline: 'Editorial Typography & Spatial Architecture',
      stack: ['Squarespace 7.1', 'Fluid Engine', 'Custom Typekit', 'Zero Ops'],
      speedScore: '98/100',
      autonomy: 'Zero Maintenance & Automatic Hosting',
      highlight: 'For architects, creative directors, and luxury consultancies demanding pristine typography.',
      accentColor: 'text-sky',
      accentBg: 'bg-sky/10',
      badge: 'Editorial Standard',
    },
  ];

  const activePlatform = platformShowcases[activePlatformIndex];

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-36 pb-16 bg-ink text-white overflow-hidden">
      
      {/* Background Architectural Blueprint Guides */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-royal/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-sky/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Studio Metadata Ticker */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 w-full relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 text-xs font-mono text-softGrey">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse-subtle" />
            <span className="text-white font-medium uppercase tracking-widest">
              Available for New Projects &bull; Q1 / Q2
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-6">
            <span>[ 51.5074° N, 0.1278° W ]</span>
            <span>&bull;</span>
            <span>INDEPENDENT DIGITAL STUDIO</span>
            <span>&bull;</span>
            <span className="text-royal font-bold">TRIPLE-PLATFORM CRAFT</span>
          </div>
        </div>
      </div>

      {/* Main Hero Stage */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 w-full relative z-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          
          {/* Left Column: Monumental Editorial Typography */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Studio Badge */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-white/10 bg-white/5 text-[11px] font-mono tracking-widest uppercase text-softGrey-light">
              <Sparkles className="w-3.5 h-3.5 text-royal" />
              <span>Turn Your Vision Into Digital Reality</span>
            </div>

            {/* Main Typographic Composition */}
            <h1 className="font-heading font-black tracking-tightest text-5xl sm:text-7xl lg:text-[92px] leading-[0.95] uppercase text-white">
              We make the <br />
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-6xl sm:text-8xl lg:text-[110px] mr-3">
                digital
              </span>
              feel different.
            </h1>

            {/* Supporting Editorial Statement */}
            <p className="text-lg sm:text-2xl text-softGrey leading-relaxed font-normal max-w-2xl">
              Turn Your Vision Into Digital Reality &mdash; We design and build distinctive digital experiences for ambitious brands &mdash; from custom-coded platforms to beautifully crafted Wix and Squarespace websites.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-royal hover:bg-royal-hover text-white font-heading font-black uppercase tracking-wider text-xs rounded-sm shadow-glow-royal transition-all duration-300 group"
              >
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 text-white border border-white/15 font-heading font-bold uppercase tracking-wider text-xs rounded-sm transition-all duration-300"
              >
                <span>Curated Services Marketplace</span>
              </Link>

              <Link
                href="/portfolio"
                className="inline-flex items-center justify-center gap-2 text-xs font-mono uppercase tracking-widest text-softGrey hover:text-white px-4 py-4 transition-colors"
              >
                <span>Explore Works (04) &rarr;</span>
              </Link>
            </div>

          </div>

          {/* Right Column: Interactive Platform Architecture Console */}
          <div className="lg:col-span-4">
            <div className="p-6 sm:p-7 rounded-sm bg-ink-subtle border border-white/10 shadow-editorial space-y-6">
              
              {/* Header / Mode Indicator */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey">
                  [ 03 Dedicated Platforms ]
                </span>
                <span className="text-[10px] font-mono text-royal font-bold uppercase">
                  Vendor-Neutral Selection
                </span>
              </div>

              {/* Platform Selector Tabs */}
              <div className="grid grid-cols-3 gap-1 p-1 rounded-sm bg-black/40 border border-white/5 text-[11px] font-mono">
                {platformShowcases.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActivePlatformIndex(idx)}
                    className={cn(
                      'py-2 px-2 text-center rounded-sm transition-all duration-200 font-bold',
                      activePlatformIndex === idx
                        ? 'bg-royal text-white shadow-sm'
                        : 'text-softGrey hover:text-white hover:bg-white/5'
                    )}
                  >
                    <span>{p.number} {p.id.toUpperCase()}</span>
                  </button>
                ))}
              </div>

              {/* Active Platform Breakdown */}
              <div className="space-y-4 pt-1 animate-in fade-in duration-300">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase font-mono tracking-wider text-softGrey">
                      Platform {activePlatform.number}
                    </span>
                    <span className={cn('text-[10px] font-mono px-2 py-0.5 rounded-full font-bold', activePlatform.accentBg, activePlatform.accentColor)}>
                      {activePlatform.badge}
                    </span>
                  </div>
                  <h3 className="font-heading font-black text-xl text-white">
                    {activePlatform.name}
                  </h3>
                  <p className="text-xs text-softGrey font-medium leading-relaxed">
                    {activePlatform.tagline}
                  </p>
                </div>

                <div className="p-3.5 rounded-sm bg-black/30 border border-white/5 space-y-2 text-xs font-mono">
                  <div className="flex items-center justify-between text-softGrey">
                    <span>Performance Benchmark:</span>
                    <span className="text-emerald-400 font-bold">{activePlatform.speedScore}</span>
                  </div>
                  <div className="flex items-center justify-between text-softGrey">
                    <span>Client Governance:</span>
                    <span className="text-white text-[11px] truncate max-w-[180px]">{activePlatform.autonomy}</span>
                  </div>
                </div>

                <p className="text-xs text-softGrey leading-relaxed italic border-l-2 border-royal pl-3">
                  &ldquo;{activePlatform.highlight}&rdquo;
                </p>

                <div className="pt-2">
                  <Link
                    href={`/services#${activePlatform.id}`}
                    className="inline-flex items-center gap-1.5 text-xs uppercase font-mono tracking-wider font-bold text-royal hover:text-white transition-colors"
                  >
                    <span>Deep Dive Into {activePlatform.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom Editorial Coordinates & Scroll Indicator */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 w-full relative z-10 pt-8 border-t border-white/10">
        <div className="flex items-center justify-between text-xs font-mono text-softGrey">
          <div className="flex items-center gap-8">
            <span className="hidden md:inline">01 / ARCHITECTURE</span>
            <span className="hidden md:inline">02 / CRAFTSMANSHIP</span>
            <span className="hidden md:inline">03 / PERFORMANCE</span>
          </div>

          <div className="flex items-center gap-2 text-softGrey-light animate-pulse-subtle">
            <span className="text-[10px] uppercase tracking-widest font-bold">Scroll To Explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>

    </section>
  );
};
