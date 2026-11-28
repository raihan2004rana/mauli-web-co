import React from 'react';
import { ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';

export const DevelopmentProcessSection = () => {
  const steps = [
    {
      step: '01',
      phase: 'Discover',
      duration: 'Week 01',
      desc: 'Deep-dive brand diagnosis, competitor analysis, and platform architecture alignment.',
    },
    {
      step: '02',
      phase: 'Define',
      duration: 'Week 01–02',
      desc: 'Information architecture, wireframes, and commercial user journey mapping.',
    },
    {
      step: '03',
      phase: 'Design',
      duration: 'Week 02–03',
      desc: 'Bespoke Figma art direction, responsive grids, and micro-interaction choreography.',
    },
    {
      step: '04',
      phase: 'Develop',
      duration: 'Week 03–05',
      desc: 'Clean engineering across Next.js 14, Wix Studio, or Squarespace with sub-second speed.',
    },
    {
      step: '05',
      phase: 'Deliver',
      duration: 'Week 05–06',
      desc: 'Quality assurance, DNS pointing, 100% IP transfer, and recorded video training.',
    },
  ];

  return (
    <section className="py-24 sm:py-32 bg-[#F5F0E8] text-deepBlack relative overflow-hidden border-b border-[#E8E1D5]">
      
      {/* Subtle Texture */}
      <div className="absolute inset-0 bg-subtle-grid opacity-50 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E1D5]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E1D5] text-deepBlack text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-royalBlue" />
              <span>Agile Workflow &bull; 01 to 05</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-deepBlack uppercase">
              Our 5-stage{' '}
              <span className="font-serif italic font-normal text-royalBlue lowercase text-5xl sm:text-7xl">
                process.
              </span>
            </h2>
            <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
              An exacting methodology designed to eliminate ambiguity and deliver on schedule.
            </p>
          </div>

          <div className="text-xs font-mono text-[#666666] px-4 py-2 rounded-full bg-white border border-[#E8E1D5] shadow-sm">
            <span>Sprint Velocity: <strong className="text-deepBlack">3 &ndash; 6 Weeks</strong></span>
          </div>
        </div>

        {/* 5-Step Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5">
          {steps.map((s, idx) => (
            <div
              key={s.step}
              className="p-7 rounded-3xl bg-white border border-[#E8E1D5] shadow-clean-card hover:shadow-clean-hover transition-all duration-300 flex flex-col justify-between space-y-6 group card-lift"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E8E1D5] font-mono text-xs">
                  <span className="w-8 h-8 rounded-full bg-vibrantYellow text-deepBlack font-black flex items-center justify-center text-xs shadow-sm">
                    {s.step}
                  </span>
                  <span className="text-[#888888] text-[10px] uppercase font-semibold">
                    {s.duration}
                  </span>
                </div>

                <div className="space-y-1">
                  <h3 className="font-heading font-black text-xl text-deepBlack group-hover:text-royalBlue transition-colors">
                    {s.phase}
                  </h3>
                  <p className="text-xs text-[#555555] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F5F0E8] flex items-center gap-1.5 text-[11px] font-bold text-deepBlack">
                <span>Phase {idx + 1}</span>
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
