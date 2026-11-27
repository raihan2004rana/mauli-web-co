'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ArrowUp, Globe, Sparkles } from 'lucide-react';

export const Footer = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-ink text-softGrey-light pt-24 pb-12 border-t border-white/10 relative overflow-hidden">
      
      {/* Background Decorative Blueprint Grid Line */}
      <div className="absolute inset-0 bg-[radial-gradient(#245BDB_1px,transparent_1px)] [background-size:32px_32px] opacity-10 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 space-y-20">
        
        {/* Top Split: Agency Manifesto & Immediate Action */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10 items-start">
          
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-royal animate-pulse-subtle" />
              <span className="text-xs uppercase font-mono tracking-widest text-softGrey">
                Creative Digital Studio &bull; Worldwide Delivery
              </span>
            </div>

            <h2 className="font-heading font-black text-4xl sm:text-6xl text-white tracking-tight uppercase leading-[1.05]">
              Digital experiences with{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal">
                character,
              </span>{' '}
              purpose, and precision.
            </h2>

            <p className="text-softGrey text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              We engineer custom-coded digital applications and design award-winning websites on Wix Studio and Squarespace for visionary businesses worldwide.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between h-full space-y-8 lg:items-end">
            <div className="p-6 rounded-sm bg-white/5 border border-white/10 space-y-4 max-w-sm w-full">
              <span className="text-[10px] uppercase font-mono tracking-widest text-royal block">
                [ Direct Purchasing ]
              </span>
              <h4 className="font-heading font-black text-white text-base">
                Productized Website Packages
              </h4>
              <p className="text-xs text-softGrey leading-relaxed">
                Purchase predefined flagship website builds with fixed pricing, transparent deliverables, and guaranteed timelines.
              </p>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs uppercase font-bold text-royal hover:text-white transition-colors group"
              >
                <span>Browse Services Catalog</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            <div className="flex items-center gap-4 text-xs font-mono text-softGrey">
              <span>Studio Hours: 09:00 &ndash; 18:00 UTC</span>
              <span>&bull;</span>
              <span>Worldwide Remote</span>
            </div>
          </div>

        </div>

        {/* Middle Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 text-xs">
          
          {/* Col 1: Platforms */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-softGrey block">
              01 / Core Platforms
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services#custom" className="text-white hover:text-royal transition-colors">
                  Custom Next.js & TypeScript
                </Link>
              </li>
              <li>
                <Link href="/services#wix" className="text-white hover:text-royal transition-colors">
                  Wix Studio Bespoke Design
                </Link>
              </li>
              <li>
                <Link href="/services#squarespace" className="text-white hover:text-royal transition-colors">
                  Squarespace Monograph Design
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-white hover:text-royal transition-colors">
                  Platform Recommendation Matrix
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Capabilities */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-softGrey block">
              02 / Capabilities
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/services?category=E-commerce" className="text-white hover:text-royal transition-colors">
                  E-Commerce Storefronts
                </Link>
              </li>
              <li>
                <Link href="/services?category=Web+Applications" className="text-white hover:text-royal transition-colors">
                  SaaS Web Applications
                </Link>
              </li>
              <li>
                <Link href="/services?category=Portfolio" className="text-white hover:text-royal transition-colors">
                  Architectural Portfolios
                </Link>
              </li>
              <li>
                <Link href="/services?category=Landing+Pages" className="text-white hover:text-royal transition-colors">
                  High-Impact Landing Pages
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Studio */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-softGrey block">
              03 / Studio
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/portfolio" className="text-white hover:text-royal transition-colors">
                  Exhibition & Works
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-white hover:text-royal transition-colors">
                  Philosophy & Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white hover:text-royal transition-colors">
                  Client Inquiry
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="text-softGrey hover:text-white transition-colors">
                  Client & Admin Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Legal & Standards */}
          <div className="space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-widest text-softGrey block">
              04 / Compliance
            </span>
            <ul className="space-y-2.5">
              <li>
                <Link href="/privacy" className="text-white hover:text-royal transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-white hover:text-royal transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/sitemap.xml" className="text-white hover:text-royal transition-colors">
                  XML Sitemap
                </Link>
              </li>
              <li>
                <span className="text-softGrey">Strict 100% IP Ownership</span>
              </li>
            </ul>
          </div>

          {/* Col 5: Back to top button */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex lg:justify-end items-start pt-2">
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-sm border border-white/10 hover:border-royal hover:text-royal text-softGrey transition-all duration-300 group"
            >
              <span className="text-xs uppercase font-mono tracking-wider">Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>

        </div>

        {/* Oversized Brand Typography Display */}
        <div className="pt-8 border-t border-white/5 select-none overflow-hidden">
          <div className="flex items-center justify-between text-white/10 font-heading font-black tracking-tighter text-6xl sm:text-8xl md:text-[130px] lg:text-[170px] uppercase leading-none whitespace-nowrap">
            <span>MAULI</span>
            <span className="text-royal/20">WEB</span>
            <span>CO.</span>
          </div>
        </div>

        {/* Bottom Metadata Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-softGrey pt-6 border-t border-white/5">
          <div>
            &copy; {new Date().getFullYear()} MAULI WEB CO. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span>Digital Design &bull; Development &bull; Growth</span>
            <span className="hidden sm:inline">&bull;</span>
            <span className="text-royal">Awwwards-Caliber Craft</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
