'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ArrowUp, Globe, Sparkles, CheckCircle2 } from 'lucide-react';

export const Footer = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0D0D0D] text-white pt-24 pb-12 relative overflow-hidden">
      
      {/* Subtle Blueprint Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(#FFFFFF_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20">
        
        {/* Top Split: Agency Statement & Immediate Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-neutral-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Independent Digital Agency &bull; Worldwide Delivery</span>
            </div>

            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight uppercase leading-[1.05]">
              Digital experiences with{' '}
              <span className="font-serif italic font-normal text-neutral-400 lowercase tracking-normal">
                character,
              </span>{' '}
              purpose, and precision.
            </h2>

            <p className="text-neutral-400 text-base leading-relaxed max-w-xl font-normal">
              We design and build distinctive digital experiences for businesses worldwide &mdash; across Custom Next.js web applications, Wix Studio portals, and Squarespace editorial portfolios.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 lg:items-end">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-4 max-w-md w-full backdrop-blur-md">
              <span className="text-xs uppercase font-mono tracking-widest text-neutral-400 block">
                Direct Services Marketplace
              </span>
              <h4 className="font-heading font-black text-white text-xl">
                Ready-to-Launch Website Packages
              </h4>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Purchase predefined flagship website builds with server-verified pricing, transparent deliverables, and guaranteed timelines.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs uppercase font-bold text-white hover:text-neutral-300 transition-colors pt-2 group"
              >
                <span>Browse Services Catalog</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-neutral-400">
              <span>Studio Hours: 09:00 &ndash; 18:00 UTC</span>
              <span>&bull;</span>
              <span>Remote Worldwide</span>
            </div>
          </div>

        </div>

        {/* Middle Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 text-xs">
          
          {/* Col 1: Platforms */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-neutral-500 block">
              Core Platforms
            </span>
            <ul className="space-y-3 text-neutral-300">
              <li>
                <Link href="/services#custom" className="hover:text-white transition-colors">
                  Custom Next.js & TypeScript
                </Link>
              </li>
              <li>
                <Link href="/services#wix" className="hover:text-white transition-colors">
                  Wix Studio Bespoke Design
                </Link>
              </li>
              <li>
                <Link href="/services#squarespace" className="hover:text-white transition-colors">
                  Squarespace Monograph Design
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Platform Comparison Matrix
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Capabilities */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-neutral-500 block">
              Capabilities
            </span>
            <ul className="space-y-3 text-neutral-300">
              <li>
                <Link href="/services?category=E-commerce" className="hover:text-white transition-colors">
                  E-Commerce Storefronts
                </Link>
              </li>
              <li>
                <Link href="/services?category=Web+Applications" className="hover:text-white transition-colors">
                  SaaS Web Applications
                </Link>
              </li>
              <li>
                <Link href="/services?category=Website+Redesign" className="hover:text-white transition-colors">
                  Website Redesign Sprints
                </Link>
              </li>
              <li>
                <Link href="/services?category=Landing+Pages" className="hover:text-white transition-colors">
                  High-Impact Landing Pages
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-neutral-500 block">
              Studio
            </span>
            <ul className="space-y-3 text-neutral-300">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About & Biography
                </Link>
              </li>
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Exhibition & Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Request Quotation
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-white transition-colors text-neutral-500">
                  Staff Console
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Standards */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-neutral-500 block">
              Standards
            </span>
            <ul className="space-y-3 text-neutral-400">
              <li className="flex items-center gap-1.5 text-neutral-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>100% IP Code Transfer</span>
              </li>
              <li className="flex items-center gap-1.5 text-neutral-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>100/100 Core Web Vitals</span>
              </li>
              <li className="flex items-center gap-1.5 text-neutral-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Triple-Platform Freedom</span>
              </li>
              <li className="flex items-center gap-1.5 text-neutral-300">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                <span>Zero Lock-In Guarantee</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Location & Direct Inquiries */}
          <div className="space-y-4 col-span-2 sm:col-span-1">
            <span className="text-[11px] uppercase font-mono tracking-widest text-neutral-500 block">
              Direct Contact
            </span>
            <div className="space-y-2 text-neutral-300">
              <p className="font-semibold text-white">hello@mauliweb.co</p>
              <p className="text-neutral-400 leading-relaxed">
                Accepting new client engagements for Q1/Q2.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-white hover:text-neutral-300 font-bold underline underline-offset-4"
                >
                  <span>Start inquiry</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div className="flex flex-wrap items-center gap-6">
            <span>&copy; {new Date().getFullYear()} MAULI WEB CO. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-2 hover:text-white transition-colors font-mono"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
