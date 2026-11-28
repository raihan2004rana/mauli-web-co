'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  Sparkles, 
  Code2, 
  Layout, 
  Compass, 
  CheckCircle2, 
  Star, 
  Zap, 
  ShieldCheck, 
  Laptop, 
  Smartphone,
  ExternalLink,
  Flame,
  ArrowUpRight
} from 'lucide-react';

interface PlatformPreview {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  description: string;
  metrics: { label: string; value: string }[];
  techTags: string[];
  demoUrl: string;
  previewImage: string;
}

const PREVIEWS: PlatformPreview[] = [
  {
    id: 'custom',
    tabLabel: 'Custom Next.js & SaaS',
    badge: 'Enterprise Performance',
    title: 'Custom-Coded Web Applications & Headless Commerce',
    description: 'Proprietary architectures engineered with Next.js 14 App Router, TypeScript, and native MongoDB. Uncapped scalability, sub-second load times, and complete source code ownership.',
    metrics: [
      { label: 'Core Web Vitals', value: '100/100' },
      { label: 'Edge Latency', value: '0.4s LCP' },
      { label: 'Code Ownership', value: '100% Transfer' },
    ],
    techTags: ['Next.js 14 App Router', 'TypeScript', 'Tailwind CSS', 'MongoDB Native', 'Stripe API'],
    demoUrl: '/portfolio/maison-elora',
    previewImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'wix',
    tabLabel: 'Wix Studio Websites',
    badge: 'High Design Agility',
    title: 'Dynamic Visual Commerce & Interactive Brand Experiences',
    description: 'Bespoke Wix Studio creations combining fluid responsive breakpoints, custom CSS animations, dynamic CMS collections, and frictionless marketing team content editing.',
    metrics: [
      { label: 'Marketing Autonomy', value: '100% No-Code' },
      { label: 'Production Sprint', value: '7-10 Days' },
      { label: 'CMS Collections', value: 'Dynamic DB' },
    ],
    techTags: ['Wix Studio Engine', 'Fluid Grids', 'Custom Velo JS', 'eCommerce Sync', 'Automations'],
    demoUrl: '/portfolio/vanguard-robotics',
    previewImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'squarespace',
    tabLabel: 'Squarespace 7.1 Editorial',
    badge: 'Minimal Luxury & Polish',
    title: 'Curated Editorial Portfolios & Architectural Showcases',
    description: 'Exquisite typography, spacious layouts, and zero-maintenance infrastructure. Tailored for luxury ateliers, architects, consultancies, and executive creative studios.',
    metrics: [
      { label: 'Maintenance Ops', value: 'Zero Server Ops' },
      { label: 'Typography', value: 'Editorial Grade' },
      { label: 'SEO Authority', value: 'Google Verified' },
    ],
    techTags: ['Squarespace 7.1 Fluid Engine', 'Custom CSS Injection', 'Typekit Curation', 'Blog CMS'],
    demoUrl: '/portfolio/solstice-wellness',
    previewImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  },
];

