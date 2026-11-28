import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { InteractiveRadarCircles } from '@/components/about/InteractiveRadarCircles';
import { OurExpertiseSection } from '@/components/about/OurExpertiseSection';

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
            
            {/* Left Column: Solid Strategy Headline & Metric Cards */}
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

              {/* 4 Metric Cards Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Card 1: +300 Projects with 3D Spinning Top */}
                <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow">
                  <div className="space-y-1 z-10">
                    <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
                      +300
                    </span>
                    <p className="text-xs text-[#666666] leading-relaxed max-w-[150px]">
                      We have successfully completed a total of 300+ projects
                    </p>
                  </div>
                  {/* Playful 3D Spinning Top SVG */}
                  <div className="absolute right-3 bottom-2 w-20 h-20 pointer-events-none opacity-90">
                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                      <defs>
                        <linearGradient id="coneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1E1E24" />
                          <stop offset="60%" stopColor="#2D2D38" />
                          <stop offset="100%" stopColor="#111116" />
                        </linearGradient>
                        <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                          <stop offset="0%" stopColor="#DDD6FE" />
                          <stop offset="100%" stopColor="#C4B5FD" />
                        </linearGradient>
                      </defs>
                      <ellipse cx="50" cy="50" rx="35" ry="12" fill="url(#coneGrad)" />
                      <path d="M15 50 Q50 20 85 50 Q50 35 15 50" fill="#4B4B58" opacity="0.4" />
                      <path d="M47 50 L50 15 L53 50 Z" fill="#E5E7EB" />
                      <ellipse cx="50" cy="15" rx="3" ry="2" fill="#9CA3AF" />
                      <path d="M38 52 C38 68, 44 82, 50 88 C56 82, 62 68, 62 52 Z" fill="url(#pedestalGrad)" />
                      <ellipse cx="50" cy="88" rx="2" ry="1.5" fill="#7C3AED" />
                    </svg>
                  </div>
                </div>

                {/* Card 2: 100K Reviews with 3D Purple Helix Ribbon */}
                <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow">
                  <div className="space-y-1 z-10">
                    <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
                      100K
                    </span>
                    <p className="text-xs text-[#666666] leading-relaxed max-w-[160px]">
                      We&apos;ve gathered dozens of reviews from the clients and + 100k reviews from their users
                    </p>
                  </div>
                  {/* Playful Purple Accordion Helix SVG */}
                  <div className="absolute right-2 bottom-1 w-20 h-20 pointer-events-none opacity-90">
                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                      <defs>
                        <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#3B0764" />
                          <stop offset="50%" stopColor="#581C87" />
                          <stop offset="100%" stopColor="#2E1065" />
                        </linearGradient>
                      </defs>
                      <path d="M75 35 Q85 45 75 55 Q65 65 75 75 Q85 85 70 90" stroke="url(#helixGrad)" strokeWidth="8" strokeLinecap="round" fill="none" />
                      <path d="M65 40 Q75 50 65 60 Q55 70 65 80" stroke="#7E22CE" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
                      <circle cx="75" cy="35" r="4" fill="#A855F7" />
                    </svg>
                  </div>
                </div>

                {/* Card 3: +10 Years with 3D Round Wooden Desk Clock */}
                <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow">
                  <div className="space-y-1 z-10">
                    <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
                      +10
                    </span>
                    <p className="text-xs text-[#666666] leading-relaxed max-w-[150px]">
                      Years of experience
                    </p>
                  </div>
                  {/* Playful Minimalist Wooden Desk Clock SVG */}
                  <div className="absolute right-2 bottom-0 w-20 h-20 pointer-events-none opacity-95">
                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                      <defs>
                        <radialGradient id="woodGrad" cx="40%" cy="35%" r="70%">
                          <stop offset="0%" stopColor="#F5D0A9" />
                          <stop offset="50%" stopColor="#D4A373" />
                          <stop offset="100%" stopColor="#A97142" />
                        </radialGradient>
                      </defs>
                      <circle cx="58" cy="58" r="30" fill="url(#woodGrad)" />
                      <circle cx="58" cy="58" r="23" fill="#FFFDF8" />
                      <circle cx="58" cy="58" r="2.5" fill="#C084FC" />
                      <line x1="58" y1="58" x2="58" y2="44" stroke="#C084FC" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="58" y1="58" x2="68" y2="58" stroke="#A855F7" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                  </div>
                </div>

                {/* Card 4: +280 Global Team with 3D Neon Tennis Ball */}
                <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow">
                  <div className="space-y-1 z-10">
                    <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
                      +280
                    </span>
                    <p className="text-xs text-[#666666] leading-relaxed max-w-[150px]">
                      Team members all over the world
                    </p>
                  </div>
                  {/* Playful Neon Tennis Ball SVG */}
                  <div className="absolute right-2 bottom-1 w-20 h-20 pointer-events-none opacity-95">
                    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                      <defs>
                        <radialGradient id="tennisGrad" cx="35%" cy="30%" r="70%">
                          <stop offset="0%" stopColor="#FACC15" />
                          <stop offset="50%" stopColor="#CCFF00" />
                          <stop offset="100%" stopColor="#84CC16" />
                        </radialGradient>
                      </defs>
                      <circle cx="58" cy="58" r="28" fill="url(#tennisGrad)" />
                      <path d="M38 40 Q55 58 55 78" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
                      <path d="M78 45 Q62 58 65 82" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
                    </svg>
                  </div>
                </div>

              </div>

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

      {/* 3. CORE AGENCY ETHOS & OBJECTIVE ARCHITECTURE */}
      <section className="py-24 sm:py-32 bg-[#FAF8F5]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] block font-bold">
                Our Founding Ethos
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#151515] tracking-tight leading-tight">
                Why We Refuse to Be a &ldquo;Custom-Code-Only&rdquo; Agency
              </h2>
              <p className="text-[#525252] text-base leading-relaxed">
                In the digital agency world, there are two common traps: developers who insist that every business needs a $20,000 custom web application, and template shops that force rigid page builders onto companies requiring bespoke engineering.
              </p>
              <p className="text-[#525252] text-base leading-relaxed">
                At <strong>MAULI WEB CO.</strong>, we reject both dogmas. We believe true client value comes from objective alignment: recommending custom code when computational complexity demands it, and recommending Wix or Squarespace when visual flexibility, speed-to-market, and client autonomy offer superior economics.
              </p>
              <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-sm text-[#151515] font-medium text-sm leading-relaxed">
                Our mission is simple: provide honest architectural advice, execute with world-class polish, and empower clients to grow without technical friction.
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#E8E4DA] shadow-sm space-y-6">
              <h3 className="font-heading font-black text-2xl text-[#151515]">
                Core Agency Principles
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: '100% Client Ownership',
                    desc: 'You own your code, domains, subscriptions, and databases unconditionally.',
                  },
                  {
                    title: 'Vendor-Neutral Honesty',
                    desc: 'We recommend what benefits your balance sheet, not our personal developer habits.',
                  },
                  {
                    title: 'Sub-Second Performance',
                    desc: 'Speed is a core brand deliverable. We benchmark every site for 100/100 Core Web Vitals.',
                  },
                  {
                    title: 'Transparent Production',
                    desc: 'Direct staging links, clear milestone sprints, and recorded staff training.',
                  },
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <strong className="text-sm text-[#151515] block">{item.title}</strong>
                      <span className="text-xs text-[#666666] leading-relaxed">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* 4. FINAL CALL TO ACTION */}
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
