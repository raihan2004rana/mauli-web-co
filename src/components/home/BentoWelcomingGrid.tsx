'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowUpRight, 
  Code2, 
  Layout, 
  Compass, 
  SearchCheck, 
  Mail, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github, 
  Calendar,
  ChevronLeft,
  ChevronRight,
  Star,
  Sparkles,
  Zap
} from 'lucide-react';

export const BentoWelcomingGrid = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const testimonials = [
    {
      quote: 'Mauli Web Co. architected our platform with unbelievable speed and design precision.',
      author: 'Julian Vance',
      role: 'Principal, Vance Studio',
    },
    {
      quote: 'Our Wix Studio launch achieved 35% higher checkout conversion in 2 weeks. Complete autonomy.',
      author: 'Sophia Laurent',
      role: 'Creative Director, Laurent Atelier',
    },
    {
      quote: 'The technical SEO and Core Web Vitals optimization brought our Lighthouse score to 100/100.',
      author: 'Marcus Sterling',
      role: 'VP Tech, Apex Capital',
    },
  ];

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[testimonialIndex];

  return (
    <section className="h-screen max-h-screen w-full overflow-hidden flex flex-col justify-between p-3 sm:p-4 lg:p-5 bg-white text-[#151515] select-none">
      
      {/* Top Compact Context Ticker */}
      <div className="flex-none flex items-center justify-between px-2 pb-2 border-b border-[#EAE6DF]">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-xs uppercase tracking-wider text-[#666666] font-semibold">
            MAULI WEB CO. &bull; Integrated Platform Ecosystem
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-mono text-[#666666]">
          <Link href="/portfolio" className="hover:text-[#151515] transition-colors">Portfolio</Link>
          <span>&bull;</span>
          <Link href="/services" className="hover:text-[#151515] transition-colors">Services</Link>
          <span>&bull;</span>
          <Link href="/about" className="hover:text-[#151515] transition-colors">Studio</Link>
          <span>&bull;</span>
          <Link href="/contact" className="hover:text-[#2563EB] font-bold text-[#151515] transition-colors">Contact ↗</Link>
        </div>
      </div>

      {/* 
        NON-SCROLLING 100VH 2-ROW BENTO GRID DASHBOARD
        Desktop: 12-column grid x 2 proportional rows that fit strictly inside viewport
      */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 grid-rows-2 gap-3 sm:gap-3.5 lg:gap-4 min-h-0 pt-2">
        
        {/* ============================================================== */}
        {/* CARD 1 (LEFT TALL): BRAND IDENTITY & CORE PLATFORM HUBS       */}
        {/* Spans Col 1-3, Row 1-2 (Full Height)                          */}
        {/* ============================================================== */}
        <div className="lg:col-span-3 lg:row-span-2 rounded-[28px] bg-[#181B1F] text-white p-5 lg:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group min-h-0">
          
          {/* Top Brand & Platform Links */}
          <div className="space-y-4 relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#FFD84D] text-[#181B1F] flex items-center justify-center font-heading font-black text-lg shadow-md shrink-0">
                M
              </div>
              <div>
                <h2 className="font-heading font-black text-lg tracking-tight leading-none text-white uppercase">
                  MAULI
                </h2>
                <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-400 block mt-0.5">
                  COLLECTIVE
                </span>
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-white/10 text-xs font-mono">
              <span className="text-[#FFD84D] uppercase font-bold tracking-wider block text-[9px]">
                Platform Hubs:
              </span>
              <div className="space-y-1.5">
                <Link
                  href="/platform/custom"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                    <span>01 / Custom Next.js</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
                </Link>
                <Link
                  href="/platform/wix"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FFD84D]" />
                    <span>02 / Wix Studio</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FFD84D]" />
                </Link>
                <Link
                  href="/platform/squarespace"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                    <span>03 / Squarespace 7.1</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#34D399]" />
                </Link>
                <Link
                  href="/platform/seo"
                  className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                >
                  <span className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                    <span>04 / SEO & Speed</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#A78BFA]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Social Icons & Status */}
          <div className="relative z-10 pt-3 border-t border-white/10 space-y-3">
            <div className="flex items-center justify-between text-neutral-300">
              <a href="mailto:contact@mauliweb.co" className="p-2 rounded-lg bg-white/5 hover:bg-white hover:text-black transition-all" title="Email">
                <Mail className="w-3.5 h-3.5" />
              </a>
              <a href="https://x.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white hover:text-black transition-all" title="Twitter">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white hover:text-black transition-all" title="LinkedIn">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white hover:text-black transition-all" title="GitHub">
                <Github className="w-3.5 h-3.5" />
              </a>
              <Link href="/contact" className="p-2 rounded-lg bg-[#FFD84D] text-black font-bold hover:scale-105 transition-all" title="Schedule">
                <Calendar className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="text-[10px] font-mono text-neutral-400 flex items-center justify-between">
              <span>Worldwide Agency</span>
              <span className="text-emerald-400 font-bold">&bull; Q1/Q2 Open</span>
            </div>
          </div>

          {/* Background Watermark Emblem */}
          <div className="absolute -bottom-8 -right-8 w-36 h-36 rounded-full bg-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700" />
        </div>

        {/* ============================================================== */}
        {/* CARD 2 (TOP CENTER): CUSTOM DESIGN & NEXT.JS (ROYAL BLUE!)     */}
        {/* Spans Col 4-8, Row 1 (Top Row)                                 */}
        {/* ============================================================== */}
        <Link
          href="/platform/custom"
          className="lg:col-span-5 lg:row-span-1 rounded-[28px] bg-[#2563EB] text-white p-5 lg:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-0"
        >
          {/* Subtle blueprint grid overlay */}
          <div className="absolute inset-0 bg-subtle-grid opacity-20 pointer-events-none" />

          <div className="space-y-2.5 relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/20 text-white font-bold border border-white/20">
                ROYAL BLUE &bull; CUSTOM NEXT.JS
              </span>
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#2563EB] group-hover:scale-110 transition-all">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-heading font-black tracking-tight text-white leading-tight">
              Next.js 14 &amp; Headless SaaS Engineering
            </h3>

            <p className="text-xs text-blue-100/90 leading-relaxed max-w-md line-clamp-2">
              Sub-second edge routing, bespoke state logic, 100/100 Core Web Vitals, and full source code &amp; Git repository ownership.
            </p>
          </div>

          <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between">
            <div>
              <span className="text-[9px] font-mono text-blue-200 uppercase block">Starting Investment:</span>
              <span className="text-base font-heading font-black text-white">$3,450 USD</span>
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
              <span>View Custom Projects &rarr;</span>
            </div>
          </div>
        </Link>

        {/* ============================================================== */}
        {/* CARD 3 (TOP RIGHT): "HELLO 👋" STUDIO BIO CARD (CRISP WHITE)   */}
        {/* Spans Col 9-12, Row 1 (Top Row)                                */}
        {/* ============================================================== */}
        <div className="lg:col-span-4 lg:row-span-1 rounded-[28px] bg-white border border-[#EAE6DF] text-[#151515] p-5 lg:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden min-h-0">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-heading font-black text-[#151515] flex items-center gap-1.5">
                <span>Hello</span>
                <span className="inline-block animate-wave">👋</span>
              </h3>
              <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 font-bold border border-emerald-200">
                Available
              </span>
            </div>

            <p className="text-xs text-[#555555] leading-relaxed">
              <strong>MAULI WEB CO.</strong> is an international studio. We build websites that <strong>Turn Your Vision Into</strong> digital reality across Custom Code, Wix Studio, Squarespace, and SEO Growth.
            </p>
          </div>

          {/* Client review micro-strip */}
          <div className="pt-2 border-t border-[#EAE6DF] flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 fill-current" />
                ))}
              </div>
              <span className="text-[10px] font-bold text-[#151515]">4.9/5.0 Verified</span>
            </div>

            <Link
              href="/contact"
              className="text-xs font-heading font-black text-[#151515] hover:text-[#2563EB] uppercase tracking-wider flex items-center gap-1 transition-colors"
            >
              <span>Inquiry</span>
              <ArrowUpRight className="w-3 h-3" />
            </Link>
          </div>
        </div>

        {/* ============================================================== */}
        {/* CARD 4 (BOTTOM CENTER-LEFT): WIX STUDIO FLAGSHIPS (YELLOW!)    */}
        {/* Spans Col 4-7, Row 2 (Bottom Row)                              */}
        {/* ============================================================== */}
        <Link
          href="/platform/wix"
          className="lg:col-span-4 lg:row-span-1 rounded-[28px] bg-[#FFD84D] text-[#151515] p-5 lg:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-0"
        >
          <div className="space-y-2 relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-[#151515] text-[#FFD84D] font-bold">
                VIBRANT YELLOW &bull; WIX STUDIO
              </span>
              <span className="w-7 h-7 rounded-full bg-[#151515] flex items-center justify-center text-[#FFD84D] group-hover:scale-110 transition-all">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <h3 className="text-xl sm:text-2xl font-heading font-black tracking-tight text-[#151515] leading-tight">
              Fluid Responsive Visual Portals
            </h3>

            <p className="text-xs text-[#333333] leading-relaxed max-w-sm line-clamp-2">
              Sub-second global CDN delivery, fluid proportional responsive canvases, and complete marketing agility without developer bottlenecks.
            </p>
          </div>

          <div className="relative z-10 pt-3 border-t border-black/10 flex items-center justify-between">
            <div>
              <span className="text-[9px] font-mono text-[#555555] uppercase block">Starting Investment:</span>
              <span className="text-base font-heading font-black text-[#151515]">$1,450 USD</span>
            </div>
            <div className="text-xs font-bold text-[#151515] group-hover:translate-x-1 transition-transform">
              <span>Explore Wix Hub &rarr;</span>
            </div>
          </div>
        </Link>

        {/* ============================================================== */}
        {/* CARD 5 (BOTTOM CENTER-RIGHT): SQUARESPACE (MINT GREEN! NO BROWN)*/}
        {/* Spans Col 8-10, Row 2 (Bottom Row)                             */}
        {/* ============================================================== */}
        <Link
          href="/platform/squarespace"
          className="lg:col-span-3 lg:row-span-1 rounded-[28px] bg-[#0D9488] text-white p-5 lg:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-0"
        >
          <div className="space-y-2 relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[9px] font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/20 text-white border border-white/20 font-bold">
                MINT GREEN &bull; SQUARESPACE
              </span>
              <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#0D9488] group-hover:scale-110 transition-all">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </div>

            <h3 className="text-xl font-heading font-black tracking-tight text-white leading-tight">
              Editorial Monographs
            </h3>

            <p className="text-xs text-teal-100/90 leading-relaxed line-clamp-2">
              Pristine typography hierarchy for luxury ateliers &amp; architects. Zero server maintenance.
            </p>
          </div>

          <div className="relative z-10 pt-3 border-t border-white/20 flex items-center justify-between">
            <div>
              <span className="text-[9px] font-mono text-teal-200 uppercase block">Starting At:</span>
              <span className="text-base font-heading font-black text-white">$1,250 USD</span>
            </div>
            <div className="text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
              <span>Explore &rarr;</span>
            </div>
          </div>
        </Link>

        {/* ============================================================== */}
        {/* CARD 6 (BOTTOM RIGHT): SEO & SPEED PERFORMANCE (CHARCOAL/INDIGO)*/}
        {/* Spans Col 11-12, Row 2 (Bottom Row)                            */}
        {/* ============================================================== */}
        <Link
          href="/platform/seo"
          className="lg:col-span-2 lg:row-span-1 rounded-[28px] bg-[#1E242B] text-white p-5 lg:p-6 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-0"
        >
          <div className="space-y-1.5 relative z-10">
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-300 border border-violet-400/30 font-bold">
                SEO &bull; VITALS
              </span>
              <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#FFD84D] group-hover:text-black group-hover:scale-110 transition-all">
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-heading font-black tracking-tight text-white leading-snug">
              100/100 Vitals &amp; Authority
            </h3>

            <p className="text-[11px] text-neutral-300 leading-snug line-clamp-2">
              Sub-400ms TTFB &amp; structured search indexing.
            </p>
          </div>

          <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between">
            <span className="text-sm font-heading font-black text-[#FFD84D]">$450 USD</span>
            <span className="text-[10px] font-bold text-white group-hover:translate-x-1 transition-transform">
              Hub &rarr;
            </span>
          </div>
        </Link>

      </div>

    </section>
  );
};
