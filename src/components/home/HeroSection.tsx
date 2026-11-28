'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowUpRight,
  ArrowDown,
  Code2, 
  Layout, 
  Compass, 
  Star, 
  ShieldCheck, 
  Zap, 
  ExternalLink,
  ShoppingBag,
  Sparkles,
  CheckCircle2,
  Cpu,
  Layers,
  Terminal,
  MousePointer
} from 'lucide-react';

interface FeatureItem {
  id: string;
  number: string;
  title: string;
  badge: string;
  metric: string;
  metricLabel: string;
  description: string;
  platform: string;
  accentColor: string;
  accentBg: string;
  icon: any;
  demoUrl: string;
  highlights: string[];
}

const DYNAMIC_FEATURES: FeatureItem[] = [
  {
    id: 'custom-code',
    number: '01',
    title: 'Custom Next.js & SaaS Applications',
    badge: 'Enterprise Architecture',
    metric: '100 / 100',
    metricLabel: 'Core Web Vitals Benchmark',
    description: 'High-performance React 19, TypeScript, Edge API routing, and bespoke headless databases.',
    platform: 'Custom Next.js',
    accentColor: '#0000FF',
    accentBg: '#EBF1FF',
    icon: Code2,
    demoUrl: '/portfolio/maison-elora',
    highlights: ['Zero Architectural Lock-in', 'Full Git Repository Transfer', 'Sub-second Edge Hydration'],
  },
  {
    id: 'wix-studio',
    number: '02',
    title: 'Wix Studio Flagship Portals',
    badge: 'Visual Design Freedom',
    metric: 'Sub-Second',
    metricLabel: 'Global CDN Delivery',
    description: 'Fluid proportional typography, responsive multi-breakpoint canvases, and 100% marketing team agility.',
    platform: 'Wix Studio',
    accentColor: '#059669',
    accentBg: '#ECFDF5',
    icon: Layout,
    demoUrl: '/portfolio/vanguard-robotics',
    highlights: ['Custom CSS & Velo JavaScript', 'Fluid Breakpoint Physics', 'Direct Client Editing'],
  },
  {
    id: 'squarespace',
    number: '03',
    title: 'Squarespace 7.1 Luxury Portfolios',
    badge: 'Editorial Standard',
    metric: 'Zero',
    metricLabel: 'Server Maintenance Overhead',
    description: 'Curated editorial monograph layouts, high-fashion typography, and effortless content publishing.',
    platform: 'Squarespace',
    accentColor: '#D97706',
    accentBg: '#FFFBEB',
    icon: Compass,
    demoUrl: '/portfolio/solstice-wellness',
    highlights: ['Editorial Typographic Grids', 'Integrated Booking & Commerce', 'Immaculate Whitespace'],
  },
  {
    id: 'productized-marketplace',
    number: '04',
    title: 'Productized Direct Purchasing',
    badge: 'Turnkey Commerce',
    metric: 'Instant',
    metricLabel: 'Fixed-Price Checkout Sprints',
    description: 'Purchase predefined web development packages directly with guaranteed turnaround and transparent scope.',
    platform: 'Direct Marketplace',
    accentColor: '#7C3AED',
    accentBg: '#F5F3FF',
    icon: ShoppingBag,
    demoUrl: '/services',
    highlights: ['Automated Stripe Payments', 'Real-Time Order Tracking', 'Structured Asset Onboarding'],
  },
  {
    id: 'ip-ownership',
    number: '05',
    title: '100% Code & Commercial Ownership',
    badge: 'Agency Guarantee',
    metric: '100%',
    metricLabel: 'Intellectual Property Transfer',
    description: 'Every line of code, custom design token, and platform account is handed over with full commercial freedom.',
    platform: 'Client Guarantee',
    accentColor: '#DC2626',
    accentBg: '#FEF2F2',
    icon: ShieldCheck,
    demoUrl: '/contact',
    highlights: ['Full Copyright Assignment', 'Direct Admin Handover', 'Clean Documentation'],
  },
];

