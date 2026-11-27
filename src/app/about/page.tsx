import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Shield, Globe, Target, Award, Users, CheckCircle2, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Our Agency',
  description: 'Learn about MAULI WEB CO., our international operations, design philosophy, and commitment to vendor-neutral web craftsmanship.',
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20">
      {/* Hero */}
      <section className="bg-navy text-white py-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider border border-white/10 mb-4">
            <span>About MAULI WEB CO.</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight mb-4">
            Web Design. Development. Digital Growth.
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            We are an international digital agency dedicated to building purposeful web experiences that solve genuine business problems.
          </p>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 border-b border-surfaceBorder bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-royal font-sans">
                Our Founding Ethos
              </span>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy">
                Why We Refuse to Be a &ldquo;Custom-Code-Only&rdquo; Agency
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                In the digital agency world, there are two common traps: developers who insist that every small business needs a \$20,000 custom web application, and template shops that force rigid page builders onto companies requiring bespoke engineering.
              </p>
              <p className="text-slate-600 text-base leading-relaxed">
                At <strong>MAULI WEB CO.</strong>, we reject both dogmas. We believe true client value comes from objective alignment: recommending custom code when computational complexity demands it, and recommending Wix or Squarespace when visual flexibility, speed-to-market, and client autonomy offer superior economics.
              </p>
              <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-royal font-medium text-sm">
                Our mission is simple: provide honest architectural advice, execute with world-class polish, and empower clients to grow without technical friction.
              </div>
            </div>

            <div className="lg:col-span-5 bg-lightBg rounded-2xl p-8 border border-surfaceBorder space-y-6">
              <h3 className="font-heading font-black text-xl text-navy">
                Core Agency Principles
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: '100% Client Ownership',
                    desc: 'You own your code, domains, subscriptions, and databases unconditionally.',
                  },
                  {
                    title: 'No Fabricated Social Proof',
                    desc: 'We never publish fake testimonials or embellished client numbers. Pure transparency.',
                  },
                  {
                    title: 'Senior-Led Execution',
                    desc: 'Every project is personally architected and verified by senior engineers and designers.',
                  },
                  {
                    title: 'Comprehensive Handover',
                    desc: 'We provide thorough video walkthroughs so your team feels fully capable on day one.',
                  },
                ].map((principle, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-royal shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-navy">{principle.title}</h4>
                      <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{principle.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Global Reach */}
      <section className="py-20 bg-lightBg border-b border-surfaceBorder">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-5">
          <div className="w-12 h-12 rounded-xl bg-royal text-white flex items-center justify-center mx-auto shadow-md">
            <Globe className="w-6 h-6" />
          </div>
          <h2 className="font-heading font-black text-3xl text-navy">
            International Delivery & Collaboration
          </h2>
          <p className="text-slate-600 text-base leading-relaxed">
            We collaborate with founders, marketing leaders, and creative studios across North America, Europe, the United Kingdom, and Asia-Pacific. Using modern asynchronous collaboration and milestone check-ins, time zones never impede project velocity.
          </p>

          <div className="pt-6">
            <Button href="/contact" variant="primary" size="lg">
              <span>Start an International Project Inquiry</span>
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
