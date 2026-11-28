'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
  Globe2, 
  Laptop, 
  Smartphone,
  ExternalLink,
  Flame,
  Layers
} from 'lucide-react';

interface PlatformPreview {
  id: string;
  tabLabel: string;
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
  metrics: { label: string; value: string; color: string }[];
  techTags: string[];
  gradient: string;
  demoUrl: string;
  previewImage: string;
}

const PREVIEWS: PlatformPreview[] = [
  {
    id: 'custom',
    tabLabel: 'Custom Next.js & SaaS',
    badge: 'Enterprise Performance',
    badgeColor: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    title: 'Custom-Coded Web Applications & Headless Commerce',
    description: 'Proprietary architectures built with Next.js 14, TypeScript, and MongoDB. Uncapped scalability, millisecond load times, and total source code ownership.',
    metrics: [
      { label: 'Google Lighthouse', value: '100/100', color: 'text-emerald-400' },
      { label: 'Load Speed', value: '0.4s LCP', color: 'text-cyan-400' },
      { label: 'Architecture', value: '100% Custom', color: 'text-blue-400' },
    ],
    techTags: ['Next.js 14 App Router', 'TypeScript', 'Tailwind CSS', 'MongoDB Native', 'Stripe API'],
    gradient: 'from-blue-600 via-indigo-600 to-cyan-500',
    demoUrl: '/portfolio/maison-elora',
    previewImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'wix',
    tabLabel: 'Wix Studio Websites',
    badge: 'High Design & Agility',
    badgeColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    title: 'Dynamic Visual Commerce & Interactive Brand Experiences',
    description: 'Bespoke Wix Studio creations combining fluid responsive breakpoints, custom CSS animations, dynamic CMS collections, and easy marketing team content editing.',
    metrics: [
      { label: 'Client Autonomy', value: '100% No-Code', color: 'text-emerald-400' },
      { label: 'Turnaround Time', value: '7-10 Days', color: 'text-teal-400' },
      { label: 'CMS Collections', value: 'Dynamic DB', color: 'text-cyan-400' },
    ],
    techTags: ['Wix Studio Engine', 'Fluid Grids', 'Custom Velo JS', 'eCommerce Sync', 'Automations'],
    gradient: 'from-emerald-500 via-teal-500 to-cyan-400',
    demoUrl: '/portfolio/vanguard-robotics',
    previewImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
  },
  {
    id: 'squarespace',
    tabLabel: 'Squarespace 7.1 Editorial',
    badge: 'Minimal Luxury & Polish',
    badgeColor: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    title: 'Curated Editorial Portfolios & Architectural Showcases',
    description: 'Exquisite typography, spacious layouts, and zero-maintenance infrastructure. Tailored for luxury ateliers, architects, consultancies, and creative studios.',
    metrics: [
      { label: 'Maintenance Ops', value: 'Zero Server Ops', color: 'text-purple-400' },
      { label: 'Typography', value: 'Editorial Grade', color: 'text-pink-400' },
      { label: 'SEO Authority', value: 'Google Verified', color: 'text-amber-400' },
    ],
    techTags: ['Squarespace 7.1 Fluid Engine', 'Custom CSS Injection', 'Typekit Curation', 'Blog CMS'],
    gradient: 'from-fuchsia-600 via-purple-600 to-rose-500',
    demoUrl: '/portfolio/solstice-wellness',
    previewImage: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
  },
];

