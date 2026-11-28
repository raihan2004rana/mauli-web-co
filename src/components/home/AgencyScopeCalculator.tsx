'use client';

import React, { useState, useId } from 'react';
import Link from 'next/link';
import {
  Calculator,
  Clock,
  CheckCircle2,
  ArrowRight,
  Code2,
  Layout,
  Compass,
  ShieldCheck,
  ChevronRight,
  TrendingUp,
  Cpu
} from 'lucide-react';

type PlatformOption = 'custom' | 'wix' | 'squarespace';

interface FeatureOption {
  id: string;
  name: string;
  description: string;
  price: number;
  days: number;
  tag: string;
}

const PLATFORM_DATA: Record<PlatformOption, {
  name: string;
  badge: string;
  basePrice: number;
  baseDays: number;
  pricePerPage: number;
  daysPerPage: number;
  serviceSlug: string;
}> = {
  custom: {
    name: 'Custom Next.js & React',
    badge: 'Enterprise Performance',
    basePrice: 2200,
    baseDays: 14,
    pricePerPage: 150,
    daysPerPage: 1,
    serviceSlug: 'custom-web-application',
  },
  wix: {
    name: 'Wix Studio Interactive',
    badge: 'Rapid Launch & Autonomy',
    basePrice: 1100,
    baseDays: 8,
    pricePerPage: 90,
    daysPerPage: 0.8,
    serviceSlug: 'wix-business-website',
  },
  squarespace: {
    name: 'Squarespace 7.1 Editorial',
    badge: 'Minimal Elegance & Zero Ops',
    basePrice: 950,
    baseDays: 7,
    pricePerPage: 80,
    daysPerPage: 0.7,
    serviceSlug: 'squarespace-portfolio-website',
  },
};

const ADD_ON_FEATURES: FeatureOption[] = [
  {
    id: 'ecommerce',
    name: 'E-Commerce / Stripe Storefront',
    description: 'Cart, product catalog, inventory sync, and direct card checkout',
    price: 650,
    days: 4,
    tag: 'High Revenue',
  },
  {
    id: 'cms',
    name: 'Dynamic Headless CMS & Blog',
    description: 'Custom schemas, rich editorial authoring, and SEO tagging',
    price: 350,
    days: 2,
    tag: 'Content Ops',
  },
  {
    id: 'interactive_motion',
    name: 'Awwwards-Level 3D & Micro-Interactions',
    description: 'Fluid Framer Motion, magnetic cursor hooks, and scroll-bound reveals',
    price: 450,
    days: 3,
    tag: 'Signature Aesthetic',
  },
  {
    id: 'seo_speed',
    name: 'Ultra Core Web Vitals & Technical SEO',
    description: '100/100 Lighthouse benchmark, JSON-LD schemas, and OpenGraph kit',
    price: 300,
    days: 2,
    tag: 'Google Ranked',
  },
  {
    id: 'multi_lang',
    name: 'Multi-Language Localization',
    description: 'Geo-targeted routing, i18n language toggle, and localized copy',
    price: 400,
    days: 3,
    tag: 'Global Expansion',
  },
  {
    id: 'brand_assets',
    name: 'Custom Iconography & Assets Pack',
    description: 'Handcrafted vector icons and tailored digital brand illustrations',
    price: 350,
    days: 2,
    tag: 'Visual Identity',
  },
];

