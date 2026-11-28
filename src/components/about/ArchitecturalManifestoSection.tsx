'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Code2, 
  Layout, 
  Compass, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Target, 
  CheckCircle2,
  Sparkles
} from 'lucide-react';

interface PlatformPillar {
  id: string;
  name: string;
  badge: string;
  badgeColor: string;
  themeBg: string;
  accentColor: string;
  icon: any;
  whenToChoose: string;
  idealFor: string;
  deliverables: string[];
  benchmark: string;
  link: string;
}

const PLATFORM_PILLARS: PlatformPillar[] = [
  {
    id: 'custom',
    name: 'Custom Next.js & Edge APIs',
    badge: 'Bespoke Computational Scale',
    badgeColor: 'bg-[#0000FF] text-white',
    themeBg: 'hover:border-[#0000FF]/40',
    accentColor: '#0000FF',
    icon: Code2,
    whenToChoose: 'When computational logic demands bespoke API routing, microservices, complex dashboards, and 100% full Git source code rights without platform limits.',
    idealFor: 'FinTech, Enterprise SaaS, AI Tools & Custom Portals',
    deliverables: ['Next.js 14 App Router + TS', 'Serverless Edge DB & Auth', '100% Git Repository Transfer'],
    benchmark: '100 / 100 Core Web Vitals',
    link: '/platform/custom',
  },
  {
    id: 'wix',
    name: 'Wix Studio Flagships',
    badge: 'Fluid Proportional Canvases',
    badgeColor: 'bg-[#CCFF00] text-[#151515]',
    themeBg: 'hover:border-[#CCFF00]/40',
    accentColor: '#CCFF00',
    icon: Layout,
    whenToChoose: 'When brand marketing velocity, fluid proportional typography, and 100% no-code team independence outweigh custom code maintenance.',
    idealFor: 'D2C Brands, Creative Flagships & High-Growth Media',
    deliverables: ['Fluid Responsive Breakpoints', 'Custom Velo Animations', 'Zero DevOps Maintenance'],
    benchmark: 'Sub-Second Global Edge',
    link: '/platform/wix',
  },
  {
    id: 'squarespace',
    name: 'Squarespace Monographs',
    badge: 'Editorial Typography & Grid',
    badgeColor: 'bg-[#FFFF00] text-[#151515]',
    themeBg: 'hover:border-[#FFFF00]/40',
    accentColor: '#FFFF00',
    icon: Compass,
    whenToChoose: 'When editorial elegance, timeless grid curation, and effortless client autonomy provide optimal business economics.',
    idealFor: 'Architects, Interior Studios, Fine Art & Monograph Portfolios',
    deliverables: ['Curated Fluid Typography', 'Integrated Billing & Forms', 'Zero Infrastructure Overhead'],
    benchmark: 'Zero Technical Debt',
    link: '/platform/squarespace',
  },
];

const CORE_PRINCIPLES = [
  {
    num: '01',
    title: '100% Client Ownership',
    desc: 'You own your code, domains, subscriptions, and databases unconditionally. Zero agency lock-in.',
  },
  {
    num: '02',
    title: 'Vendor-Neutral Honesty',
    desc: 'We recommend what maximizes your business ROI, never our personal developer convenience.',
  },
  {
    num: '03',
    title: 'Sub-Second Speed Benchmark',
    desc: 'Speed is a core brand deliverable. We benchmark every production site for 100/100 Core Web Vitals.',
  },
  {
    num: '04',
    title: 'Transparent Production',
    desc: 'Direct staging links, clear milestone sprints, recorded staff handoff training, and full governance.',
  },
];

