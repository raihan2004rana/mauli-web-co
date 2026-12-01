'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { AboutContentConfig, INITIAL_SITE_CONTENT } from '@/lib/site-content';

interface OurExpertiseSectionProps {
  about?: AboutContentConfig;
}

export function OurExpertiseSection({
  about = INITIAL_SITE_CONTENT.about,
}: OurExpertiseSectionProps) {
  const [activeIndex, setActiveIndex] = useState<number>(1);
  const items =
    about.expertiseItems && about.expertiseItems.length > 0
      ? about.expertiseItems
      : INITIAL_SITE_CONTENT.about.expertiseItems;

  return (
    <section className="bg-[#111111] text-white py-24 sm:py-32 relative overflow-hidden transition-colors">
      
      {/* Background Architectural Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[500px] bg-[#CCFF00]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16 sm:space-y-20">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start border-b border-white/10 pb-12">
          <div className="md:col-span-3">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A3A3A3]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
              {about.expertiseSectionLabel}
            </span>
          </div>

          <div className="md:col-span-6 text-center md:text-left">
            <h2 className="font-heading font-black text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
              {about.expertiseTitle}
            </h2>
          </div>

          <div className="md:col-span-3 flex flex-col md:items-end text-left md:text-right space-y-3">
            <p className="text-xs text-[#A3A3A3] leading-relaxed max-w-xs">
              {about.expertiseSubtitle}
            </p>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#CCFF00] hover:bg-[#b8e600] text-[#111111] text-xs font-bold font-mono tracking-wide transition-all shadow-md group"
            >
              <span>{about.expertiseCtaText}</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>

        <div className="space-y-0">
          {items.map((item, idx) => {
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
                          className="overflow-hidden shrink-0 inline-flex items-center mr-3 sm:mr-6"
                        >
                          <div className="relative w-16 h-11 sm:w-28 sm:h-20 md:w-36 md:h-24 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl border border-white/20">
                            <img
                              src={item.image}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/10" />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Headline Typography */}
                    <span
                      className={`font-heading font-black text-3xl sm:text-5xl md:text-7xl lg:text-8xl xl:text-9xl tracking-tight transition-colors duration-300 ${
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
                          className="ml-3 sm:ml-6 inline-flex shrink-0 items-center justify-center w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#CCFF00] text-[#111111] shadow-lg shadow-[#CCFF00]/20"
                        >
                          <ArrowUpRight className="w-4 h-4 sm:w-6 sm:h-6 stroke-[2.5]" />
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
