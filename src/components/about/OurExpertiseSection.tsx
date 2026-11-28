'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface ExpertiseItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  href: string;
}

const EXPERTISE_ITEMS: ExpertiseItem[] = [
  {
    id: 'brand',
    title: 'Brand Identity',
    tag: 'Strategic Visual Systems',
    description: 'Distinct visual identities, typography guidelines, and design systems crafted for visionary brands.',
    image: 'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
    href: '/services',
  },
  {
    id: 'nextjs',
    title: 'Custom Next.js',
    tag: 'Bespoke Full-Stack Engineering',
    description: 'Sub-second digital flagships engineered with Next.js 14 App Router, TypeScript, fluid physics, and 100% full Git code rights.',
    image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
    href: '/platform/custom',
  },
  {
    id: 'wix',
    title: 'Wix Studio',
    tag: 'Proportional Fluid Canvases',
    description: 'Advanced responsive design with fluid typography, custom CSS animations, and 100% client autonomy without touching code.',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
    href: '/platform/wix',
  },
  {
    id: 'squarespace',
    title: 'Squarespace',
    tag: 'Editorial Design & Monograph Portfolios',
    description: 'Curated typography hierarchies and fluid grid layouts crafted for high-end architecture, art, and boutique studios.',
    image: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
    href: '/platform/squarespace',
  },
  {
    id: 'seo',
    title: 'SEO & Speed',
    tag: 'Core Web Vitals & Organic Growth',
    description: 'Semantic markup, global edge caching, and keyword authority to achieve 100/100 Core Web Vitals and dominate Google rankings.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
    href: '/services',
  },
];

export function OurExpertiseSection() {
  // First item or 'Websites' highlighted by default as requested
  const [activeIndex, setActiveIndex] = useState<number>(1);

  return (
    <section className="bg-[#111111] text-white py-24 sm:py-32 relative overflow-hidden transition-colors">
      
      {/* Background Architectural Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#CCFF00]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16 sm:space-y-20">
        
        {/* Section Header Matching Screenshot */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-white/10 pb-12">
          
          {/* Left badge */}
          <div className="md:col-span-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A3A3A3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              Our Expertise
            </span>
          </div>

          {/* Center Title */}
          <div className="md:col-span-6 text-center md:text-left">
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              How we take your business to the next level
            </h2>
          </div>

          {/* Right Subtitle & Action */}
          <div className="md:col-span-3 flex flex-col md:items-end text-left md:text-right space-y-3">
            <p className="text-xs text-[#A3A3A3] leading-relaxed max-w-xs">
              We are a digital web agency with deep expertise, on a mission to help you take the next step in your business.
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CCFF00] hover:bg-[#b8e600] text-[#111111] text-xs font-bold font-mono tracking-wide transition-all shadow-md group"
            >
              <span>See all services</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        {/* Giant Interactive Expertise Accordion List */}
        <div className="space-y-0">
          {EXPERTISE_ITEMS.map((item, idx) => {
            const isActive = activeIndex === idx;

            return (
              <div
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                className="border-b border-white/10 py-6 sm:py-8 lg:py-10 transition-colors cursor-pointer group"
              >
                <Link
                  href={item.href}
                  className="flex flex-col md:flex-row md:items-center justify-between gap-4 block w-full"
                >
                  <div className="flex items-center flex-wrap">
                    
                    {/* Animated Sliding Image Thumbnail (Slides in smoothly when active) */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          key={`img-${item.id}`}
                          initial={{ width: 0, opacity: 0, scale: 0.8 }}
                          animate={{ width: 'auto', opacity: 1, scale: 1 }}
                          exit={{ width: 0, opacity: 0, scale: 0.8 }}
                          transition={{ type: 'spring', damping: 25, stiffness: 220 }}
                          className="overflow-hidden shrink-0 inline-flex items-center mr-4 sm:mr-6"
                        >
                          <div className="relative w-20 h-14 sm:w-28 sm:h-20 md:w-36 md:h-24 rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                            <Image
                              src={item.image}
                              alt={item.title}
                              fill
                              sizes="(max-width: 768px) 112px, 144px"
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Headline Typography */}
                    <span
                      className={`font-heading font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight transition-colors duration-300 ${
                        isActive
                          ? 'text-white'
                          : 'text-[#383838] group-hover:text-[#666666]'
                      }`}
                    >
                      {item.title}
                    </span>

                    {/* Circular Neon Arrow Badge */}
                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          key={`arrow-${item.id}`}
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          transition={{ type: 'spring', damping: 20, stiffness: 260 }}
                          className="ml-4 sm:ml-6 inline-flex shrink-0 items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#CCFF00] text-[#111111] shadow-lg shadow-[#CCFF00]/20"
                        >
                          <ArrowUpRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.5]" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Right side tag & short description (subtle) */}
                  <div className="text-left md:text-right shrink-0 max-w-xs space-y-1">
                    <span
                      className={`text-xs font-mono uppercase tracking-widest block transition-colors ${
                        isActive ? 'text-[#CCFF00]' : 'text-neutral-600'
                      }`}
                    >
                      {item.tag}
                    </span>
                    <p
                      className={`text-xs leading-relaxed transition-colors ${
                        isActive ? 'text-neutral-300' : 'text-neutral-600'
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
