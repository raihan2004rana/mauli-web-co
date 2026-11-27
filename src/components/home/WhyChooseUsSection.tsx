import React from 'react';
import { Shield, Target, Award, Users, CheckCircle, Zap } from 'lucide-react';

export const WhyChooseUsSection = () => {
  const reasons = [
    {
      title: 'Platform-Neutral Objectivity',
      description: 'We do not blindly force custom code onto clients who just need a Wix e-commerce store, nor do we push website builders onto startups requiring bespoke SaaS APIs. We recommend what truly serves your growth.',
      icon: Target,
    },
    {
      title: 'International Quality Standards',
      description: 'Serving visionary clients across North America, Europe, and Asia-Pacific. Every layout undergoes meticulous typography tuning, responsive stress-testing, and Core Web Vitals optimization.',
      icon: Award,
    },
    {
      title: '100% Client Ownership & Autonomy',
      description: 'You maintain 100% ownership of your domains, accounts, and source code. No vendor lock-in. We provide comprehensive handover documentation and screen recordings so your team feels in control.',
      icon: Shield,
    },
    {
      title: 'Conversion-Focused Architecture',
      description: 'A beautiful site that fails to convert is an expensive art piece. We design user journeys, friction-free inquiry flows, clear platform positioning, and persuasive value propositions from day one.',
      icon: Zap,
    },
  ];

  return (
    <section className="py-24 bg-navy text-white relative overflow-hidden">
      {/* Background subtleties */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-royal/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider border border-white/10">
            <span>The Agency Difference</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
            Why Visionary Brands Choose MAULI WEB CO.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            We blend senior engineering rigor with refined visual taste, ensuring your website commands authority in competitive international markets.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-sky/40 transition-all duration-300 flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-royal/30 border border-royal/40 flex items-center justify-center shrink-0 text-sky">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading font-bold text-xl text-white">
                    {reason.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    {reason.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
