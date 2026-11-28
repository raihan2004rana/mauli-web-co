'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X, ShoppingBag, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile drawer on route navigation
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Work', href: '/portfolio', count: '04' },
    { name: 'Services', href: '/services', count: '05' },
    { name: 'Studio', href: '/about', count: 'About' },
    { name: 'Contact', href: '/contact', count: 'Inquire' },
  ];

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'clean-nav-scrolled py-3.5 text-[#0D0D0D]'
            : 'clean-nav py-4 sm:py-5 text-[#0D0D0D]'
        )}
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* Studio Identity / Monogram (Lighthouse / AWSMD Clean Typography) */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-7 h-7 rounded-lg bg-[#0D0D0D] flex items-center justify-center text-white font-heading font-black text-xs tracking-tight transition-transform duration-200 group-hover:scale-95 shadow-sm">
                <span>M</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-black text-base sm:text-lg tracking-tight uppercase text-[#0D0D0D]">
                  MAULI <span className="text-[#666666] font-medium">WEB CO.</span>
                </span>
                <span className="hidden md:inline-block text-[10px] uppercase font-mono tracking-widest text-[#8C8C8C]">
                  / Studio
                </span>
              </div>
            </Link>

            {/* Desktop Center Links */}
            <nav className="hidden md:flex items-center gap-1 bg-[#FFFFFF]/80 border border-[#E8E4DA] rounded-full px-4 py-1.5 shadow-sm backdrop-blur-md">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      'text-xs font-semibold px-4 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5',
                      isActive
                        ? 'bg-[#0D0D0D] text-white'
                        : 'text-[#525252] hover:text-[#0D0D0D] hover:bg-[#F3EFE6]/70'
                    )}
                  >
                    <span>{link.name}</span>
                    <span className={cn('text-[10px] font-mono opacity-50', isActive && 'text-neutral-400')}>
                      {link.count}
                    </span>
                  </Link>
                );
              })}
            </nav>

            {/* Right Action & Studio Status */}
            <div className="hidden lg:flex items-center gap-3">
              
              {/* Studio Availability Pill */}
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono tracking-tight bg-[#FFFFFF] border border-[#E8E4DA] text-[#525252] shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-subtle" />
                <span>Available Q1/Q2</span>
              </div>

              {/* Instant Purchase CTA */}
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-full bg-[#FFFFFF] hover:bg-[#F3EFE6] text-[#0D0D0D] border border-[#E8E4DA] transition-all duration-200 shadow-sm"
              >
                <ShoppingBag className="w-3.5 h-3.5 text-[#525252]" />
                <span>Marketplace</span>
              </Link>

              {/* Start Project Primary Action */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold px-5 py-2 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white shadow-sm transition-all duration-200 group"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 md:hidden">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center text-xs font-bold px-3.5 py-1.5 rounded-full bg-[#0D0D0D] text-white"
              >
                Start
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D]"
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
        <div className="fixed inset-0 z-40 bg-[#FAF8F5]/98 backdrop-blur-2xl pt-24 px-6 md:hidden flex flex-col justify-between pb-10">
          <div className="space-y-6">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] block">
              Navigation
            </span>
            <div className="space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="flex items-center justify-between text-2xl font-black text-[#0D0D0D] py-2 border-b border-[#E8E4DA]"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-[#8C8C8C]">({link.count})</span>
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <Link
              href="/services"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] font-bold text-sm"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Browse Services Marketplace</span>
            </Link>
            <Link
              href="/contact"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#0D0D0D] text-white font-bold text-sm shadow-md"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
