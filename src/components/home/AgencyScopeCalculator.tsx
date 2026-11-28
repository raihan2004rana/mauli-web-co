'use client';

import React, { useState, useId } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calculator, 
  Sparkles, 
  Clock, 
  CheckCircle2, 
  ArrowRight, 
  Code2, 
  Layout, 
  Compass, 
  ShieldCheck, 
  Zap, 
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
  color: string;
  borderGlow: string;
  bgGlow: string;
  serviceSlug: string;
  accentClass: string;
}> = {
  custom: {
    name: 'Custom Next.js & React',
    badge: 'Enterprise Performance & Freedom',
    basePrice: 2200,
    baseDays: 14,
    pricePerPage: 150,
    daysPerPage: 1,
    color: 'from-blue-600 via-indigo-600 to-cyan-500',
    borderGlow: 'border-blue-500/40 shadow-glow-royal',
    bgGlow: 'bg-blue-600/10',
    serviceSlug: 'custom-web-application',
    accentClass: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  wix: {
    name: 'Wix Studio Interactive',
    badge: 'Rapid Launch & High Design Freedom',
    basePrice: 1100,
    baseDays: 8,
    pricePerPage: 90,
    daysPerPage: 0.8,
    color: 'from-emerald-500 via-teal-500 to-cyan-400',
    borderGlow: 'border-emerald-500/40 shadow-glow-emerald',
    bgGlow: 'bg-emerald-600/10',
    serviceSlug: 'wix-business-website',
    accentClass: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
  },
  squarespace: {
    name: 'Squarespace 7.1 Editorial',
    badge: 'Minimal Elegance & Effortless CMS',
    basePrice: 950,
    baseDays: 7,
    pricePerPage: 80,
    daysPerPage: 0.7,
    color: 'from-fuchsia-600 via-purple-600 to-rose-500',
    borderGlow: 'border-purple-500/40 shadow-glow-purple',
    bgGlow: 'bg-purple-600/10',
    serviceSlug: 'squarespace-portfolio-website',
    accentClass: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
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
    name: 'Custom Iconography & 3D Assets Pack',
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
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#070D1E] overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-blue-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-mesh-vibrant opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-semibold uppercase tracking-widest mb-4 backdrop-blur-md">
            <Calculator className="w-3.5 h-3.5" />
            <span>Interactive Project Scope & Budget Engine</span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight">
            Transparent Investment.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Zero Guesswork.
            </span>
          </h2>
          <p className="mt-5 text-lg text-slate-300 font-normal leading-relaxed">
            Configure your dream digital experience. Toggle platforms, dial your page count, and add specialized modules to see real-time price brackets and delivery schedules.
          </p>
        </div>

        {/* Main Grid: Controls on Left, Dynamic Output Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column (7 Cols) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Step 1: Select Platform */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-blue-500/20 text-blue-400 font-bold flex items-center justify-center text-sm border border-blue-500/30">
                    1
                  </span>
                  <h3 className="text-lg font-bold text-white">Choose Your Architecture</h3>
                </div>
                <span className="text-xs text-slate-400">All 3 agency-supported platforms</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Custom */}
                <button
                  type="button"
                  onClick={() => setPlatform('custom')}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 relative ${
                    platform === 'custom'
                      ? 'bg-blue-600/15 border-blue-500 shadow-glow-royal'
                      : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center mb-3">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-white text-sm">Custom Next.js</div>
                  <div className="text-xs text-slate-400 mt-1">From $2,200 • Maximum Speed</div>
                  {platform === 'custom' && (
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-blue-400 shadow-glow-royal" />
                  )}
                </button>

                {/* Wix Studio */}
                <button
                  type="button"
                  onClick={() => setPlatform('wix')}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 relative ${
                    platform === 'wix'
                      ? 'bg-emerald-600/15 border-emerald-500 shadow-glow-emerald'
                      : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-3">
                    <Layout className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-white text-sm">Wix Studio</div>
                  <div className="text-xs text-slate-400 mt-1">From $1,100 • Rapid Launch</div>
                  {platform === 'wix' && (
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-glow-emerald" />
                  )}
                </button>

                {/* Squarespace */}
                <button
                  type="button"
                  onClick={() => setPlatform('squarespace')}
                  className={`text-left p-4 rounded-2xl border transition-all duration-300 relative ${
                    platform === 'squarespace'
                      ? 'bg-purple-600/15 border-purple-500 shadow-glow-purple'
                      : 'bg-slate-800/40 border-slate-700/60 hover:border-slate-600 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mb-3">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div className="font-bold text-white text-sm">Squarespace 7.1</div>
                  <div className="text-xs text-slate-400 mt-1">From $950 • Editorial CMS</div>
                  {platform === 'squarespace' && (
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 rounded-full bg-purple-400 shadow-glow-purple" />
                  )}
                </button>
              </div>
            </div>

            {/* Step 2: Slider for Page Count */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-purple-500/20 text-purple-400 font-bold flex items-center justify-center text-sm border border-purple-500/30">
                    2
                  </span>
                  <h3 className="text-lg font-bold text-white">Estimated Page Volume</h3>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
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
                  className="w-full h-3 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
                <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                  <span>1 Page (Landing)</span>
                  <span>5 Pages (Corporate)</span>
                  <span>10 Pages (Full Brand)</span>
                  <span>20+ (Enterprise)</span>
                </div>
              </div>
            </div>

            {/* Step 3: Optional Add-on Modules */}
            <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-3xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-cyan-500/20 text-cyan-400 font-bold flex items-center justify-center text-sm border border-cyan-500/30">
                    3
                  </span>
                  <h3 className="text-lg font-bold text-white">Advanced Add-on Modules</h3>
                </div>
                <span className="text-xs text-slate-400">Select any that apply</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {ADD_ON_FEATURES.map((feat) => {
                  const isChecked = selectedFeatures.includes(feat.id);
                  return (
                    <div
                      key={feat.id}
                      onClick={() => toggleFeature(feat.id)}
                      className={`p-4 rounded-2xl border cursor-pointer transition-all duration-200 select-none ${
                        isChecked
                          ? 'bg-blue-600/10 border-blue-500/60 shadow-sm'
                          : 'bg-slate-800/30 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                              isChecked
                                ? 'bg-blue-500 text-white'
                                : 'border border-slate-600 bg-slate-800'
                            }`}
                          >
                            {isChecked && <CheckCircle2 className="w-3.5 h-3.5" />}
                          </div>
                          <span className="text-sm font-semibold text-white">
                            {feat.name}
                          </span>
                        </div>
                        <span className="text-xs font-mono font-medium text-blue-400">
                          +${feat.price}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 mt-2 pl-7 leading-relaxed">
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
            <div className={`rounded-3xl p-8 backdrop-blur-2xl border transition-all duration-500 relative overflow-hidden bg-slate-900/95 ${currentPlatform.borderGlow}`}>
              {/* Header Badge */}
              <div className="flex items-center justify-between pb-6 border-b border-slate-800">
                <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${currentPlatform.accentClass}`}>
                  {currentPlatform.badge}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <ShieldCheck className="w-4 h-4" /> Fixed Rate Guarantee
                </span>
              </div>

              {/* Price Calculation Output */}
              <div className="my-8">
                <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                  Estimated Total Investment
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl sm:text-6xl font-black text-white tracking-tight">
                    ${totalPrice.toLocaleString()}
                  </span>
                  <span className="text-slate-400 text-sm font-medium">USD</span>
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  Includes full UI/UX design, development, content population, mobile optimization & post-launch support.
                </p>
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-3.5 py-6 border-y border-slate-800 text-sm">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-blue-400" /> Platform Architecture
                  </span>
                  <span className="font-semibold text-white">{currentPlatform.name}</span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" /> Production Schedule
                  </span>
                  <span className="font-semibold text-amber-300">~{totalDays} Business Days</span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-purple-400" /> Active Add-ons
                  </span>
                  <span className="font-semibold text-white">
                    {selectedFeatures.length} {selectedFeatures.length === 1 ? 'module' : 'modules'}
                  </span>
                </div>

                <div className="flex justify-between items-center text-slate-300">
                  <span className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-400" /> Client Revisions
                  </span>
                  <span className="font-semibold text-emerald-400">Unlimited in Review Phase</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 space-y-3">
                <Link
                  href={`/services/${currentPlatform.serviceSlug}`}
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl text-white font-bold text-base transition-all duration-300 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 shadow-glow-royal hover:scale-[1.02]"
                >
                  <span>Book Package Now</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl text-slate-300 hover:text-white font-medium text-sm transition-colors border border-slate-800 hover:border-slate-700 bg-slate-800/40 hover:bg-slate-800"
                >
                  <span>Request Custom Enterprise Scope</span>
                  <ChevronRight className="w-4 h-4 text-slate-500" />
                </Link>
              </div>

              {/* Micro Trust Proof */}
              <div className="mt-6 pt-5 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500">
                <span>100% IP & Code Ownership</span>
                <span>•</span>
                <span>Stripe Encrypted</span>
                <span>•</span>
                <span>Dedicated PM</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
