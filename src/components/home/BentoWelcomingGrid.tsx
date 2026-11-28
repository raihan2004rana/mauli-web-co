'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  ArrowUpRight, 
  ArrowRight,
  Code2, 
  Layout, 
  Compass, 
  SearchCheck, 
  Mail, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Github, 
  MessageSquare,
  Sparkles,
  CheckCircle2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Star,
  Zap,
  ShieldCheck
} from 'lucide-react';

export const BentoWelcomingGrid = () => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const testimonials = [
    {
      quote:
        'Mauli Web Co. architected our custom digital platform with unbelievable speed and design precision. Their multi-platform expertise saved us months of trial and error.',
      author: 'Julian Vance',
      role: 'Principal, Vance Architecture Studio',
    },
    {
      quote:
        'Our Wix Studio e-commerce launch achieved a 35% higher checkout conversion within the first two weeks. Complete independence for our marketing team.',
      author: 'Sophia Laurent',
      role: 'Creative Director, Laurent Atelier',
    },
    {
      quote:
        'The technical SEO and Core Web Vitals optimization brought our mobile Lighthouse score to 100/100. Outstanding engineering rigor.',
      author: 'Marcus Sterling',
      role: 'VP Technology, Apex Capital',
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
    <section className="py-8 sm:py-12 lg:py-16 min-h-screen flex flex-col justify-center bg-[#ECEEF2] text-[#151515]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-5 w-full">
        
        {/* Top welcoming context ticker */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#666666] font-semibold">
              MAULI WEB CO. &bull; Integrated Platform Ecosystem
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-[#666666]">
            <Link href="/portfolio" className="hover:text-[#151515] transition-colors">Portfolio</Link>
            <span>&bull;</span>
            <Link href="/services" className="hover:text-[#151515] transition-colors">Services</Link>
            <span>&bull;</span>
            <Link href="/about" className="hover:text-[#151515] transition-colors">Studio</Link>
            <span>&bull;</span>
            <Link href="/contact" className="hover:text-[#151515] font-bold text-[#151515] transition-colors">Contact ↗</Link>
          </div>
        </div>

        {/* 
          BENTO GRID DASHBOARD LAYOUT (Inspired by Poulos Collective / Bento Agency)
          Desktop: 12-column modular grid with perfectly matched aspect heights
        */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-stretch">
          
          {/* ============================================================== */}
          {/* CARD 1 (LEFT TALL VERTICAL): BRAND IDENTITY & NAVIGATION HUB   */}
          {/* ============================================================== */}
          <div className="md:col-span-3 rounded-[32px] bg-[#181B1F] text-white p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group min-h-[460px]">
            {/* Top: Logo & Title */}
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#FFD84D] text-[#181B1F] flex items-center justify-center font-heading font-black text-xl shadow-lg">
                  M
                </div>
                <div>
                  <h2 className="font-heading font-black text-xl tracking-tight leading-none text-white uppercase">
                    MAULI
                  </h2>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mt-0.5">
                    COLLECTIVE
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-white/10 text-xs font-mono">
                <span className="text-[#FFD84D] uppercase font-bold tracking-wider block text-[10px]">
                  Core Platform Hubs:
                </span>
                <div className="space-y-2">
                  <Link
                    href="/platform/custom"
                    className="flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs"
                  >
                    <span>01 / Custom Next.js</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
                  </Link>
                  <Link
                    href="/platform/wix"
                    className="flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs"
                  >
                    <span>02 / Wix Studio</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#34D399]" />
                  </Link>
                  <Link
                    href="/platform/squarespace"
                    className="flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs"
                  >
                    <span>03 / Squarespace 7.1</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FBBF24]" />
                  </Link>
                  <Link
                    href="/platform/seo"
                    className="flex items-center justify-between p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white/80 hover:text-white transition-all text-xs"
                  >
                    <span>04 / SEO & Speed</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FFD84D]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Bottom Watermark & Status */}
            <div className="relative z-10 pt-8 border-t border-white/10 space-y-2">
              <span className="text-[10px] font-mono text-neutral-400 block uppercase">
                International Studio
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                Web Design. Development. Digital Growth. Worldwide Commissions.
              </p>
            </div>

            {/* Subtle background octopus / geometric emblem watermark */}
            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          </div>

          {/* ============================================================== */}
          {/* CENTER TOP / RIGHT TOP GRID: CARD 2 (CUSTOM) + CARD 3 (HELLO)  */}
          {/* ============================================================== */}
          <div className="md:col-span-9 grid grid-cols-1 md:grid-cols-9 gap-5 items-stretch">
            
            {/* ------------------------------------------------------------ */}
            {/* CARD 2 (CENTER TOP): CUSTOM DESIGN & NEXT.JS (COLOR: NAVY)   */}
            {/* ------------------------------------------------------------ */}
            <Link
              href="/platform/custom"
              className="md:col-span-5 rounded-[32px] bg-[#102A56] text-white p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-300 min-h-[300px]"
            >
              {/* Subtle blueprint grid */}
              <div className="absolute inset-0 bg-subtle-grid opacity-20 pointer-events-none" />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-blue-500/20 text-[#93C5FD] border border-blue-400/30 font-bold">
                    CUSTOM DESIGN &amp; SAAS
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#2563EB] group-hover:scale-110 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white leading-tight">
                  Next.js 14 &amp; Headless Architecture
                </h3>

                <p className="text-xs sm:text-sm text-blue-100/80 leading-relaxed max-w-sm">
                  Sub-second edge routing, custom state logic, and 100% full source code and Git repository ownership.
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-blue-200/60 uppercase block">Starting Investment:</span>
                  <span className="text-lg font-heading font-black text-white">$3,450 USD</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#93C5FD] group-hover:translate-x-1 transition-transform">
                  <span>View Custom Projects &rarr;</span>
                </div>
              </div>
            </Link>

            {/* ------------------------------------------------------------ */}
            {/* CARD 3 (TOP RIGHT): "HELLO 👋" STUDIO BIO CARD (COLOR: WHITE) */}
            {/* ------------------------------------------------------------ */}
            <div className="md:col-span-4 rounded-[32px] bg-white text-[#151515] p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-heading font-black text-[#151515]">
                    Hello 👋
                  </h3>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  <strong>MAULI WEB CO.</strong> is an international web design &amp; development studio. We build websites that <strong>Turn Your Vision Into</strong> digital reality across Custom Code, Wix Studio, Squarespace, and SEO Growth.
                </p>
              </div>

              <div className="pt-6 border-t border-[#E8E1D5] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#8C8C8C] uppercase">
                  Available Q1/Q2
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-heading font-black text-[#151515] hover:text-[#2563EB] uppercase tracking-wider flex items-center gap-1 transition-colors"
                >
                  <span>Start Inquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* CARD 4 (MIDDLE LEFT): SOCIAL & DIRECT CONNECT ICONS (WHITE)  */}
            {/* ------------------------------------------------------------ */}
            <div className="md:col-span-3 rounded-[32px] bg-white text-[#151515] p-6 flex flex-col justify-between shadow-sm">
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C8C8C] block mb-3">
                Direct Channels:
              </span>
              
              <div className="grid grid-cols-3 gap-3">
                <a
                  href="mailto:contact@mauliweb.co"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="Email Us"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="Twitter / X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="p-3 rounded-2xl bg-[#FFD84D] hover:bg-[#ffe066] text-[#151515] transition-all flex items-center justify-center font-bold"
                  title="Book Call"
                >
                  <Calendar className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-4 mt-4 border-t border-[#E8E1D5] text-[10px] font-mono text-[#8C8C8C]">
                &lt; 24h Response Time
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* CARD 5 (MIDDLE RIGHT TALL): WIX STUDIO FLAGSHIPS (MINT GREEN)*/}
            {/* Matches the vibrant mint green card in user's screenshot!    */}
            {/* ------------------------------------------------------------ */}
            <Link
              href="/platform/wix"
              className="md:col-span-6 rounded-[32px] bg-[#0D9488] text-white p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-300 min-h-[340px]"
            >
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/20 text-white font-bold border border-white/20">
                    WIX STUDIO FLAGSHIPS
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#0D9488] group-hover:scale-110 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-white leading-tight">
                  Bringing Vision to Life With Fluid Design
                </h3>

                <p className="text-xs sm:text-sm text-teal-50/90 leading-relaxed max-w-sm">
                  Sub-second global CDN delivery, fluid proportional responsive canvases, and complete marketing agility without developer bottlenecks.
                </p>

                <div className="pt-2">
                  <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/20 hover:bg-white text-white hover:text-[#0D9488] font-heading font-bold text-xs uppercase tracking-wider transition-all">
                    <span>Explore Wix Studio Hub &rarr;</span>
                  </span>
                </div>
              </div>

              {/* Artistic illustrative graphic filling the bottom right (like screenshot!) */}
              <div className="relative z-10 pt-8 border-t border-white/20 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-teal-100 uppercase block">Starting Investment:</span>
                  <span className="text-xl font-heading font-black text-white">$1,450 USD</span>
                </div>
                <div className="text-xs font-mono text-white/90">
                  Fixed Pricing &bull; 7–10 Days Delivery
                </div>
              </div>

              {/* Decorative background glow & artistic illustration sphere */}
              <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-tr from-[#34D399] to-[#059669] opacity-70 blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
            </Link>

          </div>

          {/* ============================================================== */}
          {/* BOTTOM ROW: CARD 6 (SQUARESPACE), CARD 7 (SEO), CARD 8 (TESTI)  */}
          {/* ============================================================== */}

          {/* -------------------------------------------------------------- */}
          {/* CARD 6: SQUARESPACE 7.1 PORTFOLIOS (COLOR: WARM TERRACOTTA/AMBER)*/}
          {/* -------------------------------------------------------------- */}
          <Link
            href="/platform/squarespace"
            className="md:col-span-4 rounded-[32px] bg-[#B45309] text-white p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-300 min-h-[280px]"
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 font-bold">
                  SQUARESPACE 7.1
                </span>
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white group-hover:bg-[#F59E0B] group-hover:text-black group-hover:scale-110 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white leading-tight">
                Curated Editorial Monographs
              </h3>

              <p className="text-xs text-amber-100/80 leading-relaxed">
                Pristine typography hierarchy for luxury ateliers, fine artists, and architects. Zero maintenance overhead.
              </p>
            </div>

            <div className="relative z-10 pt-6 border-t border-white/15 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-amber-200/70 uppercase block">Starting Investment:</span>
                <span className="text-lg font-heading font-black text-white">$1,250 USD</span>
              </div>
              <div className="text-xs font-bold text-amber-200 group-hover:translate-x-1 transition-transform">
                <span>Explore &rarr;</span>
              </div>
            </div>
          </Link>

          {/* -------------------------------------------------------------- */}
          {/* CARD 7: SEO, SPEED & DIGITAL GROWTH (COLOR: VIBRANT YELLOW)    */}
          {/* -------------------------------------------------------------- */}
          <Link
            href="/platform/seo"
            className="md:col-span-4 rounded-[32px] bg-[#FFD84D] text-[#151515] p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-300 min-h-[280px]"
          >
            <div className="space-y-4 relative z-10">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#151515] text-[#FFD84D] font-bold">
                  SEO &amp; SPEED PERFORMANCE
                </span>
                <span className="w-8 h-8 rounded-full bg-[#151515] flex items-center justify-center text-[#FFD84D] group-hover:scale-110 transition-all">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-[#151515] leading-tight">
                Search Authority &amp; Core Web Vitals
              </h3>

              <p className="text-xs text-[#404040] leading-relaxed">
                Sub-400ms global TTFB, 100/100 Lighthouse benchmark optimization, and structured search indexing.
              </p>
            </div>

            <div className="relative z-10 pt-6 border-t border-black/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono text-[#555555] uppercase block">Audit Sprint:</span>
                <span className="text-lg font-heading font-black text-[#151515]">$450 USD</span>
              </div>
              <div className="text-xs font-bold text-[#151515] group-hover:translate-x-1 transition-transform">
                <span>View SEO Hub &rarr;</span>
              </div>
            </div>
          </Link>

          {/* -------------------------------------------------------------- */}
          {/* CARD 8: CLIENT TESTIMONIALS & SCHEDULE QUICK TRIGGER (WHITE)   */}
          {/* Matches the Testimonials card in user's screenshot with < >    */}
          {/* -------------------------------------------------------------- */}
          <div className="md:col-span-4 rounded-[32px] bg-white text-[#151515] p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden min-h-[280px]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-black text-xl text-[#151515]">
                  Testimonials
                </h4>
                
                {/* Carousel navigation arrows < > from screenshot */}
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrevTestimonial}
                    className="p-1.5 rounded-full hover:bg-[#F4F2EE] text-[#151515] transition-colors"
                    title="Previous Testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextTestimonial}
                    className="p-1.5 rounded-full hover:bg-[#F4F2EE] text-[#151515] transition-colors"
                    title="Next Testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex text-amber-400 text-xs gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>

              <blockquote className="text-xs sm:text-sm text-[#444444] leading-relaxed italic min-h-[64px]">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </blockquote>
            </div>

            <div className="pt-4 border-t border-[#E8E1D5] flex items-center justify-between">
              <div>
                <strong className="text-xs text-[#151515] block font-heading font-bold">
                  {currentTestimonial.author}
                </strong>
                <span className="text-[11px] text-[#8C8C8C] block">
                  {currentTestimonial.role}
                </span>
              </div>

              <Link
                href="/contact"
                className="text-xs font-mono font-bold text-[#2563EB] hover:underline"
              >
                Schedule &rarr;
              </Link>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
