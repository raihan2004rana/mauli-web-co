import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Shield, Globe, Target, Award, Users, CheckCircle2, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Our Agency',
  description: 'Learn about MAULI WEB CO., our international operations, design philosophy, and commitment to vendor-neutral web craftsmanship.',
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 bg-[#FAF8F5] text-[#0D0D0D] min-h-screen">
      
      {/* Hero */}
      <section className="py-16 sm:py-20 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
            <span>About MAULI WEB CO.</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-6xl text-[#0D0D0D] tracking-tight">
            Web Design. Development.{' '}
            <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-7xl">
              digital growth.
            </span>
          </h1>
          <p className="text-[#525252] text-base sm:text-lg leading-relaxed">
            We are an international digital agency dedicated to building purposeful web experiences that solve genuine business problems.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-16">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#8C8C8C] block">
                Our Founding Ethos
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-5xl text-[#0D0D0D] tracking-tight leading-tight">
                Why We Refuse to Be a &ldquo;Custom-Code-Only&rdquo; Agency
              </h2>
              <p className="text-[#525252] text-base leading-relaxed">
                In the digital agency world, there are two common traps: developers who insist that every business needs a \$20,000 custom web application, and template shops that force rigid page builders onto companies requiring bespoke engineering.
              </p>
              <p className="text-[#525252] text-base leading-relaxed">
                At <strong>MAULI WEB CO.</strong>, we reject both dogmas. We believe true client value comes from objective alignment: recommending custom code when computational complexity demands it, and recommending Wix or Squarespace when visual flexibility, speed-to-market, and client autonomy offer superior economics.
              </p>
              <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] shadow-clean-card text-[#0D0D0D] font-medium text-sm">
                Our mission is simple: provide honest architectural advice, execute with world-class polish, and empower clients to grow without technical friction.
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#FFFFFF] rounded-3xl p-8 sm:p-10 border border-[#E8E4DA] shadow-clean-card space-y-6">
              <h3 className="font-heading font-black text-2xl text-[#0D0D0D]">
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
                      <strong className="text-sm text-[#0D0D0D] block">{item.title}</strong>
                      <span className="text-xs text-[#666666] leading-relaxed">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Box */}
      <section className="py-12">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="p-10 sm:p-14 rounded-3xl bg-[#0D0D0D] text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-2xl sm:text-3xl font-black text-white">Ready to elevate your digital presence?</h3>
              <p className="text-neutral-400 text-sm">Explore our direct marketplace packages or request an architectural consultation.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/services" className="px-7 py-3.5 rounded-full bg-white text-[#0D0D0D] font-bold text-xs uppercase tracking-wider hover:bg-neutral-100 transition-colors">
                Browse Packages
              </Link>
              <Link href="/contact" className="px-7 py-3.5 rounded-full bg-white/10 text-white font-bold text-xs uppercase tracking-wider hover:bg-white/20 transition-colors border border-white/20">
                Start Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
