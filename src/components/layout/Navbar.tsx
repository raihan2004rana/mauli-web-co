'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X, ShoppingBag } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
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

  const isLightPage = pathname === '/about' || pathname.startsWith('/orders') || pathname === '/privacy' || pathname === '/terms';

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
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'editorial-nav-dark py-4 text-white shadow-2xl'
            : isLightPage
            ? 'bg-warm/80 backdrop-blur-md border-b border-softGrey/30 py-6 text-ink'
            : 'bg-ink/80 backdrop-blur-md border-b border-white/5 py-6 text-white'
        )}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12">
          <div className="flex items-center justify-between">
            
            {/* Studio Identity / Monogram */}
            <Link href="/" className="flex items-center gap-3.5 group">
              <div className="w-8 h-8 rounded-sm bg-royal flex items-center justify-center text-white font-heading font-black text-sm tracking-tight transition-transform duration-300 group-hover:scale-95 shadow-glow-royal">
                <span>M</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-heading font-black text-lg tracking-tight uppercase">
                  MAULI <span className="text-royal">WEB CO.</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-mono tracking-widest text-softGrey">
                  / Studio
                </span>
              </div>
            </Link>

            {/* Desktop Center Links */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      'text-xs uppercase tracking-widest font-semibold transition-all duration-200 relative py-1 group flex items-center gap-1.5',
                      isActive
                        ? 'text-royal'
                        : scrolled || !isLightPage
                        ? 'text-softGrey-light hover:text-white'
                        : 'text-ink/80 hover:text-ink'
                    )}
                  >
                    <span>{link.name}</span>
                    <span className="text-[9px] font-mono opacity-50 font-normal">
                      ({link.count})
                    </span>
                    <span
                      className={cn(
                        'absolute bottom-0 left-0 w-0 h-[1.5px] bg-royal transition-all duration-300 group-hover:w-full',
                        isActive && 'w-full'
                      )}
                    />
                  </Link>
                );
              })}
            </nav>

            {/* Right Action & Studio Status */}
            <div className="hidden lg:flex items-center gap-5">
              
              {/* Studio Availability Pill */}
              <div
                className={cn(
                  'flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono tracking-tight border',
                  scrolled || !isLightPage
                    ? 'border-white/10 bg-white/5 text-softGrey-light'
                    : 'border-ink/10 bg-black/5 text-ink'
                )}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse-subtle" />
                <span>Q1/Q2 Available</span>
              </div>

              {/* Instant Purchase CTA */}
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-4 py-2.5 rounded-sm bg-white/10 hover:bg-royal text-white border border-white/15 transition-all duration-300"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>Services</span>
              </Link>

              {/* Start Project Primary Action */}
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-bold px-5 py-2.5 rounded-sm bg-royal hover:bg-royal-hover text-white shadow-glow-royal transition-all duration-300 group"
              >
                <span>Start Project</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center gap-3 md:hidden">
              <Link
                href="/contact"
                className="text-[11px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-sm bg-royal text-white"
              >
                Inquire
              </Link>
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle navigation drawer"
                className={cn(
                  'p-2 rounded-sm border transition-colors',
                  scrolled || !isLightPage
                    ? 'border-white/10 text-white hover:bg-white/10'
                    : 'border-ink/10 text-ink hover:bg-ink/5'
                )}
              >
                {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-ink text-white flex flex-col justify-between p-8 pt-28 md:hidden animate-in fade-in duration-300">
          <div className="space-y-6">
            <span className="text-[10px] uppercase font-mono tracking-widest text-softGrey block border-b border-white/10 pb-2">
              Navigation Index
            </span>
            <ul className="space-y-4">
              {navLinks.map((link, idx) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-baseline justify-between py-2 border-b border-white/5 text-2xl font-heading font-black tracking-tight text-white hover:text-royal transition-colors"
                  >
                    <span>{link.name}</span>
                    <span className="text-xs font-mono text-softGrey">0{idx + 1}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="flex items-center justify-between text-xs font-mono text-softGrey">
              <span>Studio: Worldwide</span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Available for commission
              </span>
            </div>
            <Link
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="w-full py-4 text-center font-heading font-black uppercase tracking-wider text-sm bg-royal text-white rounded-sm block"
            >
              Start Your Project &rarr;
            </Link>
          </div>
        </div>
      )}
    </>
  );
};