export const HeroSection = () => {
  const [activeTab, setActiveTab] = useState<'custom' | 'wix' | 'squarespace'>('custom');
  const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');

  const currentPreview = PREVIEWS.find((p) => p.id === activeTab) || PREVIEWS[0];

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-32 pb-24 overflow-hidden bg-[#070D1E] text-white">
      
      {/* Dynamic Animated Ambient Aurora Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[550px] bg-gradient-to-tr from-blue-600/25 via-purple-600/20 to-cyan-500/20 rounded-full blur-[140px] pointer-events-none animate-pulse-subtle" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-pink-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-mesh-vibrant opacity-30 pointer-events-none" />

      {/* Grid Pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        
        {/* Top Floating Announcement Pill */}
        <div className="flex justify-center mb-8">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-900/80 border border-blue-500/30 backdrop-blur-xl shadow-glow-royal hover:border-blue-400/60 transition-all cursor-default"
          >
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-cyan-200 to-purple-300">
              Websites That Turn Your Vision Into Digital Reality
            </span>
            <span className="hidden sm:inline-flex text-[11px] font-mono px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
              Custom • Wix • Squarespace
            </span>
          </motion.div>
        </div>

        {/* Hero Headline & Intro */}
        <div className="text-center max-w-4xl mx-auto mb-12">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08] text-white"
          >
            Websites That{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
              Turn Your Vision Into
            </span>{' '}
            Digital Reality.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 text-lg sm:text-xl text-slate-300 font-normal leading-relaxed max-w-3xl mx-auto"
          >
            We design and develop exceptional digital experiences for businesses worldwide &mdash; from custom-coded applications to beautiful Wix and Squarespace websites.
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white font-bold text-base shadow-glow-royal transition-all duration-300 hover:scale-[1.02] flex items-center gap-2 group"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="/services"
              className="px-8 py-4 rounded-2xl bg-slate-900/80 hover:bg-slate-800 text-white font-semibold text-base border border-slate-700/80 hover:border-slate-500 backdrop-blur-xl transition-all duration-300 hover:scale-[1.02] flex items-center gap-2"
            >
              <Flame className="w-4 h-4 text-amber-400" />
              <span>Browse Instant Packages</span>
            </Link>

            <Link
              href="/portfolio"
              className="px-6 py-4 text-slate-300 hover:text-white font-medium text-sm transition-colors flex items-center gap-1.5"
            >
              <span>Explore Our Work</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </motion.div>

          {/* Social Proof Badges */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs text-slate-400"
          >
            <div className="flex items-center gap-2">
              <div className="flex -space-x-1.5">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full border-2 border-slate-900 bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center text-[9px] font-bold text-white">
                    {i === 1 ? 'M' : i === 2 ? 'V' : i === 3 ? 'S' : 'A'}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                ))}
              </div>
              <span className="font-semibold text-white">4.9/5 Rating</span>
            </div>

            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>100% IP & Code Ownership</span>
            </div>

            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <span>Zero Vendor Lock-in</span>
            </div>
          </motion.div>
        </div>

        {/* Interactive Multi-Platform & Multi-Device Showcase Stage */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-8 max-w-5xl mx-auto"
        >
          {/* Platform Tab Selectors */}
          <div className="flex flex-wrap items-center justify-between gap-3 p-2 rounded-2xl bg-slate-900/90 border border-slate-800 backdrop-blur-xl mb-4">
            
            <div className="flex flex-wrap items-center gap-1 sm:gap-2">
              {PREVIEWS.map((prev) => {
                const isActive = activeTab === prev.id;
                return (
                  <button
                    key={prev.id}
                    onClick={() => setActiveTab(prev.id as any)}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-glow-royal'
                        : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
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

            {/* Desktop / Mobile Mockup Toggle */}
            <div className="hidden sm:flex items-center gap-1 bg-slate-800/80 p-1 rounded-xl border border-slate-700/60">
              <button
                onClick={() => setViewMode('desktop')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  viewMode === 'desktop' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Desktop View"
              >
                <Laptop className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('mobile')}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  viewMode === 'mobile' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
                title="Mobile View"
              >
                <Smartphone className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* Browser / Device Chrome Frame */}
          <div className="relative rounded-3xl bg-slate-950/90 border border-slate-800 shadow-2xl backdrop-blur-2xl overflow-hidden transition-all duration-500">
            
            {/* Browser Header Bar */}
            <div className="px-5 py-3.5 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
                <div className="ml-4 px-3 py-1 rounded-lg bg-slate-950/60 border border-slate-800 text-[11px] font-mono text-slate-400 flex items-center gap-2">
                  <span className="text-emerald-400">https://</span>
                  <span>mauliweb.co/showcase/{currentPreview.id}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${currentPreview.badgeColor}`}>
                  {currentPreview.badge}
                </span>
                <Link
                  href={currentPreview.demoUrl}
                  className="text-xs text-slate-400 hover:text-white flex items-center gap-1 transition-colors"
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
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.3 }}
                className="p-6 sm:p-10"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Left Info Column */}
                  <div className="lg:col-span-6 space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                        {currentPreview.title}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {currentPreview.description}
                      </p>
                    </div>

                    {/* Metric Badges Grid */}
                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {currentPreview.metrics.map((m, idx) => (
                        <div key={idx} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 text-center">
                          <div className={`text-lg sm:text-xl font-black ${m.color}`}>
                            {m.value}
                          </div>
                          <div className="text-[10px] sm:text-xs text-slate-400 font-medium mt-0.5">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {currentPreview.techTags.map((tag, idx) => (
                        <span key={idx} className="text-xs px-3 py-1 rounded-xl bg-slate-900/60 border border-slate-800 text-slate-300 font-medium">
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action links */}
                    <div className="flex items-center gap-4 pt-2">
                      <Link
                        href={`/services?platform=${currentPreview.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                      >
                        <span>View {currentPreview.tabLabel} Packages</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Mockup Display Column */}
                  <div className={`lg:col-span-6 ${viewMode === 'mobile' ? 'flex justify-center' : ''}`}>
                    {viewMode === 'desktop' ? (
                      <div className="relative rounded-2xl overflow-hidden border border-slate-800 group aspect-video shadow-2xl">
                        <img
                          src={currentPreview.previewImage}
                          alt={currentPreview.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />
                        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                          <span className="text-xs font-mono text-white/80 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10">
                            Live Project Sample
                          </span>
                          <span className="text-xs text-emerald-400 font-semibold bg-emerald-500/10 backdrop-blur-md px-2.5 py-1 rounded-lg border border-emerald-500/20 flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> Production Ready
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* Mobile Phone Mockup */
                      <div className="w-64 rounded-[40px] border-4 border-slate-700 bg-slate-950 p-2 shadow-2xl relative">
                        <div className="w-28 h-4 bg-slate-800 rounded-b-xl mx-auto mb-2" />
                        <div className="rounded-[30px] overflow-hidden aspect-[9/16] relative">
                          <img
                            src={currentPreview.previewImage}
                            alt={currentPreview.title}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-70" />
                          <div className="absolute bottom-3 left-3 right-3 text-center">
                            <span className="text-[10px] text-white font-medium bg-slate-900/90 px-2.5 py-1 rounded-full border border-white/10">
                              Fluid Mobile Responsive
                            </span>
                          </div>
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