export const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<'custom' | 'wix' | 'squarespace'>('custom');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  const currentPreview = PREVIEWS.find((p) => p.id === activeTab) || PREVIEWS[0];

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-32 sm:pt-36 pb-20 overflow-hidden bg-[#FAF8F5] text-[#0D0D0D]">
      
      {/* Subtle Cream & Sand Grid Texture */}
      <div className="absolute inset-0 bg-cream-grid pointer-events-none opacity-60" />
      
      {/* Soft Radial Ambient Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-[#F3EFE6]/70 via-[#FAF8F5]/30 to-transparent rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        
        {/* Top Status & Brand Pill (Lighthouse Digital Style) */}
        <div className="flex justify-center mb-6">
          <motion.div 
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] shadow-sm hover:border-[#0D0D0D]/20 transition-all cursor-default"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-tight text-[#0D0D0D]">
              Turn Your Vision Into Digital Reality
            </span>
            <span className="hidden sm:inline-flex text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#F3EFE6] text-[#525252]">
              Custom &bull; Wix &bull; Squarespace
            </span>
          </motion.div>
        </div>

        {/* Hero Headline & Statement (Clean Editorial Sans + Serif) */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-[#0D0D0D]"
          >
            Websites That{' '}
            <span className="font-serif italic font-normal text-[#525252] lowercase tracking-normal text-5xl sm:text-7xl lg:text-8xl mr-1">
              turn your vision into
            </span>{' '}
            Digital Reality.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-xl text-[#525252] font-normal leading-relaxed max-w-2xl mx-auto"
          >
            We design and develop exceptional digital experiences for businesses worldwide &mdash; from custom-coded applications to beautiful Wix and Squarespace websites.
          </motion.p>

          {/* Action Button Cluster */}
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4"
          >
            <Link
              href="/contact"
              className="px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white font-bold text-sm shadow-md transition-all duration-200 hover:scale-[1.01] flex items-center gap-2 group"
            >
              <span>Start Your Project</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link
              href="/services"
              className="px-7 py-3.5 sm:px-8 sm:py-4 rounded-full bg-[#FFFFFF] hover:bg-[#F3EFE6] text-[#0D0D0D] font-semibold text-sm border border-[#E8E4DA] shadow-sm transition-all duration-200 hover:scale-[1.01] flex items-center gap-2"
            >
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Browse Instant Packages</span>
            </Link>

            <Link
              href="/portfolio"
              className="px-5 py-3.5 text-[#525252] hover:text-[#0D0D0D] font-medium text-sm transition-colors flex items-center gap-1.5"
            >
              <span>Explore Works</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Social Proof Strip (AWSMD / Lighthouse Minimalist Trust) */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-[#666666]"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-white bg-[#0D0D0D] flex items-center justify-center text-[9px] font-bold text-white">
                    {i === 1 ? 'M' : i === 2 ? 'V' : i === 3 ? 'S' : 'A'}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                ))}
              </div>
              <span className="font-semibold text-[#0D0D0D]">4.9/5 Rating</span>
            </div>

            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0D0D0D]" />
              <span>100% IP Code Ownership</span>
            </div>

            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-[#0D0D0D]" />
              <span>Zero Vendor Lock-in</span>
            </div>
          </motion.div>
        </div>

        {/* Clean Interactive Architecture Console (AWSMD + Lighthouse Digital Style) */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 max-w-5xl mx-auto"
        >
          {/* Top Pill Controls */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-sm mb-4">
            
            <div className="flex flex-wrap items-center gap-1 sm:gap-2">
              {PREVIEWS.map((prev) => {
                const isActive = activeTab === prev.id;
                return (
                  <button
                    key={prev.id}
                    onClick={() => setActiveTab(prev.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#0D0D0D] text-white shadow-sm'
                        : 'text-[#666666] hover:text-[#0D0D0D] hover:bg-[#F4EFE6]/70'
                    }`}
                  >
                    {prev.id === 'custom' && <Code2 className="w-4 h-4" />}
                    {prev.id === 'wix' && <Layout className="w-4 h-4" />}
                    {prev.id === 'squarespace' && <Compass className="w-4 h-4" />}
                    <span>{prev.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop / Mobile Switcher */}
            <div className="hidden sm:flex items-center gap-1 bg-[#F4EFE6] p-1 rounded-xl">
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  viewMode === 'desktop' ? 'bg-[#FFFFFF] text-[#0D0D0D] shadow-sm' : 'text-[#666666] hover:text-[#0D0D0D]'
                }`}
                title="Desktop View"
              >
                <Laptop className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  viewMode === 'mobile' ? 'bg-[#FFFFFF] text-[#0D0D0D] shadow-sm' : 'text-[#666666] hover:text-[#0D0D0D]'
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Clean Device Frame */}
          <div className="relative rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card overflow-hidden">
            
            {/* Minimalist Browser Bar */}
            <div className="px-5 py-3.5 bg-[#FAF8F5] border-b border-[#E8E4DA] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DA] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DA] inline-block" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DA] inline-block" />
                <div className="ml-3 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[11px] font-mono text-[#666666] flex items-center gap-2">
                  <span className="text-emerald-600 font-semibold">https://</span>
                  <span>mauliweb.co/platform/{currentPreview.id}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D]">
                  {currentPreview.badge}
                </span>
                <Link
                  href={currentPreview.demoUrl}
                  className="text-xs text-[#666666] hover:text-[#0D0D0D] flex items-center gap-1 transition-colors"
                >
                  <span>Case Study</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Interactive Showcase Content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + viewMode}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Specs Column */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] leading-tight">
                        {currentPreview.title}
                      </h3>
                      <p className="text-sm text-[#525252] leading-relaxed">
                        {currentPreview.description}
                      </p>
                    </div>

                    {/* Metric Chips Grid */}
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {currentPreview.metrics.map((m, idx) => (
                        <div key={idx} className="p-3.5 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DA] text-center">
                          <div className="text-lg sm:text-xl font-black text-[#0D0D0D]">
                            {m.value}
                          </div>
                          <div className="text-[11px] text-[#666666] font-medium mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-1">
                      {currentPreview.techTags.map((tag, idx) => (
                        <span key={idx} className="text-xs px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#525252] font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action link */}
                    <div className="pt-2">
                      <Link
                        href={`/services?platform=${currentPreview.id}`}
                        className="inline-flex items-center gap-2 text-sm font-bold text-[#0D0D0D] hover:underline underline-offset-4 transition-colors"
                      >
                        <span>View {currentPreview.tabLabel} Pricing Packages</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Mockup Display Column */}
                  <div className={`lg:col-span-6 ${viewMode === 'mobile' ? 'flex justify-center' : ''}`}>
                    {viewMode === 'desktop' ? (
                      <div className="relative rounded-2xl overflow-hidden border border-[#E8E4DA] group aspect-video shadow-sm">
                        <img
                          src={currentPreview.previewImage}
                          alt={currentPreview.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                          <span className="text-xs font-mono bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                            Verified Production Build
                          </span>
                          <span className="text-xs font-semibold bg-emerald-500/90 backdrop-blur-md px-2.5 py-1 rounded-full flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-white animate-pulse" /> Live Client System
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Mobile Frame */
                      <div className="w-64 rounded-[36px] border-4 border-[#0D0D0D] bg-[#0D0D0D] p-2 shadow-xl relative">
                        <div className="w-24 h-3.5 bg-[#262626] rounded-b-lg mx-auto mb-2" />
                        <div className="rounded-[26px] overflow-hidden aspect-[9/16] relative bg-white">
                          <img
                            src={currentPreview.previewImage}
                            alt={currentPreview.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                </div>
              </motion.div>
            </AnimatePresence>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
