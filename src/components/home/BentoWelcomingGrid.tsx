'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Mail,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Star,
} from 'lucide-react';
import { InteractiveColorDots } from './InteractiveColorDots';
import { BentoContentConfig, INITIAL_SITE_CONTENT, INITIAL_TESTIMONIALS } from '@/lib/site-content';
import { SiteSettings, Testimonial } from '@/lib/types';
import { DEFAULT_SITE_SETTINGS_CLIENT } from '@/lib/default-settings-client';

interface BentoWelcomingGridProps {
  bento?: BentoContentConfig;
  settings?: SiteSettings;
  testimonials?: Testimonial[];
}

export const BentoWelcomingGrid: React.FC<BentoWelcomingGridProps> = ({
  bento = INITIAL_SITE_CONTENT.bento,
  settings = DEFAULT_SITE_SETTINGS_CLIENT,
  testimonials: propTestimonials,
}) => {
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  const sourceTestimonials =
    propTestimonials && propTestimonials.length > 0
      ? propTestimonials
      : INITIAL_TESTIMONIALS;

  const activeList = sourceTestimonials.map((t) => ({
    quote: t.quote,
    author: t.clientName,
    role: t.companyName ? `${t.clientRole}, ${t.companyName}` : t.clientRole,
  }));

  const safeIdx = testimonialIndex % activeList.length;

  const handleNextTestimonial = () => {
    setTestimonialIndex((prev) => (prev + 1) % activeList.length);
  };

  const handlePrevTestimonial = () => {
    setTestimonialIndex((prev) => (prev - 1 + activeList.length) % activeList.length);
  };

  const currentTestimonial = activeList[safeIdx];

  const contactEmail = settings.contactEmail || 'contact@mauliweb.co';
  const socials = settings.socials || {};

  return (
    <section className="min-h-screen py-8 sm:py-12 lg:py-16 bg-white text-[#151515] overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Top Welcoming Context Ticker */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-2 pb-2 border-b border-[#EAE6DF]"
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-wider text-[#666666] font-semibold">
              {bento.tickerBrand}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-[#666666]">
            <Link href="/portfolio" className="hover:text-[#151515] transition-colors">Portfolio</Link>
            <span>&bull;</span>
            <Link href="/services" className="hover:text-[#151515] transition-colors">Services</Link>
            <span>&bull;</span>
            <Link href="/about" className="hover:text-[#151515] transition-colors">Studio</Link>
            <span>&bull;</span>
            <Link href="/contact" className="hover:text-[#0000FF] font-bold text-[#151515] transition-colors">Contact ↗</Link>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 items-stretch">
          
          {/* CARD 1 (LEFT TALL VERTICAL): BRAND IDENTITY & NAVIGATION HUB */}
          <motion.div 
            initial={{ opacity: 0, x: -120 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.1 }}
            className="md:col-span-2 lg:col-span-3 rounded-[32px] bg-[#181B1F] text-white p-6 sm:p-7 lg:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group min-h-[420px] lg:min-h-[460px] border border-white/5"
          >
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-[#CCFF00] text-[#181B1F] flex items-center justify-center font-heading font-black text-xl shadow-lg">
                  M
                </div>
                <div>
                  <h2 className="font-heading font-black text-xl tracking-tight leading-none text-white uppercase">
                    {bento.brandTitle}
                  </h2>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 block mt-0.5">
                    {bento.brandSubtitle}
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-4 border-t border-white/10 text-xs font-mono">
                <span className="text-[#CCFF00] uppercase font-bold tracking-wider block text-[10px]">
                  Core Platform Hubs:
                </span>
                <div className="space-y-2">
                  <Link
                    href="/platform/custom"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" />
                      <span>01 / Custom Next.js</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#60A5FA]" />
                  </Link>
                  <Link
                    href="/platform/wix"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00]" />
                      <span>02 / Wix Studio</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#CCFF00]" />
                  </Link>
                  <Link
                    href="/platform/squarespace"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFFF00]" />
                      <span>03 / Squarespace 7.1</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#FFFF00]" />
                  </Link>
                  <Link
                    href="/platform/seo"
                    className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 text-white/90 hover:text-white transition-all text-xs"
                  >
                    <span className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#A78BFA]" />
                      <span>04 / SEO & Speed</span>
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#A78BFA]" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Interactive Color Particles Playground */}
            <div className="relative z-10 my-1">
              <InteractiveColorDots />
            </div>

            {/* Bottom Watermark & Status */}
            <div className="relative z-10 pt-4 border-t border-white/10 space-y-2">
              <span className="text-[10px] font-mono text-neutral-400 block uppercase">
                {bento.studioLabel}
              </span>
              <p className="text-xs text-neutral-300 leading-relaxed font-sans">
                {bento.studioTagline}
              </p>
            </div>

            <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-white/5 pointer-events-none group-hover:scale-110 transition-transform duration-700" />
          </motion.div>

          {/* CENTER TOP / RIGHT TOP GRID */}
          <div className="md:col-span-2 lg:col-span-9 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-9 gap-5 items-stretch">
            
            {/* CARD 2 (CENTER TOP): CUSTOM DESIGN & NEXT.JS */}
            <motion.div
              initial={{ opacity: 0, y: -100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.18 }}
              className="md:col-span-1 lg:col-span-5"
            >
              <Link
                href="/platform/custom"
                className="h-full rounded-[32px] bg-[#0000FF] text-white p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-[300px] block"
              >
                <div className="absolute inset-0 bg-subtle-grid opacity-20 pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/20 text-white font-bold border border-white/20">
                      {bento.customCard.badge}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#0000FF] group-hover:scale-110 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white leading-tight">
                    {bento.customCard.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed max-w-sm">
                    {bento.customCard.description}
                  </p>
                </div>

                <div className="relative z-10 pt-6 border-t border-white/20 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-blue-200 uppercase block">
                      {bento.customCard.priceLabel}
                    </span>
                    <span className="text-lg font-heading font-black text-white">
                      {bento.customCard.priceValue}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                    <span>{bento.customCard.ctaText}</span>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* CARD 3 (TOP RIGHT): HELLO STUDIO BIO CARD */}
            <motion.div
              initial={{ opacity: 0, x: 100, y: -70 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.25 }}
              className="md:col-span-1 lg:col-span-4 rounded-[32px] bg-white text-[#151515] p-6 sm:p-7 lg:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden border border-[#EAE6DF]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-3xl font-heading font-black text-[#151515] flex items-center gap-1.5">
                    <span>{bento.helloTitle}</span>
                    <span className="inline-block animate-wave">👋</span>
                  </h3>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                </div>

                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {bento.helloBio}
                </p>
              </div>

              <div className="pt-6 border-t border-[#EAE6DF] flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#8C8C8C] uppercase">
                  {bento.helloAvailability}
                </span>
                <Link
                  href="/contact"
                  className="text-xs font-heading font-black text-[#151515] hover:text-[#0000FF] uppercase tracking-wider flex items-center gap-1 transition-colors"
                >
                  <span>{bento.helloCtaText}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </motion.div>

            {/* CARD 4 (MIDDLE LEFT): SOCIAL & DIRECT CONNECT ICONS */}
            <motion.div
              initial={{ opacity: 0, x: -90, y: 40 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.3 }}
              className="md:col-span-1 lg:col-span-3 rounded-[32px] bg-white text-[#151515] p-6 flex flex-col justify-between shadow-sm border border-[#EAE6DF]"
            >
              <span className="text-[10px] font-mono uppercase tracking-widest text-[#8C8C8C] block mb-3 font-bold">
                Direct Channels:
              </span>
              
              <div className="grid grid-cols-3 gap-3">
                <a
                  href={`mailto:${contactEmail}`}
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title={`Email ${contactEmail}`}
                >
                  <Mail className="w-4 h-4" />
                </a>
                <a
                  href={socials.twitter || 'https://x.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="Twitter / X"
                >
                  <Twitter className="w-4 h-4" />
                </a>
                <a
                  href={socials.instagram || 'https://instagram.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={socials.linkedin || 'https://linkedin.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={socials.github || 'https://github.com'}
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-2xl bg-[#F4F2EE] hover:bg-[#151515] hover:text-white transition-all flex items-center justify-center text-[#151515]"
                  title="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <Link
                  href="/platform/custom#platform-schedule"
                  className="p-3 rounded-2xl bg-[#CCFF00] hover:bg-[#b8e600] text-[#151515] transition-all flex items-center justify-center font-bold"
                  title="Book Consultation Call"
                >
                  <Calendar className="w-4 h-4" />
                </Link>
              </div>

              <div className="pt-4 mt-4 border-t border-[#EAE6DF] text-[10px] font-mono text-[#8C8C8C] flex items-center justify-between">
                <span>Direct Access</span>
                <span className="font-bold text-[#151515]">{bento.directReplyBadge}</span>
              </div>
            </motion.div>

            {/* CARD 5 (MIDDLE RIGHT TALL): WIX STUDIO */}
            <motion.div
              initial={{ opacity: 0, x: 120 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.32 }}
              className="md:col-span-1 lg:col-span-6"
            >
              <Link
                href="/platform/wix"
                className="h-full rounded-[32px] bg-[#CCFF00] text-[#151515] p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-[340px] block"
              >
                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#151515] text-[#CCFF00] font-bold">
                      {bento.wixCard.badge}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#151515] flex items-center justify-center text-[#CCFF00] group-hover:scale-110 transition-all">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>

                  <h3 className="text-3xl sm:text-4xl font-heading font-black tracking-tight text-[#151515] leading-tight">
                    {bento.wixCard.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#222222] leading-relaxed max-w-sm">
                    {bento.wixCard.description}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#151515] hover:bg-black text-[#CCFF00] font-heading font-bold text-xs uppercase tracking-wider transition-all shadow-md">
                      <span>{bento.wixCard.ctaText}</span>
                    </span>
                  </div>
                </div>

                <div className="relative z-10 pt-8 border-t border-black/10 flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono text-[#444444] uppercase block">
                      {bento.wixCard.priceLabel}
                    </span>
                    <span className="text-xl font-heading font-black text-[#151515]">
                      {bento.wixCard.priceValue}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[#222222] font-semibold">
                    {bento.wixCard.metaText}
                  </div>
                </div>

                <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-tr from-[#b8e600] to-[#a3cc00] opacity-40 blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
              </Link>
            </motion.div>

          </div>

          {/* CARD 6: SQUARESPACE 7.1 (CANARY YELLOW #FFFF00!) */}
          <motion.div
            initial={{ opacity: 0, x: -100, y: 100 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.38 }}
            className="md:col-span-1 lg:col-span-4"
          >
            <Link
              href="/platform/squarespace"
              className="h-full rounded-[32px] bg-[#FFFF00] text-[#151515] p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-[280px] block"
            >
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-[#151515] text-[#FFFF00] font-bold">
                    {bento.squarespaceCard.badge}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#151515] flex items-center justify-center text-[#FFFF00] group-hover:scale-110 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-[#151515] leading-tight">
                  {bento.squarespaceCard.title}
                </h3>

                <p className="text-xs text-[#333333] leading-relaxed">
                  {bento.squarespaceCard.description}
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-black/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#555555] uppercase block">
                    {bento.squarespaceCard.priceLabel}
                  </span>
                  <span className="text-lg font-heading font-black text-[#151515]">
                    {bento.squarespaceCard.priceValue}
                  </span>
                </div>
                <div className="text-xs font-bold text-[#151515] group-hover:translate-x-1 transition-transform">
                  <span>{bento.squarespaceCard.ctaText}</span>
                </div>
              </div>

              <div className="absolute -bottom-16 -right-16 w-56 h-56 rounded-full bg-gradient-to-tr from-[#FFEE00] to-[#E6E600] opacity-50 blur-2xl group-hover:scale-125 transition-transform duration-700 pointer-events-none" />
            </Link>
          </motion.div>

          {/* CARD 7: SEO, SPEED & DIGITAL GROWTH */}
          <motion.div
            initial={{ opacity: 0, y: 120 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.44 }}
            className="md:col-span-1 lg:col-span-4"
          >
            <Link
              href="/platform/seo"
              className="h-full rounded-[32px] bg-[#181B1F] text-white p-7 sm:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden group hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 min-h-[280px] block border border-white/5"
            >
              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-[#FFFF00] font-bold border border-white/15">
                    {bento.seoCard.badge}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-[#FFFF00] group-hover:bg-[#FFFF00] group-hover:text-black group-hover:scale-110 transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-heading font-black tracking-tight text-white leading-tight">
                  {bento.seoCard.title}
                </h3>

                <p className="text-xs text-neutral-300 leading-relaxed">
                  {bento.seoCard.description}
                </p>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-neutral-400 uppercase block">
                    {bento.seoCard.priceLabel}
                  </span>
                  <span className="text-lg font-heading font-black text-[#FFFF00]">
                    {bento.seoCard.priceValue}
                  </span>
                </div>
                <div className="text-xs font-bold text-white group-hover:translate-x-1 transition-transform">
                  <span>{bento.seoCard.ctaText}</span>
                </div>
              </div>
            </Link>
          </motion.div>

          {/* CARD 8: CLIENT TESTIMONIALS CAROUSEL (Connected Live to Testimonials CMS) */}
          <motion.div
            initial={{ opacity: 0, x: 100, y: 100 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ type: 'spring', damping: 20, stiffness: 65, delay: 0.5 }}
            className="md:col-span-2 lg:col-span-4 rounded-[32px] bg-white text-[#151515] p-6 sm:p-7 lg:p-8 flex flex-col justify-between shadow-sm relative overflow-hidden min-h-[260px] lg:min-h-[280px] border border-[#EAE6DF]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-heading font-black text-xl text-[#151515]">
                  Testimonials
                </h4>
                
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={handlePrevTestimonial}
                    className="p-1.5 rounded-full hover:bg-[#F4F2EE] text-[#151515] transition-colors"
                    title="Previous Testimonial"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={handleNextTestimonial}
                    className="p-1.5 rounded-full hover:bg-[#F4F2EE] text-[#151515] transition-colors"
                    title="Next Testimonial"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex text-amber-400 text-xs gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>

              <blockquote className="text-xs sm:text-sm text-[#444444] leading-relaxed italic min-h-[64px]">
                &ldquo;{currentTestimonial.quote}&rdquo;
              </blockquote>
            </div>

            <div className="pt-4 border-t border-[#EAE6DF] flex items-center justify-between">
              <div>
                <strong className="text-xs text-[#151515] block font-heading font-bold">
                  {currentTestimonial.author}
                </strong>
                <span className="text-[11px] text-[#8C8C8C] block">
                  {currentTestimonial.role}
                </span>
              </div>

              <Link
                href="/contact"
                className="text-xs font-mono font-bold text-[#0000FF] hover:underline"
              >
                Schedule &rarr;
              </Link>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
