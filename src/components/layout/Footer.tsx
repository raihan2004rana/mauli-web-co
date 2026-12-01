'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { INITIAL_SITE_CONTENT, ChromeContentConfig } from '@/lib/site-content';

export const Footer = () => {
  const pathname = usePathname();
  const [chrome, setChrome] = useState<ChromeContentConfig>(INITIAL_SITE_CONTENT.chrome);
  const [contactEmail, setContactEmail] = useState('contact@mauliweb.co');
  const [agencyName, setAgencyName] = useState('MAULI WEB CO.');

  useEffect(() => {
    Promise.all([
      fetch('/api/site-content').then((r) => r.json()).catch(() => null),
      fetch('/api/settings').then((r) => r.json()).catch(() => null),
    ]).then(([contentData, settingsData]) => {
      if (contentData?.content?.chrome) {
        setChrome(contentData.content.chrome);
      }
      if (settingsData?.settings) {
        if (settingsData.settings.contactEmail) {
          setContactEmail(settingsData.settings.contactEmail);
        }
        if (settingsData.settings.agencyName) {
          setAgencyName(settingsData.settings.agencyName);
        }
      }
    });
  }, [pathname]);

  // Exclude admin dashboard and home welcoming grid
  if (pathname?.startsWith('/admin') || pathname === '/') {
    return null;
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white text-[#151515] pt-20 pb-4 relative overflow-hidden border-t border-[#EAE6DF]">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Top Row: Brand & Quick Actions */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-14 border-b border-[#EAE6DF]">
          <div className="space-y-3 max-w-xl">
            <Link href="/" className="flex items-center gap-2.5 group inline-flex">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#CCFF00] flex items-center justify-center text-[#151515] font-heading font-black text-sm sm:text-base tracking-tight transition-transform duration-200 group-hover:scale-95 shadow-sm">
                <span>M</span>
              </div>
              <div className="flex items-baseline gap-1.5">
                <span className="font-heading font-black text-lg sm:text-xl tracking-tight text-[#151515] uppercase">
                  MAULI
                </span>
                <span className="text-xs font-mono tracking-widest text-[#777777] uppercase font-semibold">
                  WEB CO.
                </span>
              </div>
            </Link>
            <p className="text-[#555555] text-sm leading-relaxed">
              {chrome.footerDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="px-7 py-3.5 rounded-full bg-[#FFFF00] hover:bg-[#E6E600] text-[#151515] text-xs font-heading font-black uppercase tracking-wider transition-all shadow-md flex items-center gap-2"
            >
              <span>{chrome.navCtaText}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              href="/services"
              className="px-6 py-3.5 rounded-full bg-[#F4F2EE] hover:bg-[#EAE6DF] text-[#151515] text-xs font-heading font-bold uppercase tracking-wider border border-[#EAE6DF] transition-colors"
            >
              <span>Browse Packages</span>
            </Link>
          </div>
        </div>

        {/* Middle Navigation Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          
          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#8C8C8C] block font-bold">
              Platforms
            </span>
            <ul className="space-y-2.5 text-[#555555] font-medium">
              <li>
                <Link href="/platform/custom" className="hover:text-[#151515] transition-colors">
                  Custom Next.js &amp; TS
                </Link>
              </li>
              <li>
                <Link href="/platform/wix" className="hover:text-[#151515] transition-colors">
                  Wix Studio Websites
                </Link>
              </li>
              <li>
                <Link href="/platform/squarespace" className="hover:text-[#151515] transition-colors">
                  Squarespace Portfolios
                </Link>
              </li>
              <li>
                <Link href="/platform/seo" className="hover:text-[#151515] transition-colors">
                  SEO &amp; Speed Growth
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#8C8C8C] block font-bold">
              Agency
            </span>
            <ul className="space-y-2.5 text-[#555555] font-medium">
              <li>
                <Link href="/portfolio" className="hover:text-[#151515] transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#151515] transition-colors">
                  Marketplace
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#151515] transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#151515] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#8C8C8C] block font-bold">
              Direct Contact
            </span>
            <div className="space-y-1.5 text-[#555555]">
              <a
                href={`mailto:${contactEmail}`}
                className="font-bold text-[#151515] text-sm font-mono hover:underline block"
              >
                {contactEmail}
              </a>
              <p className="text-[#8C8C8C] text-xs font-mono">{chrome.footerResponseNote}</p>
            </div>
          </div>

          <div className="space-y-4">
            <span className="text-[11px] uppercase font-mono tracking-widest text-[#8C8C8C] block font-bold">
              Standards
            </span>
            <ul className="space-y-2 text-[#555555] text-xs">
              {chrome.footerStandards.map((std, i) => (
                <li key={i} className="font-medium">&bull; {std}</li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom Colophon Bar */}
        <div className="pt-8 border-t border-[#EAE6DF] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C8C8C] font-mono">
          <div className="flex flex-wrap items-center gap-6">
            <span>&copy; {new Date().getFullYear()} {agencyName} All rights reserved.</span>
            <Link href="/privacy" className="hover:text-[#151515] transition-colors">Privacy</Link>
            <Link href="/terms" className="hover:text-[#151515] transition-colors">Terms</Link>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="flex items-center gap-1.5 hover:text-[#151515] transition-colors"
            aria-label="Scroll to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Edge-to-Edge Continuous Smooth Scrolling Marquee */}
      <div className="w-full pt-10 sm:pt-14 pb-2 border-t border-[#EAE6DF] overflow-hidden select-none bg-white">
        <div className="flex whitespace-nowrap">
          <motion.div
            className="flex shrink-0 items-center gap-8 sm:gap-14"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 25,
            }}
          >
            {[...Array(6)].map((_, i) => (
              <div key={i} className="flex items-center gap-8 sm:gap-14">
                <span className="text-5xl sm:text-8xl md:text-9xl lg:text-[130px] font-heading font-black text-[#151515] tracking-tighter uppercase leading-none">
                  {chrome.footerMarqueeText}
                </span>
                <span className="w-3.5 h-3.5 sm:w-5 sm:h-5 rounded-full bg-[#FFFF00] shrink-0" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
};
