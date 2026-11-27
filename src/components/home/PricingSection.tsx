'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { PricingTier } from '@/lib/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Check, ArrowRight, Sparkles } from 'lucide-react';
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
    <section id="pricing" className="py-24 bg-white border-b border-surfaceBorder/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
            <span>Transparent Investment</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
            Clear Starting-Point Investment
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            Every project is tailored to specific brand requirements. These baseline tiers illustrate the typical investment scope across our three core development platforms.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={cn(
                'rounded-2xl p-8 border flex flex-col justify-between transition-all duration-300 relative',
                tier.isPopular
                  ? 'border-royal shadow-premium-hover bg-gradient-to-b from-blue-50/40 via-white to-white ring-2 ring-royal/20 -translate-y-2'
                  : 'border-surfaceBorder shadow-card bg-white hover:shadow-premium hover:-translate-y-1'
              )}
            >
              {tier.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-royal text-white text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Most Versatile Choice</span>
                </div>
              )}

              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {tier.platform}
                  </span>
                  {tier.badge && (
                    <span className="text-[10px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3 className="font-heading font-black text-2xl text-navy mb-2">
                  {tier.name}
                </h3>

                <p className="text-xs text-slate-500 mb-6 leading-relaxed">
                  {tier.description}
                </p>

                {/* Price Display */}
                <div className="pb-6 mb-6 border-b border-slate-100">
                  <div className="flex items-baseline gap-1">
                    <span className="text-sm font-semibold text-slate-400">Starting at</span>
                    <span className="font-heading font-black text-4xl text-navy">
                      ${tier.startingPrice?.toLocaleString()}
                    </span>
                    <span className="text-xs text-slate-500">USD</span>
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Typical turnaround: <strong className="text-navy">{tier.turnaroundTime}</strong>
                  </p>
                </div>

                {/* Features list */}
                <div className="space-y-3 mb-8">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Included Deliverables:
                  </p>
                  <ul className="space-y-2.5">
                    {tier.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-start gap-2.5 text-xs text-slate-700">
                        <Check className="w-4 h-4 text-royal shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Best For & CTA */}
              <div className="pt-6 border-t border-slate-100 space-y-4">
                <div className="text-xs text-slate-500 bg-lightBg p-3 rounded-lg border border-slate-100">
                  <span className="font-bold text-navy block mb-0.5">Recommended For:</span>
                  <span>{tier.bestFor}</span>
                </div>

                <Button
                  href={`/contact?platform=${encodeURIComponent(tier.platform)}`}
                  variant={tier.isPopular ? 'primary' : 'outline'}
                  size="md"
                  className="w-full"
                >
                  <span>{tier.ctaText || 'Get Started'}</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Custom Scope Footer note */}
        <div className="mt-12 text-center text-xs text-slate-500">
          <p>
            Need enterprise custom integrations, multiple store regionalizations, or complex database requirements?{' '}
            <Link href="/contact" className="text-royal font-bold hover:underline">
              Request a custom architectural proposal &rarr;
            </Link>
          </p>
        </div>

      </div>
    </section>
  );
};