export default function AgencyScopeCalculator() {
  const [platform, setPlatform] = useState<PlatformOption>('custom');
  const [pageCount, setPageCount] = useState<number>(5);
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(['seo_speed']);
  const sliderId = useId();

  const toggleFeature = (id: string) => {
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const currentPlatform = PLATFORM_DATA[platform];

  // Price calculation
  const featurePrice = selectedFeatures.reduce((acc, featId) => {
    const feat = ADD_ON_FEATURES.find((f) => f.id === featId);
    return acc + (feat ? feat.price : 0);
  }, 0);

  const pagesCost = (pageCount - 1) * currentPlatform.pricePerPage;
  const totalPrice = currentPlatform.basePrice + pagesCost + featurePrice;

  // Timeline calculation
  const featureDays = selectedFeatures.reduce((acc, featId) => {
    const feat = ADD_ON_FEATURES.find((f) => f.id === featId);
    return acc + (feat ? feat.days : 0);
  }, 0);

  const pagesDays = Math.round((pageCount - 1) * currentPlatform.daysPerPage);
  const totalDays = currentPlatform.baseDays + pagesDays + featureDays;

  return (
    <section className="relative py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] overflow-hidden">
      {/* Subtle Sand Ambient Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest mb-4 shadow-sm">
            <Calculator className="w-3.5 h-3.5 text-[#0D0D0D]" />
            <span>Scope &amp; Investment Engine</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0D0D0D] tracking-tight leading-tight">
            Transparent Investment.{' '}
            <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
              zero guesswork.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#525252] font-normal leading-relaxed">
            Configure your digital experience. Toggle platforms, dial your page count, and add specialized modules to see real-time price brackets and delivery schedules.
          </p>
        </div>

        {/* Main Grid: Controls on Left, Dynamic Output Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Controls Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">

            {/* Step 1: Select Platform */}
            <div className="bg-[#FFFFFF] border border-[#E8E4DA] rounded-3xl p-6 sm:p-8 shadow-clean-card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0D0D0D] text-white font-bold flex items-center justify-center text-xs">
                    1
                  </span>
                  <h3 className="text-lg font-bold text-[#0D0D0D]">Choose Architecture</h3>
                </div>
                <span className="text-xs text-[#8C8C8C]">All 3 agency platforms</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Custom */}
                <button
                  type="button"
                  onClick={() => setPlatform('custom')}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 relative ${platform === 'custom'
                      ? 'bg-[#FAF8F5] border-[#0D0D0D] ring-1 ring-[#0D0D0D]'
                      : 'bg-[#FFFFFF] border-[#E8E4DA] hover:border-[#0D0D0D]/30'
                    }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D] flex items-center justify-center mb-3">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-[#0D0D0D] text-sm">Custom Next.js</div>
                  <div className="text-xs text-[#666666] mt-0.5">From $2,200 &bull; Uncapped Speed</div>
                </button>

                {/* Wix Studio */}
                <button
                  type="button"
                  onClick={() => setPlatform('wix')}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 relative ${platform === 'wix'
                      ? 'bg-[#FAF8F5] border-[#0D0D0D] ring-1 ring-[#0D0D0D]'
                      : 'bg-[#FFFFFF] border-[#E8E4DA] hover:border-[#0D0D0D]/30'
                    }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D] flex items-center justify-center mb-3">
                    <Layout className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-[#0D0D0D] text-sm">Wix Studio</div>
                  <div className="text-xs text-[#666666] mt-0.5">From $1,100 &bull; Rapid Launch</div>
                </button>

                {/* Squarespace */}
                <button
                  type="button"
                  onClick={() => setPlatform('squarespace')}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 relative ${platform === 'squarespace'
                      ? 'bg-[#FAF8F5] border-[#0D0D0D] ring-1 ring-[#0D0D0D]'
                      : 'bg-[#FFFFFF] border-[#E8E4DA] hover:border-[#0D0D0D]/30'
                    }`}
                >
                  <div className="w-9 h-9 rounded-xl bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D] flex items-center justify-center mb-3">
                    <Compass className="w-4 h-4" />
                  </div>
                  <div className="font-bold text-[#0D0D0D] text-sm">Squarespace 7.1</div>
                  <div className="text-xs text-[#666666] mt-0.5">From $950 &bull; Editorial CMS</div>
                </button>
              </div>
            </div>

            {/* Step 2: Slider for Page Count */}
            <div className="bg-[#FFFFFF] border border-[#E8E4DA] rounded-3xl p-6 sm:p-8 shadow-clean-card">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0D0D0D] text-white font-bold flex items-center justify-center text-xs">
                    2
                  </span>
                  <h3 className="text-lg font-bold text-[#0D0D0D]">Estimated Page Volume</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-[#0D0D0D]">
                    {pageCount} {pageCount === 1 ? 'Page' : 'Pages'}
                  </span>
                </div>
              </div>

              <div className="py-4">
                <label htmlFor={sliderId} className="sr-only">Page Count Slider</label>
                <input
                  id={sliderId}
                  type="range"
                  min="1"
                  max="20"
                  step="1"
                  value={pageCount}
                  onChange={(e) => setPageCount(parseInt(e.target.value, 10))}
                  className="w-full h-2.5 bg-[#F4EFE6] rounded-lg appearance-none cursor-pointer accent-[#0D0D0D]"
                />
                <div className="flex justify-between text-xs text-[#8C8C8C] mt-2 font-mono">
                  <span>1 Page (Landing)</span>
                  <span>5 Pages (Corporate)</span>
                  <span>10 Pages (Full Brand)</span>
                  <span>20+ (Enterprise)</span>
                </div>
              </div>
            </div>

            {/* Step 3: Optional Add-on Modules */}
            <div className="bg-[#FFFFFF] border border-[#E8E4DA] rounded-3xl p-6 sm:p-8 shadow-clean-card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-[#0D0D0D] text-white font-bold flex items-center justify-center text-xs">
                    3
                  </span>
                  <h3 className="text-lg font-bold text-[#0D0D0D]">Specialized Add-on Modules</h3>
                </div>
                <span className="text-xs text-[#8C8C8C]">Select any required</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ADD_ON_FEATURES.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 select-none ${isChecked
                          ? 'bg-[#FAF8F5] border-[#0D0D0D] ring-1 ring-[#0D0D0D]'
                          : 'bg-[#FFFFFF] border-[#E8E4DA] hover:border-[#0D0D0D]/30'
                        }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center transition-colors ${isChecked
                                ? 'bg-[#0D0D0D] text-white'
                                : 'border border-[#D8D4CA] bg-white'
                              }`}
                          >
                            {isChecked && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
                          </div>
                          <span className="text-sm font-semibold text-[#0D0D0D]">
                            {feat.name}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-medium text-[#0D0D0D]">
                          +${feat.price}
                        </span>
                      </div>
                      <p className="text-xs text-[#666666] mt-2 pl-6 leading-relaxed">
                        {feat.description}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Dynamic Summary Card Column (5 Cols) */}
          <div className="lg:col-span-5 sticky top-28">
            <div className="rounded-3xl p-8 bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card relative overflow-hidden">
              {/* Header Badge */}
              <div className="flex items-center justify-between pb-6 border-b border-[#E8E4DA]">
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D]">
                  {currentPlatform.badge}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                  <ShieldCheck className="w-4 h-4" /> Fixed Rate Guarantee
                </span>
              </div>

              {/* Price Calculation Output */}
              <div className="my-8">
                <div className="text-xs font-semibold text-[#8C8C8C] uppercase tracking-wider mb-1">
                  Estimated Total Investment
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-black text-[#0D0D0D] tracking-tight">
                    ${totalPrice.toLocaleString()}
                  </span>
                  <span className="text-[#666666] text-sm font-medium">USD</span>
                </div>
                <p className="text-xs text-[#666666] mt-2 leading-relaxed">
                  Includes complete UI/UX design, engineering, content population, mobile responsiveness &amp; 30-day warranty.
                </p>
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-3.5 py-6 border-y border-[#E8E4DA] text-sm">
                <div className="flex justify-between items-center text-[#525252]">
                  <span className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#0D0D0D]" /> Platform Architecture
                  </span>
                  <span className="font-semibold text-[#0D0D0D]">{currentPlatform.name}</span>
                </div>

                <div className="flex justify-between items-center text-[#525252]">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#0D0D0D]" /> Production Schedule
                  </span>
                  <span className="font-semibold text-[#0D0D0D]">~{totalDays} Business Days</span>
                </div>

                <div className="flex justify-between items-center text-[#525252]">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-600" /> Client Revisions
                  </span>
                  <span className="font-semibold text-emerald-700">Unlimited in Review Phase</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <Link
                  href={`/services/${currentPlatform.serviceSlug}`}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-full text-white font-bold text-sm bg-[#0D0D0D] hover:bg-[#262626] shadow-sm transition-all duration-200"
                >
                  <span>Book Package Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full text-[#0D0D0D] hover:bg-[#FAF8F5] font-semibold text-xs border border-[#E8E4DA] transition-colors"
                >
                  <span>Request Custom Enterprise Scope</span>
                  <ChevronRight className="w-4 h-4 text-[#8C8C8C]" />
                </Link>
              </div>

              {/* Micro Trust Proof */}
              <div className="mt-6 pt-5 border-t border-[#E8E4DA] flex items-center justify-between text-xs text-[#8C8C8C]">
                <span>100% IP Transfer</span>
                <span>&bull;</span>
                <span>Stripe Encrypted</span>
                <span>&bull;</span>
                <span>Dedicated Lead</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
