import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { ProductizedService } from '@/lib/types';
import { ServiceMarketplaceCard } from '@/components/services/ServiceMarketplaceCard';
import { PlatformComparisonSection } from '@/components/home/PlatformComparisonSection';
import {
  ShoppingBag,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  ArrowUpRight,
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
    <div className="pt-28 pb-24 bg-[#FAF8F5] min-h-screen text-[#0D0D0D]">
      
      {/* Marketplace Header Hero */}
      <section className="py-16 sm:py-20 relative overflow-hidden mb-12 border-b border-[#E8E4DA]">
        {/* Architectural Dot Matrix & Luminous Halo */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(rgba(21, 21, 21, 0.09) 1.2px, transparent 1.2px)',
            backgroundSize: '26px 26px',
            maskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%, black 25%, transparent 95%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 75% at 50% 45%, black 25%, transparent 95%)',
          }}
        />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[620px] h-[340px] rounded-full blur-[130px] pointer-events-none"
          style={{ background: 'rgba(204, 255, 0, 0.25)' }}
        />

        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 text-center max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
            <ShoppingBag className="w-3.5 h-3.5 text-[#0D0D0D]" />
            <span>Productized Digital Services Marketplace</span>
          </div>

          <h1 className="font-heading font-black text-4xl sm:text-6xl text-[#0D0D0D] tracking-tight leading-[1.08]">
            Turnkey Web Solutions With{' '}
            <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-7xl">
              direct online purchasing
            </span>
          </h1>

          <p className="text-[#525252] text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Skip the endless quote back-and-forth. Select a predefined, fixed-price service package across Custom Next.js, Wix Studio, or Squarespace and initiate development immediately.
          </p>

          {/* Conversion Paths Banner */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 text-xs">
            <div className="flex items-center gap-2 bg-[#FFFFFF] px-4 py-2 rounded-full border border-[#E8E4DA] shadow-sm text-[#0D0D0D]">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span><strong>Path A:</strong> Select a Package &amp; Checkout Directly Below</span>
            </div>
            <div className="flex items-center gap-2 bg-[#FFFFFF] px-4 py-2 rounded-full border border-[#E8E4DA] shadow-sm text-[#0D0D0D]">
              <CheckCircle2 className="w-4 h-4 text-[#0D0D0D]" />
              <span><strong>Path B:</strong> <Link href="/contact" className="underline font-bold text-[#0D0D0D]">Submit Custom Scope &rarr;</Link></span>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Marketplace Filter Pills */}
        <div className="mb-12 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#8C8C8C]">
              Filter By Service Category or Platform:
            </span>
            <span className="text-xs font-mono text-[#8C8C8C]">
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
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#0D0D0D] text-white shadow-sm'
                      : 'bg-[#FFFFFF] text-[#666666] border border-[#E8E4DA] hover:text-[#0D0D0D] hover:bg-[#FAF8F5]'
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
          <div className="bg-[#FFFFFF] rounded-3xl p-12 text-center border border-[#E8E4DA] max-w-lg mx-auto space-y-4 shadow-clean-card">
            <div className="w-12 h-12 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DA] flex items-center justify-center mx-auto text-[#0D0D0D]">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-[#0D0D0D]">No Services in this Category</h3>
            <p className="text-xs text-[#666666]">
              Try selecting another category or view all published agency services.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#0D0D0D] text-white text-xs font-semibold"
            >
              View All Services
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => (
              <ServiceMarketplaceCard key={service.slug || service._id} service={service} />
            ))}
          </div>
        )}

        {/* Path 1: Custom Project Callout */}
        <div className="mt-20 p-8 sm:p-12 rounded-3xl bg-[#0D0D0D] text-white shadow-xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-white/10">
          <div className="space-y-3 text-center lg:text-left max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-neutral-300 text-xs font-mono uppercase tracking-wider">
              <span>Path 1: Custom Enterprise Inquiries</span>
            </div>
            <h3 className="font-heading font-black text-2xl sm:text-4xl text-white">
              Need a Custom Proposal or Proprietary Architecture?
            </h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              If your digital project demands custom backend databases, multi-tenant portals, enterprise SLAs, or unique third-party API webhooks, submit your specifications for a custom quotation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-8 py-4 rounded-full bg-[#FFFFFF] hover:bg-neutral-100 text-[#0D0D0D] font-bold text-sm shadow-md transition-all duration-200 flex items-center gap-2"
            >
              <span>Submit Custom Inquiry</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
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
