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
    <section id="pricing" className="py-28 lg:py-36 bg-ink text-white border-b border-white/10 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              09 / TRANSPARENT INVESTMENT BENCHMARKS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-white">
              Baseline Scopes.{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                clear
              </span>{' '}
              investments.
            </h2>
            <p className="text-softGrey text-sm sm:text-base leading-relaxed">
              Every bespoke engagement is customized to specific brand deliverables. These baseline starting points illustrate the investment scope across our three core development platforms.
            </p>
          </div>

          <div className="text-xs font-mono text-softGrey">
            <span>Dynamic CMS Pricing &bull; Editable in Admin</span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier._id || tier.id || tier.name}
              className={cn(
                'rounded-sm p-8 flex flex-col justify-between transition-all duration-300 relative border',
                tier.isPopular
                  ? 'bg-ink-subtle border-royal shadow-editorial'
                  : 'bg-black/40 border-white/10 hover:border-white/30'
              )}
            >
              {tier.isPopular && (
                <div className="absolute -top-3 left-8 px-3 py-0.5 rounded-full bg-royal text-white text-[10px] font-mono uppercase tracking-widest font-bold">
                  Flagship Selection
                </div>
              )}

              <div className="space-y-6">
                
                {/* Header */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-softGrey uppercase">{tier.platform}</span>
                    <span className="text-royal font-bold">{tier.turnaroundTime}</span>
                  </div>
                  <h3 className="font-heading font-black text-2xl text-white tracking-tight">
                    {tier.name}
                  </h3>
                  <p className="text-xs text-softGrey leading-relaxed">
                    {tier.description}
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-4 border-y border-white/10 space-y-1">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-softGrey block">
                    Baseline Starting At:
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading font-black text-4xl text-white">
                      ${tier.startingPrice.toLocaleString()}
                    </span>
                    <span className="text-xs font-mono text-softGrey">USD</span>
                  </div>
                </div>

                {/* Deliverables Checklist */}
                <div className="space-y-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey block">
                    Core Specifications Included:
                  </span>
                  <ul className="space-y-2">
                    {tier.features.map((feat, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs text-softGrey-light">
                        <span className="w-1.5 h-1.5 rounded-full bg-royal mt-1.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Action Button */}
              <div className="pt-8">
                <Link
                  href="/contact"
                  className={cn(
                    'w-full py-4 text-center text-xs font-heading font-black uppercase tracking-wider rounded-sm transition-all duration-300 block',
                    tier.isPopular
                      ? 'bg-royal hover:bg-royal-hover text-white shadow-glow-royal'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
                  )}
                >
                  <span>{tier.ctaText || 'Start With This Scope'}</span>
                </Link>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
