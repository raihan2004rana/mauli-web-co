'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Mauli Web Co. decide whether to use Custom Code, Wix, or Squarespace?',
      a: 'We evaluate four key criteria: functional complexity, required maintenance autonomy, launch timeline, and budget. If you need bespoke SaaS portals, multi-tenant databases, or unique computational logic, we engineer a Custom Next.js solution. If you need a flexible e-commerce store or booking platform your marketing team can update daily, Wix Studio is ideal. If you want a pristine visual portfolio or editorial presence with zero maintenance, Squarespace is unbeatable.',
    },
    {
      q: 'Do I own my website and domain completely after launch?',
      a: 'Yes, 100%. Upon final project handover, we transfer full administrative ownership of your Wix or Squarespace site, or deliver the full source code repository for Custom Next.js builds. We never hold your digital assets hostage.',
    },
    {
      q: 'Can we migrate between platforms in the future as our business grows?',
      a: 'Absolutely. Many of our clients start with a high-velocity Squarespace or Wix site to validate product-market fit, and later transition to custom Next.js applications when enterprise functionality is required. We design our content models with future migration flexibility in mind.',
    },
    {
      q: 'How long does a typical website development project take?',
      a: 'Squarespace projects typically take 2 to 3 weeks. Wix Studio e-commerce and booking platforms take 3 to 4 weeks. Custom-coded Next.js web applications generally take 4 to 8 weeks depending on database schemas, third-party integrations, and scope.',
    },
    {
      q: 'Do you provide ongoing support, training, and maintenance?',
      a: 'Yes. Every project includes comprehensive video training recorded specifically for your website. We also provide 30 days of post-launch warranty support, alongside optional monthly retainer plans for continuous design, SEO, and functional evolution.',
    },
    {
      q: 'How do payments and project milestones work?',
      a: 'Projects are structured around milestone deliverables: typically a 50% deposit upon contract initiation and platform discovery, and the remaining 50% upon successful completion, client sign-off, and handover.',
    },
  ];

  return (
    <section className="py-24 bg-white border-b border-surfaceBorder/60">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-base sm:text-lg">
            Everything you need to know about our platforms, process, and client relationships.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={cn(
                  'rounded-xl border transition-all duration-200 overflow-hidden',
                  isOpen
                    ? 'border-royal/30 bg-blue-50/20 shadow-sm'
                    : 'border-surfaceBorder bg-white hover:border-slate-300'
                )}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-navy">
                    {faq.q}
                  </span>
                  <ChevronDown
                    className={cn(
                      'w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200',
                      isOpen && 'rotate-180 text-royal'
                    )}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-sm sm:text-base text-slate-600 leading-relaxed border-t border-slate-100/60 mt-1">
                    <p className="pt-3">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
