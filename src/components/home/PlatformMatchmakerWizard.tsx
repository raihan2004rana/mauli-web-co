'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, Layers, Palette, Code2, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PlatformMatchmakerWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ goal?: string; editing?: string; speed?: string }>({});

  const questions = [
    {
      id: 'goal',
      title: 'What is the primary objective of your new website?',
      subtitle: 'Select the primary capability your business requires.',
      options: [
        {
          key: 'custom',
          label: 'SaaS Platform, Client Portal or Custom Database',
          desc: 'Needs user login, proprietary computation, API integrations, and scalable data models.',
          icon: Code2,
          tag: 'High Complexity',
        },
        {
          key: 'wix',
          label: 'Brand Flagship, E-Commerce, or Booking Portal',
          desc: 'High visual prestige with interactive collections, shop checkout, or appointment funnels.',
          icon: Layers,
          tag: 'High Agility',
        },
        {
          key: 'squarespace',
          label: 'Editorial Monograph or Luxury Architecture Showcase',
          desc: 'Pristine typography, full-bleed imagery, zero security maintenance, and fast launch.',
          icon: Palette,
          tag: 'Editorial Clean',
        },
      ],
    },
    {
      id: 'editing',
      title: 'How will your team manage and update content post-launch?',
      subtitle: 'Be honest about your internal technical resources.',
      options: [
        {
          key: 'wix',
          label: 'Marketing / Non-Technical Team Needs Complete Autonomy',
          desc: 'Visual drag-and-drop editing where non-coders can create pages and swap copy in seconds.',
          icon: Layers,
          tag: 'Zero-Code',
        },
        {
          key: 'squarespace',
          label: 'Minimal Changes & Effortless Clean Layouts',
          desc: 'Simple blog posts, project updates, and text tweaks with zero risk of breaking layout grids.',
          icon: Palette,
          tag: 'Curated Simplicity',
        },
        {
          key: 'custom',
          label: 'Developers / Headless CMS / Git Workflows',
          desc: 'Code-driven deployments, strict staging pipelines, and complete source code ownership.',
          icon: Code2,
          tag: 'Full Engineering',
        },
      ],
    },
    {
      id: 'speed',
      title: 'What is your timeline and technical priority?',
      subtitle: 'Choose what matters most to your launch strategy.',
      options: [
        {
          key: 'squarespace',
          label: 'Rapid Launch (2 – 3 Weeks) & Zero Server Ops',
          desc: 'Fully managed hosting with zero plugin updates, security patches, or server maintenance.',
          icon: Palette,
          tag: 'Fastest Launch',
        },
        {
          key: 'wix',
          label: 'Balanced Sprint (2 – 4 Weeks) with Rich Interactions',
          desc: 'Fluid responsive design with custom animations, CMS collections, and built-in commerce.',
          icon: Layers,
          tag: 'High Design',
        },
        {
          key: 'custom',
          label: 'Full Engineering Lifecycle (4 – 8 Weeks)',
          desc: 'Comprehensive Next.js 14 App Router full-stack build with database schemas and APIs.',
          icon: Code2,
          tag: 'Enterprise Scalable',
        },
      ],
    },
  ];

  const handleSelect = (key: string) => {
    const questionId = questions[currentStep].id as 'goal' | 'editing' | 'speed';
    const updated = { ...answers, [questionId]: key };
    setAnswers(updated);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setCurrentStep(questions.length); // Results view
    }
  };

  // Calculate winner
  const scores = { custom: 0, wix: 0, squarespace: 0 };
  if (answers.goal) scores[answers.goal as keyof typeof scores] += 2;
  if (answers.editing) scores[answers.editing as keyof typeof scores] += 1.5;
  if (answers.speed) scores[answers.speed as keyof typeof scores] += 1;

  let recommended = 'wix';
  let maxScore = scores.wix;
  if (scores.custom > maxScore) {
    recommended = 'custom';
    maxScore = scores.custom;
  }
  if (scores.squarespace > maxScore) {
    recommended = 'squarespace';
  }

  const recommendations = {
    custom: {
      platform: 'Custom Next.js & TypeScript',
      tagline: 'Enterprise Computational Power & Scalable Architecture',
      slug: 'custom-web-application',
      price: '$2,200 USD',
      timeline: '14 – 21 Days',
      badge: 'Full-Stack Scalability',
      description:
        'Your requirements demand proprietary computational logic, authenticated database models, and bespoke APIs. A custom Next.js 14 App Router platform with MongoDB gives you 100% intellectual property ownership, millisecond latency, and unconstrained scalability.',
      highlights: [
        'Full source code transfer to your private GitHub repo',
        'Native MongoDB schema architecture & role permissions',
        'Sub-second Core Web Vitals & edge rendering',
        'Custom Stripe checkout and third-party API wiring',
      ],
    },
    wix: {
      platform: 'Wix Studio Interactive Portal',
      tagline: 'Visual Brand Prestige & Complete Marketing Independence',
      slug: 'wix-business-website',
      price: '$1,100 USD',
      timeline: '7 – 10 Days',
      badge: 'Marketing Agility',
      description:
        'Your business requires world-class responsive aesthetics, rapid time-to-market, and total freedom for marketing teams to update content without waiting on developers. Wix Studio provides bespoke fluid grid animations and powerful CMS collections.',
      highlights: [
        'Zero code required for daily marketing updates',
        'Fluid proportional canvas across desktop, tablet, and mobile',
        'Dynamic CMS collections for services, blogs & portfolios',
        'Built-in commerce, bookings & consultation calendars',
      ],
    },
    squarespace: {
      platform: 'Squarespace 7.1 Editorial Monograph',
      tagline: 'Spatial Elegance, Curated Typography & Zero Maintenance',
      slug: 'squarespace-portfolio-website',
      price: '$950 USD',
      timeline: '5 – 7 Days',
      badge: 'Editorial Standard',
      description:
        'Your brand image relies on exquisite typography, expansive negative space, and architectural restraint. Squarespace 7.1 Fluid Engine offers the world\'s most dependable, zero-maintenance platform with automatic security and global CDN hosting.',
      highlights: [
        'Zero security patches, zero plugin conflicts, zero hosting worries',
        'Award-worthy editorial typography and grid discipline',
        'Curated full-bleed portfolio collections with lightbox zoom',
        'Seamless contact capture and consultation booking',
      ],
    },
  };

  const rec = recommendations[recommended as keyof typeof recommendations];

  return (
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] relative overflow-hidden">
      
      {/* Subtle Sand Ambient Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#E8E4DA] bg-[#FFFFFF] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
          <span>Platform Diagnostic Engine &bull; 30 Seconds</span>
        </div>
        <h2 className="font-heading font-black text-3xl sm:text-5xl tracking-tight text-[#0D0D0D]">
          Which Platform Is Right For Your Business?
        </h2>
        <p className="text-[#666666] text-base max-w-2xl mx-auto leading-relaxed">
          We don&apos;t guess. Answer 3 quick strategic questions to receive our objective platform recommendation and instant package pricing.
        </p>

        {/* Step Progress Indicators */}
        <div className="flex items-center justify-center gap-2 pt-2">
          {[0, 1, 2].map((step) => (
            <div
              key={step}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                currentStep === step
                  ? 'w-10 bg-[#0D0D0D]'
                  : currentStep > step
                  ? 'w-5 bg-emerald-600'
                  : 'w-5 bg-[#E8E4DA]'
              )}
            />
          ))}
        </div>
      </div>

      {/* Question Steps 0, 1, 2 */}
      {currentStep < questions.length && (
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          <div className="text-center space-y-1.5">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C]">
              Step {currentStep + 1} of {questions.length}
            </span>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0D0D0D]">
              {questions[currentStep].title}
            </h3>
            <p className="text-xs text-[#666666] font-mono">
              {questions[currentStep].subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {questions[currentStep].options.map((opt) => {
              const Icon = opt.icon;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => handleSelect(opt.key)}
                  className="p-7 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] hover:border-[#0D0D0D]/40 text-left transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between space-y-5 shadow-clean-card hover:shadow-clean-hover"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-11 h-11 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DA] flex items-center justify-center text-[#0D0D0D] group-hover:bg-[#0D0D0D] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E8E4DA] text-[#666666]">
                        {opt.tag}
                      </span>
                    </div>

                    <h4 className="font-heading font-bold text-lg text-[#0D0D0D] group-hover:text-black transition-colors leading-snug">
                      {opt.label}
                    </h4>
                    <p className="text-xs text-[#666666] leading-relaxed">
                      {opt.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-semibold text-[#0D0D0D] pt-3 border-t border-[#F3EFE6] group-hover:underline underline-offset-4">
                    <span>Select this path</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Result Card: Step 3 */}
      {currentStep === questions.length && (
        <div className="max-w-3xl mx-auto relative z-10 animate-fade-in">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card space-y-8">
            
            {/* Header Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#E8E4DA]">
              <div className="space-y-1">
                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-700 font-bold block">
                  &bull; Diagnostic Complete &bull; Recommendation
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-4xl text-[#0D0D0D] uppercase tracking-tight">
                  {rec.platform}
                </h3>
              </div>
              <span className="text-xs font-mono font-bold uppercase px-3.5 py-1.5 rounded-full bg-[#FAF8F5] border border-[#E8E4DA] text-[#0D0D0D]">
                {rec.badge}
              </span>
            </div>

            {/* Platform Tagline & Description */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-xl text-[#0D0D0D]">
                {rec.tagline}
              </h4>
              <p className="text-sm text-[#525252] leading-relaxed">
                {rec.description}
              </p>
            </div>

            {/* Highlights Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 py-5 border-y border-[#E8E4DA] text-xs">
              {rec.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2.5 text-[#525252]">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Direct Purchase Call To Action */}
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-[#FAF8F5] border border-[#E8E4DA]">
                <div>
                  <span className="text-[10px] font-mono uppercase text-[#666666] block">Starting Investment</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-black text-2xl sm:text-3xl text-[#0D0D0D]">{rec.price}</span>
                    <span className="text-xs font-mono text-[#666666]">&bull; {rec.timeline} Delivery</span>
                  </div>
                </div>
                <span className="text-xs text-emerald-700 font-mono font-semibold px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200">
                  Direct Purchase Eligible
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/services/${rec.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white text-xs font-heading font-bold uppercase tracking-wider shadow-sm transition-all duration-200"
                >
                  <span>Purchase Package Directly</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-[#FFFFFF] hover:bg-[#FAF8F5] text-[#0D0D0D] text-xs font-heading font-bold uppercase tracking-wider border border-[#E8E4DA] transition-colors"
                >
                  <span>Request Custom Consultation</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => { setCurrentStep(0); setAnswers({}); }}
                className="w-full text-center text-xs text-[#8C8C8C] hover:text-[#0D0D0D] font-mono flex items-center justify-center gap-1.5 transition-colors pt-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Assessment</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};

export default PlatformMatchmakerWizard;
