'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowUpRight,
  Code2, 
  Layout, 
  Compass, 
  Star, 
  ShieldCheck, 
  Zap, 
  ExternalLink,
  Laptop,
  Smartphone
} from 'lucide-react';

interface PlatformPreview {
  id: string;
  tabLabel: string;
  badge: string;
  title: string;
  speed: string;
  autonomy: string;
  demoUrl: string;
  previewImage: string;
}

const PREVIEWS: PlatformPreview[] = [
  {
    id: 'custom',
    tabLabel: 'Custom Next.js & SaaS',
    badge: 'Enterprise Architecture',
    title: 'Custom-Coded Platforms & Headless Web Apps',
    speed: '100/100 Core Web Vitals',
    autonomy: 'Full Source Code & Git Transfer',
    demoUrl: '/portfolio/maison-elora',
    previewImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'wix',
    tabLabel: 'Wix Studio Websites',
    badge: 'High Design & Agility',
    title: 'Dynamic Visual Portals & Fluid Commerce',
    speed: 'Sub-Second Global CDN',
    autonomy: '100% Marketing Team Independence',
    demoUrl: '/portfolio/vanguard-robotics',
    previewImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'squarespace',
    tabLabel: 'Squarespace 7.1 Portfolios',
    badge: 'Editorial Standard',
    title: 'Curated Monograph Portfolios & Luxury Ateliers',
    speed: 'Zero Server Maintenance',
    autonomy: 'Effortless Editorial Publishing',
    demoUrl: '/portfolio/solstice-wellness',
    previewImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1400&q=80',
  },
];