export const HeroSection = () => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse Coordinates for Parallax and Follower Animation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Springs for smooth organic motion
  const smoothMouseX = useSpring(mouseX, { stiffness: 45, damping: 20 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 45, damping: 20 });

  // Floating layer parallax offsets
  const [layerOffsets, setLayerOffsets] = useState({ x: 0, y: 0 });

  // Handle Mouse Movement across Hero Canvas
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Set absolute coordinates for follower glow
    mouseX.set(x);
    mouseY.set(y);

    // Normalized relative offset [-1, 1] for 3D parallax tilt
    const normX = ((x / rect.width) - 0.5) * 2;
    const normY = ((y / rect.height) - 0.5) * 2;
    setLayerOffsets({ x: normX, y: normY });
  };

  // Automatic Feature Sequencer (changes feature every 4.5 seconds if not hovered/paused)
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveFeatureIndex((prev) => (prev + 1) % DYNAMIC_FEATURES.length);
    }, 4500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const currentFeature = DYNAMIC_FEATURES[activeFeatureIndex];
  const CurrentIcon = currentFeature.icon;

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative pt-32 sm:pt-36 pb-24 bg-[#FAF9F6] text-[#151515] overflow-hidden select-none"
    >
      {/* 1. Subtle Architectural Grid Texture */}
      <div className="absolute inset-0 bg-subtle-grid opacity-60 pointer-events-none" />

      {/* 2. Dynamic Mouse Interactive Follower Spotlight */}
      <motion.div
        className="pointer-events-none absolute w-[480px] h-[480px] rounded-full blur-[140px] opacity-35 -translate-x-1/2 -translate-y-1/2 transition-opacity duration-300"
        style={{
          left: smoothMouseX,
          top: smoothMouseY,
          background: 'radial-gradient(circle, #FFFF00 0%, #0000FF 50%, transparent 70%)',
        }}
      />

      {/* 3. Floating 3D Geometric Nodes & Cables (AWSMD Inspired) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        
        {/* Floating 3D Node 1 (Top Right Orb) */}
        <motion.div
          animate={{
            y: [0, -22, 0],
            rotate: [0, 8, 0],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            transform: `translate3d(${layerOffsets.x * 32}px, ${layerOffsets.y * 32}px, 0)`,
          }}
          className="absolute top-16 right-12 sm:right-24 w-32 h-32 sm:w-44 sm:h-44 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#F5F0E8] to-[#E8E1D5] border border-white/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] backdrop-blur-sm flex items-center justify-center"
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#FFFF00] to-[#FFFF80] shadow-inner opacity-80 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-[#151515]" />
          </div>
        </motion.div>

        {/* Floating 3D Node 2 (Bottom Left Floating Sphere) */}
        <motion.div
          animate={{
            y: [0, 18, 0],
            rotate: [0, -10, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          style={{
            transform: `translate3d(${layerOffsets.x * -28}px, ${layerOffsets.y * -28}px, 0)`,
          }}
          className="absolute bottom-20 left-8 sm:left-20 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-[#151515] to-[#242424] shadow-2xl border border-white/10 flex items-center justify-center"
        >
          <div className="w-10 h-10 rounded-full bg-[#FFFF00] flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#151515]" />
          </div>
        </motion.div>

        {/* Floating Cable / Curved Architectural Vector (AWSMD aesthetic) */}
        <svg 
          className="absolute right-0 top-1/4 w-96 h-96 opacity-20 pointer-events-none stroke-[#151515]"
          viewBox="0 0 400 400"
          fill="none"
        >
          <path 
            d="M 50 100 C 150 150, 250 50, 350 200 C 450 350, 200 380, 100 280" 
            strokeWidth="2.5" 
            strokeDasharray="6 6"
          />
        </svg>

      </div>

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 w-full relative z-10">
        
        {/* Top Status Pill */}
        <div className="flex justify-start mb-6">
          <motion.div 
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#E8E1D5] shadow-sm text-xs font-semibold text-[#151515]"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Available for Q1/Q2 Agency Commissions</span>
            <span className="text-[11px] font-mono text-[#0000FF] font-bold bg-[#0000FF]/10 px-2 py-0.5 rounded-full">
              Worldwide
            </span>
          </motion.div>
        </div>

        {/* AWSMD-INSPIRED SPLIT STAGE: Bold Left Typography + Interactive Dynamic Feature Sequencer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* LEFT COLUMN: Large Bold Editorial Headline & Trust Badge */}
          <div className="lg:col-span-7 space-y-8">
            
            <motion.h1 
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl lg:text-7xl xl:text-[82px] font-black tracking-tight leading-[1.02] text-[#151515] uppercase"
            >
              We build websites that <br />
              <span className="relative inline-flex items-center flex-wrap gap-2.5 mt-1">
                
                {/* AWSMD-style interactive circular arrow badge */}
                <motion.a
                  href="#feature-sequencer"
                  whileHover={{ scale: 1.1, rotate: 45 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center justify-center w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-[#151515] text-[#FFFF00] shadow-clean-card hover:bg-[#0000FF] hover:text-white transition-colors cursor-pointer group shrink-0"
                  title="Discover Agency Capabilities"
                >
                  <ArrowDown className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-y-0.5 transition-transform" />
                </motion.a>

                <span className="font-serif italic font-normal tracking-normal text-4xl sm:text-6xl lg:text-7xl xl:text-[88px] text-[#151515]">
                  Turn Your Vision Into
                </span>

                <span className="relative z-10 px-4 py-1 rounded-2xl bg-[#FFFF00] text-[#151515] font-black tracking-tight shadow-sm inline-block">
                  Reality.
                </span>
              </span>
            </motion.h1>

            {/* Concise Supporting Copy: strictly <25 words */}
            <motion.p 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-[#555555] font-normal leading-relaxed max-w-xl"
            >
              Award-winning design &amp; engineering across Custom Next.js, Wix Studio, and Squarespace for ambitious brands worldwide.
            </motion.p>

            {/* Action CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4"
            >
              <Link
                href="/contact"
                className="btn-yellow px-8 py-4 text-xs font-extrabold uppercase tracking-wider group shadow-sm"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <Link
                href="/services"
                className="btn-outline-clean px-7 py-4 text-xs font-bold uppercase tracking-wider"
              >
                <span>Direct Services Marketplace</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>

            {/* Social Trust Badge (AWSMD Inspired Clutch / Verified Agency Strip) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="pt-2 flex flex-wrap items-center gap-3"
            >
              <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#E8E1D5] shadow-sm text-xs">
                <div className="w-6 h-6 rounded-full bg-[#151515] text-[#FFFF00] flex items-center justify-center font-black text-[11px]">
                  M
                </div>
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
                  ))}
                </div>
                <span className="font-extrabold text-[#151515]">4.9 / 5.0</span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  GOLD VERIFIED
                </span>
                <span className="text-[#666666] hidden sm:inline text-xs">
                  40+ Custom &amp; Studio Deployments Delivered
                </span>
              </div>
            </motion.div>

          </div>

          {/* RIGHT COLUMN: DYNAMIC ANIMATED FEATURE CONSOLE (Eker por ek new new feature ashbe) */}
          <div 
            id="feature-sequencer"
            className="lg:col-span-5 relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            
            {/* 3D Tilted Glass Card Frame responding to mouse */}
            <motion.div
              style={{
                transform: `perspective(1000px) rotateX(${layerOffsets.y * -6}deg) rotateY(${layerOffsets.x * 6}deg)`,
                transition: 'transform 0.15s ease-out',
              }}
              className="relative rounded-3xl bg-white border border-[#E8E1D5] shadow-clean-card overflow-hidden"
            >
              {/* Header Bar of Feature Console */}
              <div className="px-6 py-4 bg-[#FAF9F6] border-b border-[#E8E1D5] flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-[11px] text-[#666666] font-semibold">
                    mauli.studio/capabilities
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#151515] font-bold">
                    Live Engine
                  </span>
                </div>
              </div>

              {/* Cycling Feature Content Display */}
              <div className="p-7 sm:p-8 min-h-[360px] flex flex-col justify-between relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentFeature.id}
                    initial={{ opacity: 0, y: 20, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.4, ease: 'easeOut' }}
                    className="space-y-6"
                  >
                    {/* Top Feature Tag & Counter */}
                    <div className="flex items-center justify-between">
                      <span 
                        className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border"
                        style={{ 
                          backgroundColor: currentFeature.accentBg, 
                          color: currentFeature.accentColor,
                          borderColor: `${currentFeature.accentColor}30` 
                        }}
                      >
                        {currentFeature.badge}
                      </span>
                      <span className="font-mono text-xs font-bold text-[#8C8C8C]">
                        {currentFeature.number} / 05
                      </span>
                    </div>

                    {/* Main Title & Description */}
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-sm"
                          style={{ backgroundColor: currentFeature.accentBg, color: currentFeature.accentColor }}
                        >
                          <CurrentIcon className="w-5 h-5" />
                        </div>
                        <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#151515] leading-tight">
                          {currentFeature.title}
                        </h3>
                      </div>

                      <p className="text-sm text-[#555555] leading-relaxed">
                        {currentFeature.description}
                      </p>
                    </div>

                    {/* Live Metric Banner */}
                    <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E8E1D5] flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8C8C] block">
                          {currentFeature.metricLabel}
                        </span>
                        <span className="text-xl sm:text-2xl font-black text-[#151515] font-heading mt-0.5 block">
                          {currentFeature.metric}
                        </span>
                      </div>

                      <div className="text-right">
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8C8C] block">
                          Platform Tier
                        </span>
                        <span 
                          className="text-xs font-bold px-2.5 py-1 rounded-full inline-block mt-0.5"
                          style={{ backgroundColor: currentFeature.accentBg, color: currentFeature.accentColor }}
                        >
                          {currentFeature.platform}
                        </span>
                      </div>
                    </div>

                    {/* Highlights Checklist */}
                    <div className="space-y-2 pt-1">
                      {currentFeature.highlights.map((h, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-semibold text-[#151515]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>

                    {/* Direct Action Link */}
                    <div className="pt-2">
                      <Link
                        href={currentFeature.demoUrl}
                        className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#151515] hover:text-[#0000FF] transition-colors"
                      >
                        <span>Explore {currentFeature.platform} &rarr;</span>
                      </Link>
                    </div>

                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Feature Selector / Progress Ticker */}
              <div className="p-4 bg-[#FAF9F6] border-t border-[#E8E1D5]">
                <div className="grid grid-cols-5 gap-2">
                  {DYNAMIC_FEATURES.map((item, idx) => {
                    const isActive = idx === activeFeatureIndex;
                    return (
                      <button
                        key={item.id}
                        onClick={() => setActiveFeatureIndex(idx)}
                        className={`py-2 px-1 rounded-xl text-[10px] font-mono uppercase transition-all duration-300 flex flex-col items-center gap-1 ${
                          isActive 
                            ? 'bg-[#151515] text-[#FFFF00] font-black shadow-sm scale-105' 
                            : 'bg-white text-[#8C8C8C] hover:text-[#151515] border border-[#E8E1D5]'
                        }`}
                      >
                        <span>{item.number}</span>
                        <span className="h-1 w-full rounded-full overflow-hidden bg-neutral-200">
                          {isActive && (
                            <motion.span 
                              initial={{ width: '0%' }}
                              animate={{ width: '100%' }}
                              transition={{ duration: 4.5, ease: 'linear' }}
                              className="h-full bg-[#FFFF00] block"
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </motion.div>

            {/* Floating Interactive Badge (AWSMD Inspired) */}
            <motion.div
              animate={{
                y: [0, -10, 0],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                transform: `translate3d(${layerOffsets.x * 20}px, ${layerOffsets.y * 20}px, 0)`,
              }}
              className="hidden sm:flex absolute -bottom-5 -left-6 bg-[#151515] text-white px-4 py-2.5 rounded-2xl shadow-xl border border-white/10 items-center gap-3 z-20"
            >
              <div className="w-8 h-8 rounded-xl bg-[#FFFF00] text-[#151515] flex items-center justify-center font-bold">
                <MousePointer className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-[#FFFF00] block uppercase font-bold">
                  Interactive Physics
                </span>
                <span className="text-xs font-bold text-white block">
                  Move mouse to explore space
                </span>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
};
