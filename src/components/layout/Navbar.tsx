'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';
import { INITIAL_SITE_CONTENT, ChromeContentConfig } from '@/lib/site-content';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [chrome, setChrome] = useState<ChromeContentConfig>(INITIAL_SITE_CONTENT.chrome);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    fetch('/api/site-content')
      .then((res) => res.json())
      .then((data) => {
        if (data?.content?.chrome) {
          setChrome(data.content.chrome);
        }
      })
      .catch(() => {});
  }, [pathname]);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/admin') || pathname === '/') {
    return null;
  }

  const navLinks = [
    { name: 'Work', href: '/portfolio' },
    { name: 'Services', href: '/services' },
    { name: 'Studio', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled ? 'nav-blur-scrolled py-3.5' : 'nav-blur py-5'
        )}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* Logo: Monogram + Wordmark */}
            <Link href="/" className="flex items-center gap-2.5 group">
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

            {/* Desktop Navigation Links (AWSMD & Halo Lab minimal pill bar) */}
            <nav className="hidden md:flex items-center gap-1 bg-[#FFFFFF] border border-[#E8E1D5] rounded-full px-3 py-1.5 shadow-sm">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      'text-xs font-bold px-4 py-2 rounded-full transition-all duration-200 tracking-wide',
                      isActive
                        ? 'bg-deepBlack text-white'
                        : 'text-[#444444] hover:text-deepBlack hover:bg-[#F5F0E8]'
                    )}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action Cluster (Visible on Tablet md+ AND Desktop lg+) */}
            <div className="hidden md:flex items-center gap-2 lg:gap-3">
              <Link
                href="/services"
                className="hidden lg:inline-flex items-center gap-2 text-xs font-bold px-4 py-2.5 rounded-full bg-[#FFFFFF] text-deepBlack border border-[#E8E1D5] hover:bg-[#F5F0E8] transition-colors shadow-sm"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-royalBlue" />
                <span>{chrome.navMarketplaceText}</span>
              </Link>

              {/* Prominent Let's Talk CTA */}
              <Link
                href="/contact"
                className="btn-yellow px-4 lg:px-5 py-2 lg:py-2.5 text-xs font-extrabold uppercase tracking-wider group"
              >
                <span>{chrome.navCtaText}</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Hamburger Button */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="/contact"
                className="btn-yellow px-3.5 py-1.5 text-xs font-extrabold uppercase"
              >
                {chrome.navCtaText}
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full bg-white border border-[#E8E1D5] text-deepBlack"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF9F6]/98 backdrop-blur-2xl pt-24 px-6 md:hidden flex flex-col justify-between pb-10">
          <div className="space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#888888] block">
              Menu
            </span>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center justify-between text-3xl font-black text-deepBlack py-2.5 border-b border-[#E8E1D5]"
                >
                  <span>{link.name}</span>
                  <ArrowUpRight className="w-5 h-5 text-[#888888]" />
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href="/services"
              className="w-full inline-flex items-center justify-center gap-2 py-4 rounded-full bg-[#FFFFFF] border border-[#E8E1D5] text-deepBlack font-bold text-sm"
            >
              <ShoppingBag className="w-4 h-4 text-royalBlue" />
              <span>Browse Services Marketplace</span>
            </Link>
            <Link
              href="/contact"
              className="w-full btn-yellow py-4 text-sm font-extrabold uppercase tracking-wider"
            >
              <span>Let&apos;s Talk About Your Project</span>
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
