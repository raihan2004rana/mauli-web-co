import React from 'react';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';

export const DevelopmentProcessSection = () => {
  const steps = [
    {
      step: '01',
      phase: 'Discover',
      tagline: 'Strategic Brand & Commercial Diagnosis',
      duration: 'Week 01',
      description:
        'We deep-dive into your business model, international target audience, competitive landscape, and technical requirements before touching a single wireframe.',
      deliverables: ['Brand aesthetic audit', 'Platform suitability matrix', 'Technical architecture brief'],
    },
    {
      step: '02',
      phase: 'Define',
      tagline: 'Information Architecture & Content Systems',
      duration: 'Week 01-02',
      description:
        'We establish the site hierarchy, user journeys, content outline, and wireframe prototypes ensuring every interaction has an undeniable commercial objective.',
      deliverables: ['Interactive wireframes', 'Content architecture map', 'Scope of work alignment'],
    },
    {
      step: '03',
      phase: 'Design',
      tagline: 'High-Caliber Art Direction & Design',
      duration: 'Week 02-03',
      description:
        'We craft high-fidelity visual concepts, bespoke typography hierarchies, color palettes, and micro-interaction states that make your brand stand out globally.',
      deliverables: ['Figma design systems', 'Responsive desktop/mobile layouts', 'Motion design choreography'],
    },
    {
      step: '04',
      phase: 'Develop',
      tagline: 'Precision Platform Engineering',
      duration: 'Week 03-05',
      description:
        'We engineer your site cleanly across Next.js 14 App Router, Wix Studio, or Squarespace Fluid Engine with pixel-accuracy, sub-second load times, and SEO hygiene.',
      deliverables: ['Clean semantic code / CMS collections', 'API & payment gateway integrations', 'Core Web Vitals calibration'],
    },
    {
      step: '05',
      phase: 'Deliver',
      tagline: 'Quality Assurance & Full Sovereignty Transfer',
      duration: 'Week 05-06',
      description:
        'Rigorous cross-browser stress testing, DNS pointing, domain setup, and recorded personalized video walkthrough sessions so your team has total governance.',
      deliverables: ['100% IP & Git transfer', 'Full staff video walkthrough', '30-day post-launch warranty'],
    },
  ];

  return (
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] relative overflow-hidden">
      
      {/* Subtle Sand Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#E8E4DA]">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Methodology &amp; Production Lifecycle</span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0D0D0D]">
              The Architecture of{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                craftsmanship.
              </span>
            </h2>
            <p className="text-[#525252] text-base leading-relaxed">
              Every project follows an exacting five-stage methodology engineered to eliminate ambiguity, deliver on schedule, and guarantee world-class execution.
            </p>
          </div>

          <div className="text-xs font-mono text-[#666666] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E8E4DA]">
            <span>Typical Sprint: <strong className="text-[#0D0D0D]">3 &ndash; 6 Weeks</strong></span>
          </div>
        </div>

        {/* 5-Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {steps.map((s) => (
            <div
              key={s.step}
              className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] hover:border-[#0D0D0D]/30 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-clean-card group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8E4DA] font-mono text-xs">
                  <span className="font-bold text-[#0D0D0D] text-sm">{s.step}</span>
                  <span className="text-[#8C8C8C] text-[10px] uppercase font-semibold">{s.duration}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-heading font-extrabold text-xl text-[#0D0D0D]">
                    {s.phase}
                  </h3>
                  <p className="text-xs text-[#666666] font-medium leading-snug">
                    {s.tagline}
                  </p>
                </div>

                <p className="text-xs text-[#525252] leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#F3EFE6] space-y-1.5">
                {s.deliverables.map((deliv, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-[11px] text-[#666666]">
                    <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
