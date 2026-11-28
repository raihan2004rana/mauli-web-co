'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, ArrowUp, Mail } from 'lucide-react';

export const Footer = () => {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin') || pathname === '/') {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-deepBlack text-white pt-20 pb-12 relative overflow-hidden border-t border-charcoal">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Top Row: Brand & Quick Action */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-14 border-b border-white/10">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-deepBlack font-heading font-black text-sm">
                <span>M</span>
              </div>
              <span className="font-heading font-black text-2xl tracking-tight text-white uppercase">
                MAULI <span className="text-vibrantYellow">WEB CO.</span>
              </span>
            </div>
            <p className="text-neutral-400 text-sm leading-relaxed">
              We design and engineer high-performance digital experiences across Custom Next.js, Wix Studio, and Squarespace for visionary businesses worldwide.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="btn-yellow px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white text-xs font-bold uppercase tracking-wider border border-white/15 transition-colors"
            >
              <span>Browse Packages</span>
            </Link>
          </div>
        </div>

        {/* Middle Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          
          {/* Col 1: Platform Capabilities */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#888888] block">
              Platforms
            </span>
            <ul className="space-y-2.5 text-neutral-300 font-medium">
              <li>
                <Link href="/services#custom" className="hover:text-vibrantYellow transition-colors">
                  Custom Next.js &amp; TS
                </Link>
              </li>
              <li>
                <Link href="/services#wix" className="hover:text-vibrantYellow transition-colors">
                  Wix Studio Websites
                </Link>
              </li>
              <li>
                <Link href="/services#squarespace" className="hover:text-vibrantYellow transition-colors">
                  Squarespace Portfolios
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 2: Studio */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#888888] block">
              Agency
            </span>
            <ul className="space-y-2.5 text-neutral-300 font-medium">
              <li>
                <Link href="/portfolio" className="hover:text-vibrantYellow transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-vibrantYellow transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-vibrantYellow transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-vibrantYellow transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Inquiries */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#888888] block">
              Direct Contact
            </span>
            <div className="space-y-1.5 text-neutral-300">
              <p className="font-bold text-white text-sm">hello@mauliweb.co</p>
              <p className="text-neutral-400 text-xs">Response &lt; 24h &bull; Worldwide</p>
            </div>
          </div>

          {/* Col 4: Trust Policy */}
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#888888] block">
              Standards
            </span>
            <ul className="space-y-2 text-neutral-400 text-xs">
              <li className="text-neutral-300 font-medium">&bull; 100% Code &amp; IP Transfer</li>
              <li className="text-neutral-300 font-medium">&bull; Sub-Second Performance</li>
              <li className="text-neutral-300 font-medium">&bull; Zero Vendor Lock-in</li>
            </ul>
          </div>

        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500 font-mono">
          <div className="flex flex-wrap items-center gap-6">
            <span>&copy; {new Date().getFullYear()} MAULI WEB CO. All rights reserved.</span>
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-white transition-colors"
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
