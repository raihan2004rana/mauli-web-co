import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { PlatformComparisonSection } from '@/components/home/PlatformComparisonSection';
import { Code2, Palette, Layout, Compass, ArrowRight, CheckCircle2, Shield, Zap, Sparkles, Layers } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services & Development Platforms',
  description: 'Explore our three core development approaches: Custom-coded web applications, Wix Studio websites, and Squarespace design experiences.',
};

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-20">
      {/* Page Header */}
      <section className="bg-navy text-white py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#2563EB_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider border border-white/10 mb-4">
            <span>Specialized Capabilities</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight mb-4">
            Platform-Agnostic Web Engineering & Design
          </h1>
          <p className="text-slate-300 text-lg leading-relaxed">
            We don’t believe in forcing clients into a single technology stack. We evaluate your business requirements and build on the platform that provides the highest return on investment.
          </p>
        </div>
      </section>

      {/* Service 1: Custom Development */}
      <section id="custom" className="py-20 border-b border-surfaceBorder scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <Badge platform="Custom" size="md" />
                <span className="text-xs font-mono text-royal font-bold uppercase tracking-wider">Next.js &bull; TypeScript &bull; Cloud</span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy">
                Custom Web Applications & Bespoke SaaS
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                When template builders cannot accommodate your proprietary workflow, complex relational schemas, high-throughput user interactions, or custom API integrations, our senior engineers build from the ground up.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Next.js 14 App Router with React Server Components',
                  'MongoDB Native Driver & Postgres databases',
                  'Enterprise Role-Based Access Control (RBAC)',
                  'Custom Stripe billing & multi-tier subscriptions',
                  'Sub-second load times & 100/100 Core Web Vitals',
                  'Full Git repository ownership & CI/CD deployment',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-royal shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Button href="/contact?platform=Custom%20Development" variant="primary" size="md">
                  <span>Inquire for Custom Development</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <span className="text-xs text-slate-400 font-mono">Typically 4 – 8 Weeks</span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-navy-surface p-8 rounded-2xl border border-navy/20 shadow-premium text-white space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-white/10">
                <Code2 className="w-6 h-6 text-sky" />
                <h3 className="font-heading font-bold text-lg text-white">Ideal Use Cases</h3>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="text-sky font-bold">&bull;</span>
                  <span>B2B & B2C SaaS platforms requiring authenticated dashboards</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky font-bold">&bull;</span>
                  <span>Complex multi-vendor marketplaces or custom booking engines</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky font-bold">&bull;</span>
                  <span>High-traffic web portals requiring sub-100ms response edge rendering</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-sky font-bold">&bull;</span>
                  <span>Startups seeking scalable architectures ready for venture scale</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Service 2: Wix Studio */}
      <section id="wix" className="py-20 bg-lightBg border-b border-surfaceBorder scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 bg-white p-8 rounded-2xl border border-amber-200/80 shadow-card space-y-5 order-2 lg:order-1">
              <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
                <Layers className="w-6 h-6 text-amber-600" />
                <h3 className="font-heading font-bold text-lg text-navy">Why Wix Studio?</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Wix Studio represents a revolutionary leap in professional web building. It gives us precise CSS responsive control while empowering your marketing team with total autonomy over daily content, e-commerce products, and customer communications.
              </p>
              <div className="p-3 bg-amber-50 rounded-xl text-xs text-amber-900 border border-amber-100 font-medium">
                No developer needed for product uploads, blog posting, or discount code campaigns.
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
              <div className="flex items-center gap-2.5">
                <Badge platform="Wix" size="md" />
                <span className="text-xs font-mono text-amber-700 font-bold uppercase tracking-wider">Wix Studio Certified Agency</span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy">
                Wix Studio Websites & E-Commerce
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Dynamic, visually engaging websites designed to convert. We customize Wix Studio layouts down to the pixel, wire up dynamic databases, and integrate Wix Stores, Bookings, and automated CRM workflows.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Fluid responsive layout design across desktop, tablet & mobile',
                  'Wix Stores e-commerce catalog, shipping & checkout',
                  'Wix Bookings for appointments, classes & consultations',
                  'Custom Velo JavaScript interactions & database filtering',
                  'Customer account portals & members-only content hubs',
                  'Full video walkthrough training for your internal staff',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Button href="/contact?platform=Wix" variant="primary" size="md" className="bg-amber-600 hover:bg-amber-700">
                  <span>Inquire for Wix Studio</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <span className="text-xs text-slate-400 font-mono">Typically 3 – 4 Weeks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service 3: Squarespace */}
      <section id="squarespace" className="py-20 border-b border-surfaceBorder scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5">
                <Badge platform="Squarespace" size="md" />
                <span className="text-xs font-mono text-emerald-700 font-bold uppercase tracking-wider">Squarespace Expert Guild</span>
              </div>
              <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy">
                Squarespace Design & Boutique Portfolios
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                For creative professionals, architects, interior designers, consultants, and luxury boutique services, Squarespace provides aesthetic minimalism, world-class typography, and zero-maintenance peace of mind.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  'Editorial design compositions with pristine typography pairs',
                  'Fluid Engine bespoke styling and custom CSS extensions',
                  'Immersive full-bleed project galleries and case studies',
                  'Zero server maintenance or security patch overhead',
                  'Integrated newsletter capture & automated email campaigns',
                  'Effortless client self-editing on web and mobile app',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <Button href="/contact?platform=Squarespace" variant="primary" size="md" className="bg-emerald-600 hover:bg-emerald-700">
                  <span>Inquire for Squarespace</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
                <span className="text-xs text-slate-400 font-mono">Typically 2 – 3 Weeks</span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-emerald-950 p-8 rounded-2xl border border-emerald-800 shadow-premium text-white space-y-5">
              <div className="flex items-center gap-3 pb-4 border-b border-emerald-800">
                <Layout className="w-6 h-6 text-emerald-400" />
                <h3 className="font-heading font-bold text-lg text-white">Ideal For</h3>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-emerald-100">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">&bull;</span>
                  <span>Architectural practices & spatial interior design studios</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">&bull;</span>
                  <span>Creative directors, photographers & fine artists</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">&bull;</span>
                  <span>Executive consultancies, legal firms & boutique agencies</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">&bull;</span>
                  <span>Brands wanting a gorgeous web presence without ongoing IT staff</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Comparison Section */}
      <PlatformComparisonSection />
    </div>
  );
}
