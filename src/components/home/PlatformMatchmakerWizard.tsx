'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, CheckCircle2, RotateCcw, Zap, Layers, Palette, Code2, ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PlatformMatchmakerWizard = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<{ goal?: string; editing?: string; speed?: string }>({});

  const questions = [
    {
      id: 'goal',
      title: 'What is the primary objective of your new website?',
      subtitle: 'Select the primary functionality your business requires.',
      options: [
        {
          key: 'custom',
          label: 'SaaS Platform, Client Portal or Custom Database',
          desc: 'Needs user login, proprietary computation, API integrations, and scalable data models.',
          icon: Code2,
          color: 'text-royal bg-royal/10 border-royal/30',
        },
        {
          key: 'wix',
          label: 'Brand Flagship, E-Commerce, or Booking Portal',
          desc: 'High visual prestige with interactive collections, shop checkout, or appointment funnels.',
          icon: Layers,
          color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
        },
        {
          key: 'squarespace',
          label: 'Editorial Monograph or Luxury Architecture Showcase',
          desc: 'Pristine typography, full-bleed imagery, zero security maintenance, and fast launch.',
          icon: Palette,
          color: 'text-sky bg-sky/10 border-sky/30',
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
          color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
        },
        {
          key: 'squarespace',
          label: 'Minimal Changes & Effortless Clean Layouts',
          desc: 'Simple blog posts, project updates, and text tweaks with zero risk of breaking layout grids.',
          icon: Palette,
          color: 'text-sky bg-sky/10 border-sky/30',
        },
        {
          key: 'custom',
          label: 'Developers / Headless CMS / Git Workflows',
          desc: 'Code-driven deployments, strict staging pipelines, and complete source code ownership.',
          icon: Code2,
          color: 'text-royal bg-royal/10 border-royal/30',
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
          color: 'text-sky bg-sky/10 border-sky/30',
        },
        {
          key: 'wix',
          label: 'Balanced Sprint (2 – 4 Weeks) with Rich Interactions',
          desc: 'Fluid responsive design with custom animations, CMS collections, and built-in commerce.',
          icon: Layers,
          color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/30',
        },
        {
          key: 'custom',
          label: 'Full Engineering Lifecycle (4 – 8 Weeks)',
          desc: 'Comprehensive Next.js 14 App Router full-stack build with database schemas and APIs.',
          icon: Code2,
          color: 'text-royal bg-royal/10 border-royal/30',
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
      color: 'border-blue-500 bg-blue-500/10 text-blue-400',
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
      color: 'border-emerald-500 bg-emerald-500/10 text-emerald-400',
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
      color: 'border-purple-500 bg-purple-500/10 text-purple-400',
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
    <div className="py-20 px-6 sm:px-10 lg:px-12 bg-ink text-white border-b border-white/10 relative overflow-hidden">
      
      {/* Background Accent Gradients */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-royal/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Header */}
      <div className="max-w-4xl mx-auto text-center space-y-4 mb-14 relative z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-royal/30 bg-royal/10 text-royal text-xs font-mono uppercase tracking-widest">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Interactive Architectural Diagnostic &bull; 30 Seconds</span>
        </div>
        <h2 className="font-heading font-black text-3xl sm:text-5xl tracking-tight uppercase">
          Which Platform Is Right For Your Business?
        </h2>
        <p className="text-softGrey text-sm sm:text-base max-w-2xl mx-auto">
          We don&apos;t guess. Answer 3 quick strategic questions to receive our objective platform recommendation and instant package pricing.
        </p>

        {/* Step Progress Dots */}
        <div className="flex items-center justify-center gap-2 pt-4">
          {[0, 1, 2].map((step) => (
            <div
              key={step}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                currentStep === step
                  ? 'w-8 bg-royal'
                  : currentStep > step
                  ? 'w-4 bg-emerald-500'
                  : 'w-4 bg-white/20'
              )}
            />
          ))}
        </div>
      </div>

      {/* Question Steps 0, 1, 2 */}
      {currentStep < questions.length && (
        <div className="max-w-4xl mx-auto relative z-10 space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest text-softGrey">
              Step {currentStep + 1} of {questions.length}
            </span>
            <h3 className="font-heading font-black text-2xl sm:text-3xl text-white">
              {questions[currentStep].title}
            </h3>
            <p className="text-xs text-softGrey-light font-mono">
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
                  className="p-6 rounded-sm bg-ink-subtle border border-white/10 hover:border-royal text-left transition-all duration-300 hover:-translate-y-1 group flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className={cn('w-10 h-10 rounded-sm border flex items-center justify-center transition-colors', opt.color)}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="font-heading font-bold text-base text-white group-hover:text-royal transition-colors">
                      {opt.label}
                    </h4>
                    <p className="text-xs text-softGrey leading-relaxed">
                      {opt.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-softGrey group-hover:text-royal pt-2 border-t border-white/5">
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
          <div className="p-8 sm:p-10 rounded-sm bg-ink-subtle border border-royal/40 shadow-glow-royal space-y-8">
            
            {/* Header Badge */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
              <div className="space-y-1">
                <span className="text-[10px] font-mono uppercase tracking-widest text-emerald-400 font-bold block">
                  &bull; Diagnostic Complete &bull; Recommendation Engine
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-4xl text-white uppercase tracking-tight">
                  {rec.platform}
                </h3>
              </div>
              <span className={cn('text-xs font-mono font-bold uppercase px-3 py-1 rounded-sm border', rec.color)}>
                {rec.badge}
              </span>
            </div>

            {/* Platform Tagline & Description */}
            <div className="space-y-3">
              <h4 className="font-heading font-bold text-lg text-white">
                {rec.tagline}
              </h4>
              <p className="text-sm text-softGrey leading-relaxed">
                {rec.description}
              </p>
            </div>

            {/* Highlights Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-4 border-y border-white/10 text-xs">
              {rec.highlights.map((h, i) => (
                <div key={i} className="flex items-start gap-2 text-softGrey-light">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <span>{h}</span>
                </div>
              ))}
            </div>

            {/* Direct Purchase Call To Action */}
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-sm bg-white/5 border border-white/10">
                <div>
                  <span className="text-[10px] font-mono uppercase text-softGrey block">Starting Investment</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-black text-2xl text-white">{rec.price}</span>
                    <span className="text-xs font-mono text-softGrey">&bull; {rec.timeline} Delivery</span>
                  </div>
                </div>
                <span className="text-xs text-emerald-400 font-mono font-bold">
                  Direct Purchase Eligible
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/services/${rec.slug}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-sm bg-royal hover:bg-royal-hover text-white text-xs font-heading font-black uppercase tracking-wider shadow-glow-royal transition-all duration-300"
                >
                  <span>Purchase Package Directly</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-sm bg-white/10 hover:bg-white/20 text-white text-xs font-heading font-bold uppercase tracking-wider border border-white/10 transition-colors"
                >
                  <span>Request Custom Consultation</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => { setCurrentStep(0); setAnswers({}); }}
                className="w-full text-center text-xs text-slate-400 hover:text-white font-mono flex items-center justify-center gap-1.5 transition-colors pt-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Assessment</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default PlatformMatchmakerWizard;
