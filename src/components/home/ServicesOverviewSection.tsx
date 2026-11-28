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
  ShieldCheck, 
  Flame,
  Layers,
  TrendingUp,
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
      'Next.js 14 App Router & TypeScript Architecture',
      'Native MongoDB database & secure API routes',
      'Sub-second rendering & 100/100 Core Web Vitals',
      'Full GitHub repository & IP copyright handover',
    ],
    startingPrice: '$2,200',
    turnaround: '14-21 Days',
    accentColor: 'from-blue-600 via-indigo-600 to-cyan-500',
    borderHover: 'group-hover:border-blue-500/50 group-hover:shadow-glow-royal',
    badge: 'Enterprise Performance',
    badgeClass: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    icon: Code2,
    serviceSlug: 'custom-web-application',
    colSpan: 'lg:col-span-8',
    bgTint: 'from-blue-950/40 via-slate-900/60 to-slate-900/90',
  },
  {
    id: 'wix',
    category: 'Visual Web Commerce',
    title: 'Wix Studio Interactive Portals',
    tagline: 'High Design Freedom with 100% Marketing Team Independence',
    description: 'Pixel-perfect, fluid-breakpoint digital experiences built on Wix Studio’s newest engine. Delivers bespoke animations and dynamic CMS collections without requiring ongoing developer intervention.',
    deliverables: [
      'Bespoke visual grids & fluid tablet/mobile breakpoints',
      'Dynamic CMS collections for services, blogs & team',
      'Wix Stores checkout & automated client booking',
      'Zero-code daily content management for marketing',
    ],
    startingPrice: '$1,100',
    turnaround: '7-10 Days',
    accentColor: 'from-emerald-500 via-teal-500 to-cyan-400',
    borderHover: 'group-hover:border-emerald-500/50 group-hover:shadow-glow-emerald',
    badge: 'Rapid Launch',
    badgeClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    icon: Layout,
    serviceSlug: 'wix-business-website',
    colSpan: 'lg:col-span-4',
    bgTint: 'from-emerald-950/30 via-slate-900/60 to-slate-900/90',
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
    accentColor: 'from-fuchsia-600 via-purple-600 to-rose-500',
    borderHover: 'group-hover:border-purple-500/50 group-hover:shadow-glow-purple',
    badge: 'Editorial Standard',
    badgeClass: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    icon: Compass,
    serviceSlug: 'squarespace-portfolio-website',
    colSpan: 'lg:col-span-4',
    bgTint: 'from-purple-950/30 via-slate-900/60 to-slate-900/90',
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
    accentColor: 'from-amber-500 via-orange-500 to-rose-500',
    borderHover: 'group-hover:border-amber-500/50 group-hover:shadow-glow-cyan',
    badge: 'Revenue Engine',
    badgeClass: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
    icon: ShoppingBag,
    serviceSlug: 'wix-business-website',
    colSpan: 'lg:col-span-8',
    bgTint: 'from-amber-950/30 via-slate-900/60 to-slate-900/90',
  },
];

export const ServicesOverviewSection = () => {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#090F24] overflow-hidden text-white">
      {/* Background Ambience */}
      <div className="absolute top-1/3 -right-48 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 -left-48 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-mesh-vibrant opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-8 border-b border-slate-800">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Core Service Disciplines</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Three Distinct Platforms.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
                One Elite Standard.
              </span>
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              We never force a single stack onto our clients. We diagnose your specific business requirements, budget, and operational roadmap to deliver the highest-performing platform.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-glow-royal transition-all duration-300 hover:scale-[1.02]"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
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
                className={`${service.colSpan} group relative rounded-3xl bg-gradient-to-b ${service.bgTint} border border-slate-800/80 p-8 transition-all duration-500 hover:-translate-y-1 ${service.borderHover} flex flex-col justify-between backdrop-blur-xl`}
              >
                {/* Top Row: Icon + Badge + Starting Price */}
                <div>
                  <div className="flex items-start justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                        <Icon className="w-6 h-6 text-blue-400 group-hover:text-cyan-300 transition-colors" />
                      </div>
                      <div>
                        <span className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider block">
                          {service.category}
                        </span>
                        <span className={`inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full border mt-1 ${service.badgeClass}`}>
                          {service.badge}
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-xs text-slate-400 block font-medium">Starting from</span>
                      <span className="text-2xl sm:text-3xl font-black text-white">
                        {service.startingPrice}
                      </span>
                    </div>
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-200 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-sm font-medium text-blue-300/80 mb-4">
                    {service.tagline}
                  </p>
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Deliverable Checkmarks */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 py-4 border-y border-slate-800/80 text-xs text-slate-300 mb-6">
                    {service.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: Turnaround + Action Button */}
                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-400 flex items-center gap-1.5 font-mono">
                    <Zap className="w-3.5 h-3.5 text-amber-400" /> Turnaround: {service.turnaround}
                  </span>

                  <Link
                    href={`/services/${service.serviceSlug}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800/80 hover:bg-blue-600 text-white font-semibold text-xs border border-slate-700/80 hover:border-blue-500 transition-all duration-300 group/btn shadow-sm"
                  >
                    <span>View Package & Pricing</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Banner: Custom Enterprise Solutions */}
        <div className="mt-8 p-8 rounded-3xl bg-slate-900/60 border border-slate-800/80 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-xl">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
              <Cpu className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Need a multi-phase or customized agency solution?</h4>
              <p className="text-sm text-slate-400 mt-0.5">
                We prepare comprehensive architectural scopes and fixed-price contracts for enterprise inquiries.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors shrink-0"
          >
            Request Enterprise Proposal
          </Link>
        </div>

      </div>
    </section>
  );
};
