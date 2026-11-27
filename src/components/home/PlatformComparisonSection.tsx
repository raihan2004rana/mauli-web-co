import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Zap } from 'lucide-react';

export const PlatformComparisonSection = () => {
  const comparisonData = [
    {
      feature: 'Core Philosophy',
      custom: 'Proprietary enterprise code & custom computation',
      wix: 'Visual responsive drag-and-drop & marketing speed',
      squarespace: 'Editorial typography & maintenance-free monographs',
    },
    {
      feature: 'Client Self-Editing',
      custom: 'Tailored headless CMS interface or developer git',
      wix: 'Intuitive visual editor with zero coding required',
      squarespace: 'Pristine Fluid Engine with effortless typography editing',
    },
    {
      feature: 'Typical Sprint Time',
      custom: '4 – 8 Weeks (Full engineering lifecycle)',
      wix: '2 – 4 Weeks (Rapid buildout & launch)',
      squarespace: '2 – 3 Weeks (Fastest launch velocity)',
    },
    {
      feature: 'E-commerce Engine',
      custom: 'Custom Stripe subscription / multi-vendor backends',
      wix: 'Wix Stores with abandoned cart, tax & shipping rules',
      squarespace: 'Curated boutique commerce & digital downloads',
    },
    {
      feature: 'Maintenance & Security',
      custom: 'Managed on modern serverless edge (Vercel / AWS)',
      wix: 'Zero server maintenance — platform handles updates',
      squarespace: 'Zero server maintenance — fully managed hosting',
    },
    {
      feature: 'Design Canvas Freedom',
      custom: 'Boundless pixel precision, WebGL & custom micro-interactions',
      wix: 'Fluid proportional canvas with custom Velo scripting',
      squarespace: 'Disciplined editorial grid with curated aesthetic presets',
    },
    {
      feature: 'Investment Benchmark',
      custom: 'Starting from $4,200 USD',
      wix: 'Starting from $1,950 USD',
      squarespace: 'Starting from $1,490 USD',
    },
  ];

  return (
    <section id="comparison" className="py-28 lg:py-36 bg-warm text-ink border-b border-softGrey/30 scroll-mt-20">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-softGrey/30">
          <div className="space-y-4 max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold block">
              08 / PLATFORM MATRIX &bull; VENDOR-NEUTRAL EVALUATION
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-ink">
              Choose the right platform.{' '}
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                not
              </span>{' '}
              the developer&apos;s bias.
            </h2>
            <p className="text-softGrey-dark text-sm sm:text-base leading-relaxed">
              We never position ourselves as a custom-code-only agency. Each platform has distinct commercial and technical strengths. Here is an honest, side-by-side comparison to inform your decision.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-ink hover:bg-royal text-white text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 self-start md:self-auto group"
          >
            <span>Request Platform Audit</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Architectural Comparison Matrix Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px] text-xs font-mono">
            <thead>
              <tr className="border-b-2 border-ink text-ink text-xs uppercase tracking-wider">
                <th className="py-4 pr-6 font-heading font-black w-1/4">Evaluation Criteria</th>
                <th className="py-4 px-6 font-heading font-black w-1/4 text-royal bg-royal/5 border-x border-royal/20">
                  Custom Next.js & TS
                </th>
                <th className="py-4 px-6 font-heading font-black w-1/4">
                  Wix Studio Flagship
                </th>
                <th className="py-4 pl-6 font-heading font-black w-1/4">
                  Squarespace Monograph
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-softGrey/30">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/40 transition-colors">
                  <td className="py-4 pr-6 font-heading font-bold text-ink">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 text-ink/80 bg-royal/[0.02] border-x border-royal/20">
                    {row.custom}
                  </td>
                  <td className="py-4 px-6 text-ink/80">
                    {row.wix}
                  </td>
                  <td className="py-4 pl-6 text-ink/80">
                    {row.squarespace}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Recommendation Summary Bar */}
        <div className="p-6 rounded-sm bg-white border border-softGrey/40 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-royal" />
            <span className="text-ink font-bold">Unsure which platform fits your 12-month roadmap?</span>
            <span className="text-softGrey-dark hidden sm:inline">&mdash; Our senior architects provide free platform feasibility consultations.</span>
          </div>
          <Link
            href="/contact"
            className="text-royal font-bold uppercase tracking-wider hover:underline flex items-center gap-1 shrink-0"
          >
            <span>Ask Our Senior Architects</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  );
};
