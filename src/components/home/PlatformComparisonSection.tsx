import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Check, HelpCircle, ArrowRight, Zap, RefreshCw, Smartphone, Wrench, ShieldCheck } from 'lucide-react';

export const PlatformComparisonSection = () => {
  const comparisonData = [
    {
      feature: 'Primary Business Focus',
      custom: 'Proprietary portals, SaaS apps & unique bespoke workflows',
      wix: 'Versatile e-commerce, bookings, dynamic content & marketing',
      squarespace: 'Aesthetic portfolios, creative monographs & brand presence',
    },
    {
      feature: 'Client Self-Editing',
      custom: 'Tailored CMS interface (Sanity / custom admin)',
      wix: 'Intuitive drag-and-drop with Wix Studio editor',
      squarespace: 'Pristine Fluid Engine with effortless typography editing',
    },
    {
      feature: 'Development Velocity',
      custom: '4 – 8 Weeks (Full engineering lifecycle)',
      wix: '2 – 4 Weeks (Rapid buildout)',
      squarespace: '2 – 3 Weeks (Fastest launch)',
    },
    {
      feature: 'E-commerce Capabilities',
      custom: 'Custom Stripe/Stripe Connect, multi-vendor, bespoke cart',
      wix: 'Comprehensive Wix Stores, subscriptions, inventory & shipping',
      squarespace: 'Curated products, digital downloads & gift cards',
    },
    {
      feature: 'Ongoing Maintenance',
      custom: 'Server & code dependencies managed via modern cloud/Vercel',
      wix: 'Zero server maintenance — platform handles security & updates',
      squarespace: 'Zero server maintenance — fully managed hosting & security',
    },
    {
      feature: 'Design & Layout Freedom',
      custom: 'Unlimited pixel precision, bespoke micro-interactions & WebGL',
      wix: 'Extensive responsive canvas with custom Velo scripting',
      squarespace: 'Disciplined editorial grid & curated aesthetic presets',
    },
    {
      feature: 'Ideal Investment Starting Point',
      custom: 'From $4,500 USD',
      wix: 'From $2,200 USD',
      squarespace: 'From $1,800 USD',
    },
  ];

  return (
    <section id="comparison" className="py-24 bg-white border-b border-surfaceBorder/60 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            <span>Honest Platform Evaluation</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
            Custom vs. Wix vs. Squarespace
          </h2>
          <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
            We never force you into a one-size-fits-all approach. Here is an honest, objective breakdown to help you choose the right foundation for your budget, timeline, and growth goals.
          </p>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto rounded-2xl border border-surfaceBorder shadow-premium bg-white">
          <table className="w-full text-left border-collapse min-w-[760px]">
            <thead>
              <tr className="border-b border-surfaceBorder bg-lightBg/80">
                <th className="p-6 text-sm font-bold text-slate-500 uppercase tracking-wider w-1/4">
                  Evaluation Metric
                </th>
                <th className="p-6 text-sm font-extrabold text-navy font-heading w-1/4 bg-blue-50/50 border-x border-blue-100">
                  <div className="flex items-center justify-between">
                    <span>Custom Development</span>
                    <span className="text-[10px] bg-blue-600 text-white px-2 py-0.5 rounded font-sans uppercase font-bold">Limitless</span>
                  </div>
                  <p className="text-xs text-slate-500 font-normal font-sans mt-1">Next.js &bull; TypeScript &bull; Cloud</p>
                </th>
                <th className="p-6 text-sm font-extrabold text-navy font-heading w-1/4 bg-amber-50/40 border-r border-amber-100">
                  <div className="flex items-center justify-between">
                    <span>Wix Studio</span>
                    <span className="text-[10px] bg-amber-600 text-white px-2 py-0.5 rounded font-sans uppercase font-bold">Versatile</span>
                  </div>
                  <p className="text-xs text-slate-500 font-normal font-sans mt-1">Dynamic CMS &bull; E-Commerce</p>
                </th>
                <th className="p-6 text-sm font-extrabold text-navy font-heading w-1/4 bg-emerald-50/40">
                  <div className="flex items-center justify-between">
                    <span>Squarespace</span>
                    <span className="text-[10px] bg-emerald-600 text-white px-2 py-0.5 rounded font-sans uppercase font-bold">Aesthetic</span>
                  </div>
                  <p className="text-xs text-slate-500 font-normal font-sans mt-1">Editorial &bull; Portfolios</p>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surfaceBorder text-sm">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50/60 transition-colors">
                  <td className="p-5 font-semibold text-navy bg-lightBg/40">
                    {row.feature}
                  </td>
                  <td className="p-5 text-slate-700 bg-blue-50/20 border-x border-blue-50/70 font-medium leading-relaxed">
                    {row.custom}
                  </td>
                  <td className="p-5 text-slate-700 bg-amber-50/15 border-r border-amber-50/70 font-medium leading-relaxed">
                    {row.wix}
                  </td>
                  <td className="p-5 text-slate-700 bg-emerald-50/15 font-medium leading-relaxed">
                    {row.squarespace}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recommendation Guide Callout */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-navy to-navy-light text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="font-heading font-black text-xl sm:text-2xl text-white">
              Still Wondering Which Platform Fits Your Business?
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              Tell us your functional requirements, desired launch date, and budget. Our senior architects will provide a clear, neutral platform recommendation.
            </p>
          </div>
          <Button
            href="/contact"
            variant="primary"
            size="lg"
            className="shrink-0 bg-royal hover:bg-royal-hover text-white shadow-md font-semibold"
          >
            <span>Request Platform Consultation</span>
            <ArrowRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>

      </div>
    </section>
  );
};