export const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<'custom' | 'wix' | 'squarespace'>('custom');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  const currentPreview = PREVIEWS.find((p) => p.id === activeTab) || PREVIEWS[0];

  return (
    <section className="relative pt-32 sm:pt-36 pb-20 bg-warmWhite text-deepBlack overflow-hidden">
      
      {/* Subtle Architectural Grid Texture */}
      <div className="absolute inset-0 bg-subtle-grid opacity-70 pointer-events-none" />

      {/* Halo Lab / AWSMD Subtle Colored Ambient Glows */}
      <div className="absolute top-10 right-10 w-96 h-96 bg-softSkyBlue/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-48 left-10 w-80 h-80 bg-vibrantYellow/20 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        
        {/* Top Announcement Pill */}
        <div className="flex justify-center mb-6">
          <motion.div 
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E8E1D5] shadow-sm text-xs font-semibold text-deepBlack"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Q1/Q2 Commissions</span>
            <span className="text-[11px] font-mono text-royalBlue font-bold bg-[#EBF1FF] px-2 py-0.5 rounded-full">
              Worldwide
            </span>
          </motion.div>
        </div>

        {/* Hero Headline (Bold, Expressive, Concise: <10 words) */}
        <div className="text-center max-w-4xl mx-auto mb-10">
          <motion.h1 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-[80px] font-black tracking-tight leading-[1.04] text-deepBlack uppercase"
          >
            We build websites that <br />
            <span className="relative inline-block text-royalBlue">
              <span className="font-serif italic font-normal tracking-normal text-5xl sm:text-7xl lg:text-8xl xl:text-[96px] text-deepBlack mr-2">
                Turn Your Vision Into
              </span>
              <span className="relative z-10 px-3 py-1 rounded-xl bg-vibrantYellow text-deepBlack font-black tracking-tight ml-1">
                Reality.
              </span>
            </span>
          </motion.h1>

          {/* Supporting Text: strictly <25 words */}
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-[#555555] font-normal leading-relaxed max-w-xl mx-auto"
          >
            Award-winning design &amp; engineering across Custom Next.js, Wix Studio, and Squarespace for ambitious brands worldwide.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link
              href="/contact"
              className="btn-yellow px-8 py-4 text-xs font-extrabold uppercase tracking-wider group"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>

            <Link
              href="/portfolio"
              className="btn-outline-clean px-7 py-4 text-xs font-bold uppercase tracking-wider"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Trust strip */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-[#777777]"
          >
            <div className="flex items-center gap-1.5">
              <div className="flex text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                ))}
              </div>
              <span className="font-bold text-deepBlack">4.9/5 Rating</span>
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-deepBlack" />
              <span>100% Code &amp; IP Ownership</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-deepBlack" />
              <span>Zero Platform Lock-in</span>
            </div>
          </motion.div>
        </div>

        {/* Visual Showcase: Device Mockup & Platform Console */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-6 max-w-5xl mx-auto"
        >
          {/* Platform Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-white border border-[#E8E1D5] shadow-sm mb-4">
            
            <div className="flex flex-wrap items-center gap-1.5">
              {PREVIEWS.map((prev) => {
                const isActive = activeTab === prev.id;
                return (
                  <button
                    key={prev.id}
                    onClick={() => setActiveTab(prev.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-2 ${
                      isActive
                        ? 'bg-deepBlack text-white shadow-sm'
                        : 'text-[#666666] hover:text-deepBlack hover:bg-[#F5F0E8]'
                    }`}
                  >
                    {prev.id === 'custom' && <Code2 className="w-3.5 h-3.5 text-royalBlue" />}
                    {prev.id === 'wix' && <Layout className="w-3.5 h-3.5 text-emerald-500" />}
                    {prev.id === 'squarespace' && <Compass className="w-3.5 h-3.5 text-amber-500" />}
                    <span>{prev.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* View Mode Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-[#F5F0E8] p-1 rounded-xl">
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  viewMode === 'desktop' ? 'bg-white text-deepBlack shadow-sm' : 'text-[#777777] hover:text-deepBlack'
                }`}
                title="Desktop View"
              >
                <Laptop className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  viewMode === 'mobile' ? 'bg-white text-deepBlack shadow-sm' : 'text-[#777777] hover:text-deepBlack'
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Browser Chrome Frame */}
          <div className="rounded-3xl bg-white border border-[#E8E1D5] shadow-clean-card overflow-hidden">
            
            {/* Header bar */}
            <div className="px-5 py-3.5 bg-[#FAF9F6] border-b border-[#E8E1D5] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2DACE]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2DACE]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E2DACE]" />
                <div className="ml-3 px-3 py-1 rounded-full bg-white border border-[#E8E1D5] text-[11px] font-mono text-[#666666] flex items-center gap-2">
                  <span className="text-emerald-600 font-bold">https://</span>
                  <span>mauliweb.co/platform/{currentPreview.id}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold px-3 py-0.5 rounded-full bg-white border border-[#E8E1D5] text-deepBlack">
                  {currentPreview.badge}
                </span>
                <Link
                  href={currentPreview.demoUrl}
                  className="text-xs font-semibold text-deepBlack hover:text-royalBlue flex items-center gap-1 transition-colors"
                >
                  <span>Case Study</span>
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            </div>

            {/* Interactive Preview Body */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab + viewMode}
                initial={{ opacity: 0, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.25 }}
                className="p-6 sm:p-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Specs Column */}
                  <div className="lg:col-span-5 space-y-5">
                    <div className="space-y-2">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-deepBlack leading-tight">
                        {currentPreview.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#666666] leading-relaxed">
                        Engineered for speed, brand prestige, and seamless client autonomy.
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-[#E8E1D5] text-xs">
                      <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F6] border border-[#E8E1D5]">
                        <span className="text-[#666666]">Speed Benchmark</span>
                        <strong className="text-deepBlack font-bold">{currentPreview.speed}</strong>
                      </div>
                      <div className="flex items-center justify-between p-3 rounded-xl bg-[#FAF9F6] border border-[#E8E1D5]">
                        <span className="text-[#666666]">Governance</span>
                        <strong className="text-deepBlack font-bold">{currentPreview.autonomy}</strong>
                      </div>
                    </div>

                    <div className="pt-2">
                      <Link
                        href={`/services?platform=${currentPreview.id}`}
                        className="inline-flex items-center gap-2 text-xs font-extrabold text-deepBlack hover:text-royalBlue uppercase tracking-wider transition-colors"
                      >
                        <span>View {currentPreview.tabLabel} Pricing &rarr;</span>
                      </Link>
                    </div>
                  </div>

                  {/* Right Mockup Display */}
                  <div className={`lg:col-span-7 ${viewMode === 'mobile' ? 'flex justify-center' : ''}`}>
                    {viewMode === 'desktop' ? (
                      <div className="relative rounded-2xl overflow-hidden border border-[#E8E1D5] group aspect-[16/10] shadow-sm bg-neutral-100">
                        <img
                          src={currentPreview.previewImage}
                          alt={currentPreview.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs">
                          <span className="bg-deepBlack/80 backdrop-blur-md px-3 py-1 rounded-full font-mono text-[10px]">
                            Verified Production Build
                          </span>
                          <span className="bg-emerald-600 px-3 py-1 rounded-full font-bold text-[10px]">
                            Live System
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="w-56 rounded-[32px] border-4 border-deepBlack bg-deepBlack p-2 shadow-xl relative">
                        <div className="w-20 h-3 bg-charcoal rounded-b-lg mx-auto mb-2" />
                        <div className="rounded-[22px] overflow-hidden aspect-[9/16] relative bg-white">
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
