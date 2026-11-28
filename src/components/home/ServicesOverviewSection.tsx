'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Code2, 
  Layout, 
  Compass, 
  ShoppingBag, 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Zap, 
  ArrowUpRight,
  Cpu
} from 'lucide-react';

const BENTO_SERVICES = [
  {
    id: 'custom',
    category: 'Full-Stack Engineering',
    title: 'Custom Next.js & Web Applications',
    tagline: 'Proprietary Cloud Applications, Dashboards & Bespoke Business Logic',
    description: 'Engineered with Next.js 14 App Router, TypeScript, and native MongoDB. Ideal for scalable SaaS products, venture-backed startups, and enterprise workflows demanding uncapped performance and complete source code ownership.',
    deliverables: [
      'Next.js 14 App Router & TypeScript Codebase',
      'Native MongoDB database & secure API routes',
      'Sub-second edge rendering & 100/100 Core Web Vitals',
      'Full GitHub repository & IP copyright handover',
    ],
    startingPrice: '$2,200',
    turnaround: '14-21 Days',
    badge: 'Enterprise Performance',
    icon: Code2,
    serviceSlug: 'custom-web-application',
    colSpan: 'lg:col-span-8',
  },
  {
    id: 'wix',
    category: 'Visual Web Commerce',
    title: 'Wix Studio Interactive Portals',
    tagline: 'High Design Freedom with 100% Marketing Team Independence',
    description: 'Pixel-perfect, fluid-breakpoint digital experiences built on Wix Studio’s newest engine. Delivers bespoke animations and dynamic CMS collections without requiring ongoing developer intervention.',
    deliverables: [
      'Bespoke visual grids & fluid mobile breakpoints',
      'Dynamic CMS collections for services, blogs & team',
      'Wix Stores checkout & automated client booking',
      'Zero-code daily content management for marketing',
    ],
    startingPrice: '$1,100',
    turnaround: '7-10 Days',
    badge: 'Rapid Launch',
    icon: Layout,
    serviceSlug: 'wix-business-website',
    colSpan: 'lg:col-span-4',
  },
  {
    id: 'squarespace',
    category: 'Editorial & Luxury CMS',
    title: 'Squarespace 7.1 Editorial Websites',
    tagline: 'Spatial Elegance, Pristine Typography & Zero Server Ops',
    description: 'Curated for architects, interior designers, creative directors, photographers, and luxury boutiques. Exceptional typography, full-bleed imagery, and zero maintenance headaches.',
    deliverables: [
      'Award-level editorial layouts & custom CSS styling',
      'Full-bleed project galleries with responsive lightboxes',
      'Lead capture consultation & client booking forms',
      'Zero maintenance, zero updates, automatic cloud hosting',
    ],
    startingPrice: '$950',
    turnaround: '5-7 Days',
    badge: 'Editorial Standard',
    icon: Compass,
    serviceSlug: 'squarespace-portfolio-website',
    colSpan: 'lg:col-span-4',
  },
  {
    id: 'ecommerce',
    category: 'High-Conversion Commerce',
    title: 'Modern E-Commerce Storefronts',
    tagline: 'Direct Checkout, Multi-Currency & Seamless Inventory Sync',
    description: 'Engineered for conversion. Streamlined cart flows, instant payment processing via Stripe or native platform checkouts, and frictionless mobile purchasing.',
    deliverables: [
      'Frictionless 1-step checkout & Apple/Google Pay',
      'Product variant management & inventory alerts',
      'Automated transactional emails & customer accounts',
      'Abandoned cart recovery & conversion rate tuning',
    ],
    startingPrice: '$1,650',
    turnaround: '10-14 Days',
    badge: 'Revenue Engine',
    icon: ShoppingBag,
    serviceSlug: 'wix-business-website',
    colSpan: 'lg:col-span-8',
  },
];

export const ServicesOverviewSection = () => {
  return (
    <section className="relative py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] overflow-hidden">
      {/* Subtle Sand Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-8 border-b border-[#E8E4DA]">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Core Service Disciplines</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-[#0D0D0D]">
              Three Distinct Platforms.{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                one elite standard.
              </span>
            </h2>
            <p className="text-[#525252] text-base sm:text-lg leading-relaxed">
              We never force a single stack onto our clients. We diagnose your specific business requirements, budget, and operational roadmap to deliver the highest-performing platform.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white font-bold text-sm shadow-sm transition-all duration-200"
            >
              <span>Explore Marketplace</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {BENTO_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className={`${service.colSpan} group relative rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] p-8 transition-all duration-300 hover:-translate-y-1 hover:border-[#0D0D0D]/30 hover:shadow-clean-hover flex flex-col justify-between shadow-clean-card`}
              >
                {/* Top Row: Icon + Badge + Starting Price */}
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DA] flex items-center justify-center text-[#0D0D0D] group-hover:bg-[#0D0D0D] group-hover:text-white transition-colors">
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-medium text-[#8C8C8C] uppercase tracking-wider block">
                          {service.category}
                        </span>
                        <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D] mt-1">
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-[#8C8C8C] block font-medium">Starting from</span>
                      <span className="text-2xl sm:text-3xl font-black text-[#0D0D0D]">
                        {service.startingPrice}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] mb-2 leading-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-[#666666] mb-4">
                    {service.tagline}
                  </p>
                  <p className="text-sm text-[#525252] leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverable Checkmarks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-5 border-y border-[#E8E4DA] text-xs text-[#525252] mb-6">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: Turnaround + Action Button */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-[#8C8C8C] flex items-center gap-1.5 font-mono">
                    <Zap className="w-3.5 h-3.5 text-[#0D0D0D]" /> Turnaround: {service.turnaround}
                  </span>

                  <Link
                    href={`/services/${service.serviceSlug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white font-semibold text-xs transition-all duration-200"
                  >
                    <span>View Package &amp; Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner: Custom Enterprise Solutions */}
        <div className="mt-8 p-8 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] flex flex-col md:flex-row items-center justify-between gap-6 shadow-clean-card">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D] flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-[#0D0D0D]">Need a tailored enterprise architecture?</h4>
              <p className="text-sm text-[#666666] mt-0.5">
                We prepare comprehensive technical briefs, platform comparisons, and fixed-price proposals.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-full bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#0D0D0D] font-semibold text-xs border border-[#E8E4DA] transition-colors shrink-0"
          >
            Request Enterprise Proposal
          </Link>
        </div>

      </div>
    </section>
  );
};
