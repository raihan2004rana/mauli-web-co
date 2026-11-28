'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Code2, 
  Layout, 
  Compass, 
  ArrowUpRight, 
  CheckCircle2, 
  Sparkles,
  Zap
} from 'lucide-react';

export const ServicesOverviewSection = () => {
  return (
    <section className="py-24 sm:py-32 bg-warmWhite text-deepBlack relative overflow-hidden border-b border-[#E8E1D5]">
      
      {/* Texture */}
      <div className="absolute inset-0 bg-subtle-grid opacity-60 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E1D5]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E1D5] text-deepBlack text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-royalBlue" />
              <span>Core Disciplines</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-deepBlack uppercase">
              Three platforms.{' '}
              <span className="font-serif italic font-normal text-royalBlue lowercase text-5xl sm:text-7xl">
                one
              </span>{' '}
              standard.
            </h2>
            <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
              We diagnose your business goals to deliver the right foundation &mdash; custom engineering or visual CMS agility.
            </p>
          </div>

          <Link
            href="/services"
            className="btn-yellow px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider self-start lg:self-auto"
          >
            <span>Browse All Packages</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3 Distinctive Service Blocks With Contrasting Color Personalities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          
          {/* Block 1: Custom Website Development (Deep Charcoal #242424) */}
          <div className="rounded-3xl bg-charcoal text-white p-8 sm:p-10 border border-charcoal flex flex-col justify-between shadow-black-card card-lift">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-softSkyBlue">
                  <Code2 className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-white/10 text-softSkyBlue font-bold">
                  From $2,200
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight">
                  Custom Website Development
                </h3>
                <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                  Next.js 14 App Router, TypeScript, and MongoDB architectures built for complex computation, SaaS, and uncapped scale.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-white/10 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-softSkyBlue shrink-0" />
                  <span>100% full source code &amp; IP transfer</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-softSkyBlue shrink-0" />
                  <span>100/100 Core Web Vitals speed</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-softSkyBlue shrink-0" />
                  <span>Tailored database schemas &amp; APIs</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10">
              <Link
                href="/services/custom-web-application"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-white text-deepBlack font-extrabold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-colors"
              >
                <span>Explore Custom Development</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Block 2: Wix Website Design (Warm Cream #F5F0E8 with Yellow Pop) */}
          <div className="rounded-3xl bg-[#F5F0E8] text-deepBlack p-8 sm:p-10 border border-[#E8E1D5] flex flex-col justify-between shadow-clean-card card-lift">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-white border border-[#E8E1D5] flex items-center justify-center text-royalBlue">
                  <Layout className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-white border border-[#E8E1D5] text-deepBlack font-bold">
                  From $1,100
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-deepBlack tracking-tight">
                  Wix Website Design
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  Bespoke Wix Studio portals combining fluid responsive layouts, dynamic CMS collections, and zero-code marketing autonomy.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-[#E8E1D5] text-xs text-[#555555]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>100% marketing team editing autonomy</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Integrated bookings &amp; commerce checkout</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Rapid 7–10 day turnaround</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-[#E8E1D5]">
              <Link
                href="/services/wix-business-website"
                className="w-full btn-yellow py-3.5 px-6 text-xs font-extrabold uppercase tracking-wider"
              >
                <span>Explore Wix Studio</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Block 3: Squarespace Website Design (Crisp White #FFFFFF) */}
          <div className="rounded-3xl bg-white text-deepBlack p-8 sm:p-10 border border-[#E8E1D5] flex flex-col justify-between shadow-clean-card card-lift">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-[#FAF9F6] border border-[#E8E1D5] flex items-center justify-center text-deepBlack">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-[#FAF9F6] border border-[#E8E1D5] text-deepBlack font-bold">
                  From $950
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-deepBlack tracking-tight">
                  Squarespace Website Design
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  Exquisite editorial monographs designed for architects, luxury studios, and consultants demanding serenity with zero maintenance.
                </p>
              </div>

              <ul className="space-y-2.5 pt-4 border-t border-[#E8E1D5] text-xs text-[#555555]">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-deepBlack shrink-0" />
                  <span>Zero security patches or server ops</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-deepBlack shrink-0" />
                  <span>Editorial grade typography &amp; galleries</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-deepBlack shrink-0" />
                  <span>Fastest launch velocity (5–7 days)</span>
                </li>
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-[#E8E1D5]">
              <Link
                href="/services/squarespace-portfolio-website"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-deepBlack text-white font-extrabold text-xs uppercase tracking-wider hover:bg-charcoal transition-colors shadow-sm"
              >
                <span>Explore Squarespace</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
