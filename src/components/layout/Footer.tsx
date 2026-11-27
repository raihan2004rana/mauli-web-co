'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Mail, Phone, MapPin, Globe, Shield } from 'lucide-react';

export const Footer = () => {
  const pathname = usePathname();

  // Hide public footer in admin dashboard
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-navy-dark text-slate-300 pt-16 pb-12 border-t border-navy-light/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-royal flex items-center justify-center text-white font-heading font-black text-xl shadow-md">
                <span className="text-white font-extrabold tracking-tight">M</span>
              </div>
              <span className="font-heading font-black text-2xl text-white tracking-tight">
                MAULI <span className="text-sky">WEB CO.</span>
              </span>
            </div>
            
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              International web design and development agency. We engineer custom-coded applications and craft high-converting Wix and Squarespace websites for visionary businesses worldwide.
            </p>

            <div className="flex items-center gap-2 text-xs text-sky font-medium bg-navy/80 px-3 py-2 rounded-lg border border-white/5 w-fit">
              <Globe className="w-4 h-4 text-sky" />
              <span>International Delivery &bull; Vendor-Neutral Guidance</span>
            </div>
          </div>

          {/* Development Approaches */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              Our Platforms
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services#custom" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Custom Development</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/services#wix" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Wix Studio Websites</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/services#squarespace" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Squarespace Design</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
              <li>
                <Link href="/services#comparison" className="hover:text-white transition-colors flex items-center gap-1 group">
                  <span>Platform Matrix Comparison</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Agency Navigation */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              Agency
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/portfolio" className="hover:text-white transition-colors">
                  Portfolio Showcase
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Agency Services
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Our Team
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Client Inquiry
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Inquiries & Admin */}
          <div className="space-y-4">
            <h4 className="font-heading font-bold text-white text-sm tracking-wider uppercase">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sky shrink-0" />
                <a href="mailto:contact@mauliweb.co" className="hover:text-white transition-colors truncate">
                  contact@mauliweb.co
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky shrink-0" />
                <span>+1 (555) 382-9471</span>
              </li>
              <li className="flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-sky shrink-0 mt-0.5" />
                <span>Serving North America, Europe & Global Clients</span>
              </li>
              <li className="pt-2">
                <Link
                  href="/admin/login"
                  className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky transition-colors py-1 px-2.5 rounded bg-white/5 border border-white/10"
                >
                  <Shield className="w-3.5 h-3.5" />
                  <span>Admin Portal</span>
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>&copy; {new Date().getFullYear()} MAULI WEB CO. All rights reserved. Web Design. Development. Digital Growth.</p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300 transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-slate-300 transition-colors">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-slate-300 transition-colors">
              Inquire
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