export function ArchitecturalManifestoSection() {
  const [hoveredPillar, setHoveredPillar] = useState<string | null>('custom');

  return (
    <section className="py-24 sm:py-32 bg-[#FAF8F5] text-[#151515] relative overflow-hidden border-t border-[#EBE8E0]">
      
      {/* Background Architectural Grid Pattern */}
      <div className="absolute inset-0 bg-subtle-grid opacity-30 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20">
        
        {/* Section Header: The Vendor-Neutral Web Manifesto */}
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2DFD6] text-xs font-mono uppercase tracking-widest text-[#151515] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#0000FF]" />
            <span>The Vendor-Neutral Web Manifesto</span>
          </div>

          <h2 className="font-heading font-black text-3xl sm:text-5xl lg:text-6xl tracking-tight text-[#151515] leading-[1.1]">
            Why We Refuse to Be a &ldquo;Custom-Code-Only&rdquo; Agency
          </h2>

          <div className="space-y-4 text-base sm:text-lg text-[#555555] leading-relaxed">
            <p>
              In the agency world, there are two common traps: developers who insist that every business needs a $20,000 custom web application, and template shops that force rigid page builders onto companies requiring bespoke engineering.
            </p>
            <p>
              At <strong>MAULI WEB CO.</strong>, we reject both dogmas. We believe true client value comes from objective alignment: recommending custom Next.js code when computational complexity demands it, and recommending Wix Studio or Squarespace when visual flexibility, speed-to-market, and client autonomy offer superior economics.
            </p>
          </div>
        </div>

        {/* 1. Innovative 3-Platform Architecture Alignment Grid */}
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-[#E2DFD6] pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] font-semibold">
              Platform Selection Framework
            </span>
            <span className="text-xs font-mono text-[#8C8C8C]">
              Engineered For Objective ROI
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PLATFORM_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isSelected = hoveredPillar === pillar.id;

              return (
                <div
                  key={pillar.id}
                  onMouseEnter={() => setHoveredPillar(pillar.id)}
                  className={`p-8 rounded-3xl bg-white border transition-all duration-300 flex flex-col justify-between space-y-6 relative ${
                    isSelected
                      ? 'border-[#151515] shadow-xl -translate-y-1'
                      : 'border-[#E2DFD6] shadow-xs hover:border-[#151515]/40'
                  }`}
                >
                  <div className="space-y-5">
                    {/* Badge & Icon Header */}
                    <div className="flex items-center justify-between">
                      <span className={`text-[11px] font-mono font-bold uppercase tracking-wider px-3 py-1 rounded-full ${pillar.badgeColor}`}>
                        {pillar.badge}
                      </span>
                      <Icon className="w-5 h-5 text-[#8C8C8C]" />
                    </div>

                    <h3 className="font-heading font-black text-2xl text-[#151515]">
                      {pillar.name}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                      {pillar.whenToChoose}
                    </p>

                    {/* Target Audience */}
                    <div className="pt-2 border-t border-[#F0ECE1]">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#8C8C8C] block mb-1">
                        Best Fitted For:
                      </span>
                      <span className="text-xs font-bold text-[#151515]">
                        {pillar.idealFor}
                      </span>
                    </div>

                    {/* Deliverable Checkmarks */}
                    <ul className="space-y-2 pt-2">
                      {pillar.deliverables.map((item, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-xs text-[#444444]">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Benchmark & Link */}
                  <div className="pt-4 border-t border-[#F0ECE1] flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#8C8C8C] block">Benchmark</span>
                      <strong className="text-xs font-bold text-[#151515]">{pillar.benchmark}</strong>
                    </div>

                    <Link
                      href={pillar.link}
                      className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#151515] hover:text-[#0000FF] transition-colors group"
                    >
                      <span>Explore</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Innovative 4 Non-Negotiable Standards (Numbered Glass Telemetry Cards) */}
        <div className="space-y-6 pt-6">
          <div className="flex items-center justify-between border-b border-[#E2DFD6] pb-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] font-semibold">
              Core Operational Standards
            </span>
            <span className="text-xs font-mono text-emerald-600 font-bold">
              • Guaranteed On Every Engagement
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CORE_PRINCIPLES.map((cp, idx) => (
              <div
                key={idx}
                className="p-6 rounded-3xl bg-white border border-[#E2DFD6] shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between space-y-4 group"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#8C8C8C] group-hover:text-[#0000FF] transition-colors">
                    [{cp.num}]
                  </span>
                  <div className="w-2 h-2 rounded-full bg-emerald-500" />
                </div>

                <div className="space-y-1.5">
                  <strong className="font-heading font-bold text-base text-[#151515] block">
                    {cp.title}
                  </strong>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    {cp.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
