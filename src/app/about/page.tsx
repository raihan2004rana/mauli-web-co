import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight } from 'lucide-react';
import { InteractiveRadarCircles } from '@/components/about/InteractiveRadarCircles';
import { OurExpertiseSection } from '@/components/about/OurExpertiseSection';
import { MetricCardsAnimated } from '@/components/about/MetricCardsAnimated';
import { ArchitecturalManifestoSection } from '@/components/about/ArchitecturalManifestoSection';

export const metadata: Metadata = {
  title: 'About Studio | MAULI WEB CO.',
  description: 'Solid strategy aligned with business needs, robust data analysis, and bespoke web craftsmanship across Next.js, Wix Studio, and Squarespace.',
};

export default function AboutPage() {
  return (
    <div className="bg-[#FFFFFF] text-[#151515] min-h-screen pt-28 sm:pt-32">
      
      {/* 1. HERO SECTION: "We Strive to Innovate" & Radar Diagram */}
      <section className="py-10 sm:py-16">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 space-y-8">
          
          {/* Top Bar with Title and Action Button */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <h1 className="font-heading font-black text-4xl sm:text-6xl text-[#151515] tracking-tight">
              We Strive to Innovate
            </h1>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#151515] text-xs font-bold font-mono tracking-wide border border-black/5 transition-colors shadow-xs"
            >
              <span>Become a Client</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Thin Horizontal Divider */}
          <div className="border-b border-[#EBEBEF] w-full" />

          {/* Main Grid: Left Metrics & Right Radar Circles */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center pt-2">
            
            {/* Left Column: Solid Strategy Headline & Looping 3D Metric Cards */}
            <div className="lg:col-span-6 space-y-8">
              
              {/* Headline */}
              <p className="text-xl sm:text-2xl lg:text-3xl font-heading font-normal text-[#555555] leading-snug">
                <strong className="text-[#151515] font-black">Solid Strategy</strong> aligned with business needs and robust data analysis are fundamental ingredients to extract actionable insights
              </p>

              {/* Sub-label */}
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] font-semibold block">
                  Some Number About Us
                </span>
              </div>

              {/* 4 Continuously Looping Animated Metric Cards */}
              <MetricCardsAnimated />

            </div>

            {/* Right Column: Interactive Radar Circles */}
            <div className="lg:col-span-6 flex items-center justify-center">
              <InteractiveRadarCircles />
            </div>

          </div>

        </div>
      </section>

      {/* 2. OUR EXPERTISE ACCORDION & SLIDING PREVIEW SECTION (Dark Charcoal Mode) */}
      <OurExpertiseSection />

      {/* 3. INNOVATIVE ARCHITECTURAL MANIFESTO & 3-PLATFORM DECISION FRAMEWORK */}
      <ArchitecturalManifestoSection />

      {/* 4. FINAL CALL TO ACTION BANNER */}
      <section className="py-16 sm:py-24 bg-[#FFFFFF]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="p-10 sm:p-14 rounded-3xl bg-[#111111] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#CCFF00]/10 blur-[100px] pointer-events-none rounded-full" />
            <div className="space-y-2 text-center md:text-left relative z-10">
              <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
                Ready to elevate your digital presence?
              </h3>
              <p className="text-neutral-400 text-sm">
                Explore our direct marketplace packages or schedule an architectural consultation.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10">
              <Link
                href="/services"
                className="px-7 py-3.5 rounded-full bg-[#CCFF00] text-[#111111] font-bold text-xs uppercase tracking-wider hover:bg-[#b8e600] transition-colors shadow-md"
              >
                Browse Packages
              </Link>
              <Link
                href="/contact"
                className="px-7 py-3.5 rounded-full bg-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-colors border border-white/20"
              >
                Start Consultation &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
