import React from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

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
      tagline: 'Awwwards-Caliber Art Direction & Design',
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
    <section className="py-28 lg:py-36 bg-ink text-white border-b border-white/10 relative overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              05 / METHODOLOGY & PROCESS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-white">
              The Architecture of{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                craftsmanship.
              </span>
            </h2>
            <p className="text-softGrey text-sm sm:text-base leading-relaxed">
              Every project follows an exacting five-stage methodology engineered to eliminate ambiguity, deliver on schedule, and guarantee world-class execution.
            </p>
          </div>

          <div className="text-xs font-mono text-softGrey">
            <span>Typical Project Sprint: <strong>3 &ndash; 6 Weeks</strong></span>
          </div>
        </div>

        {/* 5-Step Process Horizontal Stepper / Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((s, idx) => (
            <div
              key={s.step}
              className="p-6 rounded-sm bg-ink-subtle border border-white/10 hover:border-royal/60 transition-all duration-300 flex flex-col justify-between space-y-6 group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-white/10 font-mono text-xs">
                  <span className="text-royal font-bold">{s.step}</span>
                  <span className="text-softGrey text-[10px] uppercase">{s.duration}</span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-heading font-black text-2xl text-white uppercase tracking-tight group-hover:text-royal transition-colors">
                    {s.phase}
                  </h3>
                  <p className="text-xs font-mono text-softGrey-light font-medium">
                    {s.tagline}
                  </p>
                </div>

                <p className="text-xs text-softGrey leading-relaxed">
                  {s.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey block">
                  Key Deliverables:
                </span>
                <ul className="space-y-1.5">
                  {s.deliverables.map((deliv, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px] text-softGrey-light">
                      <span className="w-1 h-1 rounded-full bg-royal mt-1.5 shrink-0" />
                      <span>{deliv}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
