import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Zap, Sparkles } from 'lucide-react';

export const PlatformComparisonSection = () => {
  const comparisonData = [
    {
      feature: 'Core Philosophy',
      custom: 'Proprietary enterprise code & custom computation',
      wix: 'Visual responsive drag-and-drop & marketing agility',
      squarespace: 'Editorial typography & zero-maintenance monographs',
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
      custom: 'Starting from $2,200 USD',
      wix: 'Starting from $1,100 USD',
      squarespace: 'Starting from $950 USD',
    },
  ];

  return (
    <section id="comparison" className="py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] scroll-mt-20">
      <div className="max-w-[1400px] mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-[#E8E4DA]">
          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Platform Matrix &bull; Vendor-Neutral Evaluation</span>
            </div>
            <h2 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-[#0D0D0D]">
              Choose the right platform.{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                not
              </span>{' '}
              the developer&apos;s bias.
            </h2>
            <p className="text-[#525252] text-base leading-relaxed">
              We never position ourselves as a custom-code-only agency. Each platform has distinct commercial and technical strengths. Here is an honest, side-by-side comparison to inform your decision.
            </p>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white text-xs font-heading font-bold uppercase tracking-wider transition-all duration-200 shadow-sm self-start md:self-auto group"
          >
            <span>Request Platform Audit</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Comparison Matrix Table Card */}
        <div className="overflow-x-auto rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card p-4 sm:p-6">
          <table className="w-full text-left border-collapse min-w-[700px] text-xs">
            <thead>
              <tr className="border-b border-[#E8E4DA] text-[#0D0D0D] text-xs uppercase tracking-wider">
                <th className="py-4 pr-6 font-heading font-black w-1/4">Evaluation Criteria</th>
                <th className="py-4 px-6 font-heading font-black w-1/4 text-[#0D0D0D] bg-[#FAF8F5] rounded-t-xl border-x border-[#E8E4DA]">
                  Custom Next.js &amp; TS
                </th>
                <th className="py-4 px-6 font-heading font-black w-1/4 text-[#0D0D0D]">
                  Wix Studio Flagship
                </th>
                <th className="py-4 pl-6 font-heading font-black w-1/4 text-[#0D0D0D]">
                  Squarespace Monograph
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E4DA]">
              {comparisonData.map((row, idx) => (
                <tr key={idx} className="hover:bg-[#FAF8F5]/80 transition-colors">
                  <td className="py-4 pr-6 font-heading font-bold text-[#0D0D0D]">
                    {row.feature}
                  </td>
                  <td className="py-4 px-6 text-[#525252] bg-[#FAF8F5]/60 border-x border-[#E8E4DA]">
                    {row.custom}
                  </td>
                  <td className="py-4 px-6 text-[#525252]">
                    {row.wix}
                  </td>
                  <td className="py-4 pl-6 text-[#525252]">
                    {row.squarespace}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};
