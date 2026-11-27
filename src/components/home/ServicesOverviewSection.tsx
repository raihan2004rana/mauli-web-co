'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Plus, Minus, Code2, Palette, Layout, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const ServicesOverviewSection = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const platforms = [
    {
      num: '01',
      name: 'Custom Next.js & Full-Stack Development',
      platform: 'Custom Development',
      badge: 'Full Source Code & APIs',
      headline: 'Proprietary Cloud Applications, Dashboards & Bespoke Digital Logic',
      description:
        'When off-the-shelf templates cannot support your computational logic, authenticated user portals, custom databases, or scalable APIs. We build enterprise Next.js 14 App Router architectures with TypeScript, MongoDB, and sub-100ms server-side rendering.',
      deliverables: [
        'Next.js 14 App Router & TypeScript codebase',
        'Native MongoDB driver & scalable schema architecture',
        'Secure session authentication & role permissions',
        'Complete GitHub repository transfer & CI/CD deployment',
        'Sub-second load times & 100/100 Core Web Vitals',
      ],
      idealFor: 'Tech startups, SaaS platforms, high-throughput consumer apps, and venture-funded platforms.',
      startingPrice: 'From $4,200 USD',
      link: '/services#custom',
    },
    {
      num: '02',
      name: 'Wix Studio Flagship Website Design',
      platform: 'Wix Website Design',
      badge: 'Certified Partner Execution',
      headline: 'Turnkey Responsive Portals with 100% Marketing Team Autonomy',
      description:
        'Launch a bespoke, world-class business website with zero developer maintenance bottlenecks. Crafted pixel-by-pixel on Wix Studio’s advanced responsive grid engine, with dynamic CMS collections, appointment booking, and custom Velo interactions.',
      deliverables: [
        'Bespoke visual design tailored for desktop, tablet, and mobile',
        'Dynamic CMS database collections for services and staff',
        'Wix Stores e-commerce or booking consultation funnels',
        'Complete staff video walkthrough training session',
        'Zero code required for daily marketing updates',
      ],
      idealFor: 'Growing businesses, consulting firms, hospitality, and retail brands needing rapid autonomy.',
      startingPrice: 'From $1,950 USD',
      link: '/services#wix',
    },
    {
      num: '03',
      name: 'Squarespace Editorial & Portfolio Monograph',
      platform: 'Squarespace Website Design',
      badge: 'Editorial Standard',
      headline: 'Pristine Editorial Typography, Spatial Elegance & Zero Maintenance',
      description:
        'Designed specifically for architects, interior designers, creative directors, photographers, fine artists, and executive consultancies. Squarespace represents the international gold standard for spatial elegance and maintenance-free hosting.',
      deliverables: [
        'Award-worthy editorial monograph layout design',
        'Squarespace Fluid Engine customization & bespoke CSS typography',
        'Curated full-bleed portfolio collections with lightbox zoom',
        'Client inquiry and consultation lead capture forms',
        'Zero security patches, zero plugin conflicts, zero hosting headaches',
      ],
      idealFor: 'Architects, interior designers, creative directors, photographers, and luxury boutiques.',
      startingPrice: 'From $1,490 USD',
      link: '/services#squarespace',
    },
  ];

  const additionalCapabilities = [
    { title: 'E-Commerce Storefronts', desc: 'High-converting single-page checkouts, multi-currency pricing, and inventory sync.' },
    { title: 'SaaS Web Applications', desc: 'Authenticated customer dashboards, subscription billing, and real-time data grids.' },
    { title: 'Website Redesigns', desc: 'Transform outdated digital presences into international award-level brand assets.' },
    { title: 'High-Impact Landing Pages', desc: 'Conversion-focused sprint builds engineered for venture funding drops and ad traffic.' },
  ];

  return (
    <section className="py-28 lg:py-36 bg-warm text-ink border-b border-softGrey/30 relative">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-softGrey/30">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              04 / CORE SERVICES & PLATFORMS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-ink">
              Three Distinct Platforms.{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                one
              </span>{' '}
              uncompromising standard.
            </h2>
            <p className="text-softGrey-dark text-sm sm:text-base leading-relaxed">
              We never force a proprietary stack onto a client. We analyze your commercial requirements, content workflow, and growth roadmap to deliver the ideal foundation.
            </p>
          </div>

          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-ink hover:bg-royal text-white text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 self-start md:self-auto group"
          >
            <span>Browse All Productized Packages</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Architectural Horizontal Index / Accordion */}
        <div className="divide-y divide-softGrey/40 border-y border-softGrey/40">
          {platforms.map((p, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={p.num} className="py-8 transition-colors duration-300">
                
                {/* Clickable Header Bar */}
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full flex flex-col md:flex-row md:items-center justify-between text-left gap-4 group"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-xs sm:text-sm text-royal font-bold">
                      {p.num}
                    </span>
                    <h3 className="font-heading font-black text-2xl sm:text-4xl uppercase tracking-tight text-ink group-hover:text-royal transition-colors">
                      {p.name}
                    </h3>
                  </div>

                  <div className="flex items-center gap-6 justify-between md:justify-end">
                    <span className="text-xs font-mono uppercase tracking-widest text-softGrey-dark hidden sm:inline">
                      {p.startingPrice}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-softGrey/50 flex items-center justify-center text-ink group-hover:border-royal group-hover:text-royal transition-colors">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </div>
                </button>

                {/* Expanded Architectural Content */}
                {isOpen && (
                  <div className="pt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start animate-in fade-in slide-in-from-top-2 duration-300">
                    
                    <div className="lg:col-span-7 space-y-5">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-royal text-white font-bold">
                          {p.badge}
                        </span>
                        <span className="text-xs font-mono text-softGrey-dark">
                          Platform: <strong>{p.platform}</strong>
                        </span>
                      </div>

                      <h4 className="font-heading font-bold text-xl text-ink">
                        {p.headline}
                      </h4>

                      <p className="text-sm sm:text-base text-ink/80 leading-relaxed font-normal">
                        {p.description}
                      </p>

                      <div className="p-4 rounded-sm bg-white border border-softGrey/40 space-y-1">
                        <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey-dark block">
                          Ideal Organizational Fit:
                        </span>
                        <p className="text-xs text-ink font-medium">
                          {p.idealFor}
                        </p>
                      </div>

                      <div className="pt-2 flex items-center gap-4">
                        <Link
                          href={`/services#${p.num === '01' ? 'custom' : p.num === '02' ? 'wix' : 'squarespace'}`}
                          className="inline-flex items-center gap-2 text-xs font-heading font-black uppercase tracking-wider text-royal hover:underline"
                        >
                          <span>Explore Detailed Specifications</span>
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>

                    <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-sm border border-softGrey/40 shadow-sm space-y-4">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey-dark block border-b border-softGrey/20 pb-2">
                        Standard Deliverables & Guarantees:
                      </span>
                      <ul className="space-y-3">
                        {p.deliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-3 text-xs sm:text-sm text-ink/80">
                            <span className="w-4 h-4 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                              <Check className="w-3 h-3" />
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Additional Capabilities Grid */}
        <div className="space-y-6 pt-4">
          <span className="text-xs font-mono uppercase tracking-widest text-softGrey-dark block">
            Specialized Agency Capabilities:
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalCapabilities.map((cap, i) => (
              <div
                key={i}
                className="p-6 rounded-sm bg-white border border-softGrey/40 space-y-2 hover:border-royal transition-colors group"
              >
                <span className="text-[10px] font-mono text-royal font-bold">
                  0{i + 1}
                </span>
                <h4 className="font-heading font-black text-base text-ink group-hover:text-royal transition-colors">
                  {cap.title}
                </h4>
                <p className="text-xs text-softGrey-dark leading-relaxed">
                  {cap.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
