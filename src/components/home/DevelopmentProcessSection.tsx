import React from 'react';
import { Search, Compass, LayoutTemplate, Terminal, CheckCircle2, Rocket } from 'lucide-react';

export const DevelopmentProcessSection = () => {
  const steps = [
    {
      step: '01',
      title: 'Discovery & Platform Audit',
      description: 'We unpack your audience, functionality needs, maintenance budget, and growth horizon to objectively select Custom Code, Wix Studio, or Squarespace.',
      icon: Search,
    },
    {
      step: '02',
      title: 'Art Direction & UX Architecture',
      description: 'We establish visual hierarchy, typography pairings, color systems, and high-fidelity wireframes that reflect your brand authority.',
      icon: LayoutTemplate,
    },
    {
      step: '03',
      title: 'Platform-Specific Development',
      description: 'Whether writing scalable Next.js and TypeScript or building dynamic Wix Studio collections and Fluid Engine layouts, we craft clean, accessible code.',
      icon: Terminal,
    },
    {
      step: '04',
      title: 'Testing, Quality & SEO Calibration',
      description: 'Rigorous cross-device testing across iOS, Android, macOS, and Windows. Metadata, sitemaps, Open Graph images, and speed optimization.',
      icon: CheckCircle2,
    },
    {
      step: '05',
      title: 'Handover & Growth Enablement',
      description: 'We record bespoke video walkthroughs so your team can easily update text, swap images, or add products without developer reliance.',
      icon: Rocket,
    },
  ];

  return (
    <section className="py-24 bg-lightBg border-b border-surfaceBorder/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-navy/10 text-navy text-xs font-bold uppercase tracking-wider">
            <span>Rigorous Methodology</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
            Our Development Process
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            A transparent, milestone-driven framework that eliminates guesswork, avoids delays, and ensures exceptional launch results.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {steps.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="relative bg-white rounded-2xl p-6 border border-surfaceBorder shadow-card flex flex-col justify-between hover:shadow-premium-hover transition-all duration-300"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-mono font-bold text-2xl text-royal/40">
                      {item.step}
                    </span>
                    <div className="w-9 h-9 rounded-lg bg-lightBg flex items-center justify-center text-navy">
                      <Icon className="w-4 h-4 text-royal" />
                    </div>
                  </div>

                  <h3 className="font-heading font-bold text-base text-navy mb-2">
                    {item.title}
                  </h3>

                  <p className="text-xs text-slate-500 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-400 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>Milestone Approved</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
