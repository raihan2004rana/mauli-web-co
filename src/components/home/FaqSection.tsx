'use client';

import React, { useState } from 'react';
import { Plus, Minus, ArrowUpRight, Sparkles } from 'lucide-react';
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
    <section className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA]">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#E8E4DA]">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Clarity &amp; Common Questions</span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0D0D0D]">
              Clarity Before{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                commitment.
              </span>
            </h2>
            <p className="text-[#525252] text-base leading-relaxed">
              Transparent answers regarding platform selection, intellectual property, timelines, and our direct purchasing marketplace.
            </p>
          </div>

          <div className="text-xs font-mono text-[#666666] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E8E4DA]">
            <span>Direct Studio Dialogue &bull; Zero Sales Friction</span>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto divide-y divide-[#E8E4DA] border-y border-[#E8E4DA]">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="py-6">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left gap-4 group"
                >
                  <span className="font-heading font-bold text-lg sm:text-xl text-[#0D0D0D] group-hover:underline underline-offset-4 transition-colors">
                    {faq.q}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] flex items-center justify-center shrink-0 text-[#0D0D0D]">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="pt-4 pr-12 text-sm text-[#525252] leading-relaxed animate-fade-in">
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
