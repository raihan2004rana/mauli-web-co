'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PricingTier } from '@/lib/types';
import { Check, ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const PricingSection = () => {
  const [tiers, setTiers] = useState<PricingTier[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPricing() {
      try {
        const res = await fetch('/api/pricing');
        const data = await res.json();
        if (data.tiers && data.tiers.length > 0) {
          setTiers(data.tiers);
        }
      } catch (err) {
        console.error('Failed to load pricing:', err);
      } finally {
        setLoading(false);
      }
    }
    loadPricing();
  }, []);

  return (
    <section id="pricing" className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] scroll-mt-20">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#E8E4DA]">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Investment Benchmarks</span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0D0D0D]">
              Baseline Scopes.{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                clear
              </span>{' '}
              investments.
            </h2>
            <p className="text-[#525252] text-base leading-relaxed">
              Every bespoke engagement is customized to specific brand deliverables. These baseline starting points illustrate the investment scope across our three core development platforms.
            </p>
          </div>

          <div className="text-xs font-mono text-[#666666] px-4 py-2 rounded-full bg-[#FFFFFF] border border-[#E8E4DA]">
            <span>Dynamic CMS Pricing &bull; Editable in Admin</span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier._id || tier.name}
              className={cn(
                'rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 shadow-clean-card',
                tier.isPopular
                  ? 'bg-[#FFFFFF] border-2 border-[#0D0D0D] shadow-clean-hover -translate-y-1'
                  : 'bg-[#FFFFFF] border border-[#E8E4DA] hover:border-[#0D0D0D]/30'
              )}
            >
              <div className="space-y-6">
                
                {/* Header Row */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C]">
                    {tier.platform}
                  </span>
                  {tier.isPopular && (
                    <span className="text-[10px] uppercase font-mono font-bold px-3 py-1 rounded-full bg-[#0D0D0D] text-white">
                      Recommended
                    </span>
                  )}
                </div>

                {/* Tier Name & Price */}
                <div className="space-y-2">
                  <h3 className="font-heading font-black text-2xl text-[#0D0D0D]">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-[#666666] leading-relaxed">
                    {tier.description}
                  </p>
                  <div className="pt-2 flex items-baseline gap-2">
                    <span className="text-4xl font-black text-[#0D0D0D] tracking-tight">
                      ${tier.startingPrice.toLocaleString()}
                    </span>
                    <span className="text-xs font-mono text-[#8C8C8C]">{tier.priceNote || 'USD'}</span>
                  </div>
                </div>

                {/* Features List */}
                <div className="pt-6 border-t border-[#E8E4DA] space-y-3">
                  <span className="text-[11px] font-mono uppercase text-[#8C8C8C] block">
                    Core Deliverables
                  </span>
                  <ul className="space-y-2.5">
                    {tier.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-[#525252]">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Button & Metadata */}
              <div className="pt-8 mt-6 border-t border-[#E8E4DA] space-y-4">
                <div className="flex items-center justify-between text-xs font-mono text-[#8C8C8C]">
                  <span>Turnaround:</span>
                  <strong className="text-[#0D0D0D]">{tier.turnaroundTime || '2-4 Weeks'}</strong>
                </div>

                <Link
                  href="/contact"
                  className={cn(
                    'w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full font-bold text-xs uppercase tracking-wider transition-all duration-200',
                    tier.isPopular
                      ? 'bg-[#0D0D0D] hover:bg-[#262626] text-white shadow-sm'
                      : 'bg-[#FAF8F5] hover:bg-[#F3EFE6] text-[#0D0D0D] border border-[#E8E4DA]'
                  )}
                >
                  <span>Inquire for {tier.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
