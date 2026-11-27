'use client';

import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

export const FaqSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does Mauli Web Co. decide whether to recommend Custom Next.js, Wix, or Squarespace?',
      a: 'We evaluate four key criteria: required computational complexity, long-term content editing workflow, launch deadline, and budget. If you demand bespoke computational portals, multi-tenant databases, or unique user logins, we engineer a Custom Next.js web application. If you need a flexible e-commerce storefront or booking portal your internal marketing team can edit daily, Wix Studio is ideal. If you want a pristine visual portfolio or architectural monograph with zero security maintenance, Squarespace is unbeatable.',
    },
    {
      q: 'Do we own the full website code and assets after handover?',
      a: 'Yes, 100%. Upon project completion, we transfer complete administrative ownership of your Wix or Squarespace site, or transfer the full private GitHub source code repository for Custom Next.js builds. You retain total sovereignty &mdash; zero vendor lock-in.',
    },
    {
      q: 'Can we purchase website packages directly without requesting a custom quote first?',
      a: 'Yes. In addition to custom enterprise engagements, our Public Services Marketplace (/services) offers predefined website packages with transparent fixed pricing, guaranteed delivery schedules, and direct online checkout.',
    },
    {
      q: 'Can we transition between platforms in the future as our company scales?',
      a: 'Absolutely. Many clients start on Squarespace or Wix Studio for rapid market validation, and subsequently transition to custom Next.js architectures when proprietary API logic or enterprise roles are required. We architect content structures with future migration in mind.',
    },
    {
      q: 'How long does a typical website development cycle take?',
      a: 'Squarespace monographs take 2 to 3 weeks. Wix Studio flagships take 2 to 4 weeks. Custom Next.js full-stack applications take 4 to 8 weeks depending on database schemas and API integrations.',
    },
    {
      q: 'Do you provide post-launch training, support, and maintenance?',
      a: 'Yes. Every engagement includes personalized video training recorded specifically for your website. We also provide a 30-day technical warranty, with optional ongoing retainer support for continuous growth.',
    },
  ];

  return (
    <section className="py-28 lg:py-36 bg-warm text-ink border-b border-softGrey/30">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-softGrey/30">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              10 / FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-ink">
              Clarity Before{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                commitment.
              </span>
            </h2>
            <p className="text-softGrey-dark text-sm sm:text-base leading-relaxed">
              Transparent answers regarding platform selection, intellectual property, timelines, and our direct purchasing marketplace.
            </p>
          </div>

          <div className="text-xs font-mono text-softGrey-dark">
            <span>Direct Studio Dialogue &bull; Zero Sales Friction</span>
          </div>
        </div>

        {/* Minimal Accordion List */}
        <div className="max-w-4xl divide-y divide-softGrey/40 border-y border-softGrey/40">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-start justify-between text-left gap-6 group"
                >
                  <span className="font-heading font-black text-lg sm:text-2xl text-ink uppercase tracking-tight group-hover:text-royal transition-colors">
                    {faq.q}
                  </span>
                  <span className="w-8 h-8 rounded-full border border-softGrey/50 flex items-center justify-center shrink-0 text-ink group-hover:border-royal group-hover:text-royal transition-colors">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 pr-12 text-sm sm:text-base text-ink/80 leading-relaxed font-normal animate-in fade-in duration-200">
                    {faq.a}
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
