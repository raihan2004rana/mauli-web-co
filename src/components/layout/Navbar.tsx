'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Menu, X, ArrowUpRight, Sparkles, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [platformDropdown, setPlatformDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsOpen(false);
    setPlatformDropdown(false);
  }, [pathname]);

  if (pathname.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'Portfolio', href: '/portfolio' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  const platforms = [
    {
      name: 'Custom Development',
      desc: 'Next.js, TypeScript & scalable web applications',
      href: '/services#custom',
      badge: 'Full Stack',
    },
    {
      name: 'Wix Studio',
      desc: 'Dynamic, feature-rich & visual drag-and-drop',
      href: '/services#wix',
      badge: 'Certified',
    },
    {
      name: 'Squarespace',
      desc: 'Pristine editorial typography & luxury portfolios',
      href: '/services#squarespace',
      badge: 'Expert',
    },
  ];

  const isDarkHeroPage = pathname === '/';

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'glass-nav shadow-sm py-3.5'
          : isDarkHeroPage
          ? 'bg-transparent py-5 text-white'
          : 'bg-white/80 backdrop-blur-md border-b border-slate-100 py-4'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-navy flex items-center justify-center text-white font-heading font-black text-xl shadow-md shadow-navy/20 group-hover:scale-105 transition-transform">
              <span className="text-sky font-extrabold tracking-tight">M</span>
            </div>
            <div className="flex flex-col">
              <span
                className={cn(
                  'font-heading font-black text-lg sm:text-xl tracking-tight transition-colors',
                  scrolled || !isDarkHeroPage ? 'text-navy' : 'text-white'
                )}
              >
                MAULI <span className="text-royal">WEB CO.</span>
              </span>
              <span
                className={cn(
                  'text-[10px] tracking-wider uppercase font-semibold font-sans',
                  scrolled || !isDarkHeroPage ? 'text-slate-500' : 'text-sky/90'
                )}
              >
                Web Design &bull; Development
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <Link
              href="/"
              className={cn(
                'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === '/'
                  ? scrolled
                    ? 'text-royal font-semibold'
                    : 'text-white font-semibold'
                  : scrolled || !isDarkHeroPage
                  ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              )}
            >
              Home
            </Link>

            {/* Platforms Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setPlatformDropdown(true)}
              onMouseLeave={() => setPlatformDropdown(false)}
            >
              <button
                className={cn(
                  'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors inline-flex items-center gap-1',
                  scrolled || !isDarkHeroPage
                    ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                    : 'text-slate-200 hover:text-white hover:bg-white/10'
                )}
              >
                <span>Platforms</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </button>

              {platformDropdown && (
                <div className="absolute top-full left-0 w-80 bg-white rounded-xl shadow-premium border border-slate-100 p-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    Platform Ecosystem
                  </div>
                  <div className="mt-1 space-y-1">
                    {platforms.map((p) => (
                      <Link
                        key={p.name}
                        href={p.href}
                        className="block p-2.5 rounded-lg hover:bg-slate-50 transition-colors group"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-navy group-hover:text-royal">
                            {p.name}
                          </span>
                          <span className="text-[10px] bg-sky/20 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                            {p.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-1">{p.desc}</p>
                      </Link>
                    ))}
                  </div>
                  <div className="p-2 border-t border-slate-100 mt-2 bg-slate-50/70 rounded-b-lg">
                    <p className="text-[11px] text-slate-500 leading-tight">
                      Unsure which is best? We evaluate and recommend the ideal platform for your goals.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/services"
              className={cn(
                'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === '/services'
                  ? scrolled
                    ? 'text-royal font-semibold'
                    : 'text-white font-semibold'
                  : scrolled || !isDarkHeroPage
                  ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              )}
            >
              Services
            </Link>

            <Link
              href="/portfolio"
              className={cn(
                'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === '/portfolio'
                  ? scrolled
                    ? 'text-royal font-semibold'
                    : 'text-white font-semibold'
                  : scrolled || !isDarkHeroPage
                  ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              )}
            >
              Portfolio
            </Link>

            <Link
              href="/about"
              className={cn(
                'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === '/about'
                  ? scrolled
                    ? 'text-royal font-semibold'
                    : 'text-white font-semibold'
                  : scrolled || !isDarkHeroPage
                  ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              )}
            >
              About
            </Link>

            <Link
              href="/contact"
              className={cn(
                'px-3.5 py-2 rounded-lg text-sm font-medium transition-colors',
                pathname === '/contact'
                  ? scrolled
                    ? 'text-royal font-semibold'
                    : 'text-white font-semibold'
                  : scrolled || !isDarkHeroPage
                  ? 'text-slate-600 hover:text-navy hover:bg-slate-50'
                  : 'text-slate-200 hover:text-white hover:bg-white/10'
              )}
            >
              Contact
            </Link>
          </nav>

          {/* Right Action Button */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              href="/contact"
              variant={scrolled || !isDarkHeroPage ? 'primary' : 'navy'}
              size="md"
              className={cn(
                scrolled || !isDarkHeroPage
                  ? 'bg-royal hover:bg-royal-hover text-white'
                  : 'bg-white hover:bg-slate-100 text-navy font-semibold shadow-lg shadow-black/10'
              )}
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                'p-2 rounded-lg transition-colors',
                scrolled || !isDarkHeroPage
                  ? 'text-navy hover:bg-slate-100'
                  : 'text-white hover:bg-white/10'
              )}
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={cn(
                  'block px-3 py-2.5 rounded-lg text-base font-medium',
                  pathname === link.href
                    ? 'text-royal bg-blue-50/70 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                )}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-2 pb-1 border-t border-slate-100 my-2">
              <span className="px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
                Platforms We Deliver
              </span>
              <div className="mt-1 space-y-1">
                <Link
                  href="/services#custom"
                  className="block px-3 py-2 text-sm text-slate-600 hover:text-navy hover:bg-slate-50 rounded-lg"
                >
                  Custom Web & SaaS
                </Link>
                <Link
                  href="/services#wix"
                  className="block px-3 py-2 text-sm text-slate-600 hover:text-navy hover:bg-slate-50 rounded-lg"
                >
                  Wix Studio Websites
                </Link>
                <Link
                  href="/services#squarespace"
                  className="block px-3 py-2 text-sm text-slate-600 hover:text-navy hover:bg-slate-50 rounded-lg"
                >
                  Squarespace Portfolios
                </Link>
              </div>
            </div>

            <div className="pt-3">
              <Button href="/contact" variant="primary" size="md" className="w-full">
                <span>Start Your Project</span>
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
