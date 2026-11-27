import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { ProductizedService, ServiceMarketplaceCategory } from '@/lib/types';
import { ServiceMarketplaceCard } from '@/components/services/ServiceMarketplaceCard';
import { Button } from '@/components/ui/Button';
import { PlatformComparisonSection } from '@/components/home/PlatformComparisonSection';
import {
  ShoppingBag,
  Sparkles,
  Zap,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Layers,
  HelpCircle,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services Marketplace & Direct Purchasing',
  description:
    'Purchase predefined web design, Wix Studio, Squarespace, and custom Next.js development packages directly with clear fixed pricing, guaranteed delivery times, and transparent deliverables.',
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams?: { category?: string; platform?: string };
}) {
  await ensureDbSeeded();
  const servicesCol = await getCollection('services');
  const services: ProductizedService[] = await servicesCol.find(
    { status: 'published' },
    { sort: { displayOrder: 1 } }
  );

  const selectedCategory = searchParams?.category || 'All';
  const selectedPlatform = searchParams?.platform || 'All';

  // Available filter options
  const categoryFilters = [
    'All',
    'Custom Development',
    'Wix',
    'Squarespace',
    'E-commerce',
    'Business Websites',
    'Landing Pages',
    'Website Redesign',
    'Maintenance',
  ];

  const filteredServices = services.filter((s) => {
    if (selectedCategory === 'All') return true;
    if (selectedCategory === 'Custom Development') return s.platform === 'Custom';
    if (selectedCategory === 'Wix') return s.platform === 'Wix';
    if (selectedCategory === 'Squarespace') return s.platform === 'Squarespace';
    return s.category === selectedCategory;
  });

  return (
    <div className="pt-28 pb-24 bg-lightBg min-h-screen">
      
      {/* Marketplace Header Hero */}
      <section className="bg-navy text-white py-20 relative overflow-hidden mb-12">
        <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-4xl space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider border border-white/10">
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Productized Digital Services Marketplace</span>
          </div>

          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]">
            Turnkey Web Solutions With{' '}
            <span className="bg-gradient-to-r from-sky to-white bg-clip-text text-transparent">
              Direct Online Purchasing
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Skip the endless quote back-and-forth. Select a predefined, fixed-price service package across Custom Next.js, Wix Studio, or Squarespace and initiate development immediately.
          </p>

          {/* Conversion Paths Banner */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4 text-xs">
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/15">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span><strong>Path A:</strong> Select a Package & Checkout Directly Below</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 px-4 py-2 rounded-xl border border-white/15">
              <CheckCircle2 className="w-4 h-4 text-sky" />
              <span><strong>Path B:</strong> <Link href="/contact" className="underline font-bold text-sky hover:text-white">Submit a Custom Architecture Inquiry &rarr;</Link></span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Marketplace Filter Pills */}
        <div className="mb-12 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Filter By Service Category or Platform:
            </span>
            <span className="text-xs font-mono text-slate-400">
              Showing {filteredServices.length} of {services.length} Services
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {categoryFilters.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <Link
                  key={cat}
                  href={cat === 'All' ? '/services' : `/services?category=${encodeURIComponent(cat)}`}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                    isSelected
                      ? 'bg-navy text-white shadow-md shadow-navy/20'
                      : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-navy hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </Link>
              );
            })}
          </div>
        </div>

        {/* Productized Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-navy">No Services in this Category</h3>
            <p className="text-xs text-slate-500">
              Try selecting another category or view all published agency services.
            </p>
            <Button href="/services" variant="outline" size="sm">
              View All Services
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceMarketplaceCard key={service.slug || service._id} service={service} />
            ))}
          </div>
        )}

        {/* Path 1: Custom Project Callout */}
        <div className="mt-20 p-8 sm:p-10 rounded-2xl bg-gradient-to-r from-navy to-navy-surface text-white shadow-premium flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/10">
          <div className="space-y-2 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider">
              <span>Path 1: Custom Client Projects</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white">
              Need a Custom Proposal or Proprietary Architecture?
            </h3>
            <p className="text-slate-300 text-sm leading-relaxed">
              If your digital project demands custom backend databases, multi-tenant portals, enterprise SLAs, or unique third-party API webhooks, submit your specifications for a custom quotation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Button
              href="/contact"
              variant="primary"
              size="lg"
              className="bg-royal hover:bg-royal-hover text-white shadow-md font-semibold text-sm px-6 h-12"
            >
              <span>Submit Custom Project Inquiry</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>
          </div>
        </div>

      </div>

      {/* Embedded Comparison Matrix */}
      <div className="mt-20">
        <PlatformComparisonSection />
      </div>

    </div>
  );
}
