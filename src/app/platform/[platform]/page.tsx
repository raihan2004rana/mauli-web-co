import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ExternalLink, 
  Layers, 
  Clock, 
  ShieldCheck, 
  Zap,
  Code2,
  Layout,
  Compass,
  SearchCheck,
  Calendar
} from 'lucide-react';
import { PlatformScheduleCalendar } from '@/components/platform/PlatformScheduleCalendar';

interface PlatformPageProps {
  params: { platform: string };
}

interface PlatformConfig {
  id: string;
  name: string;
  tagline: string;
  badge: string;
  headline: string;
  subheadline: string;
  icon: any;
  themeColor: string;
  themeBg: string;
  accentGradient: string;
  buttonClass: string;
  cardBg: string;
  textColor: string;
  specs: { label: string; value: string }[];
  projects: {
    title: string;
    category: string;
    shortDesc: string;
    image: string;
    metrics: string;
    technologies: string[];
    link: string;
  }[];
  pricing: {
    tier: string;
    price: number;
    timeline: string;
    revisions: string;
    description: string;
    features: string[];
    isPopular?: boolean;
    purchaseUrl: string;
  }[];
  faqs: { q: string; a: string }[];
}

const PLATFORM_DATA: Record<string, PlatformConfig> = {
  custom: {
    id: 'custom',
    name: 'Custom Next.js & SaaS',
    tagline: 'High-Performance Bespoke Web Engineering',
    badge: 'Enterprise Architecture',
    headline: 'Custom-Coded Platforms With Complete Independence',
    subheadline: 'Engineered with Next.js 14 App Router, TypeScript, Tailwind CSS, and edge microservices for businesses requiring bespoke logic, sub-second speed, and 100% source code ownership.',
    icon: Code2,
    themeColor: '#60A5FA',
    themeBg: 'bg-[#172554]',
    accentGradient: 'from-[#1E3A8A] via-[#2563EB] to-[#172554]',
    buttonClass: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white shadow-lg',
    cardBg: 'bg-[#1E40AF]/30 border-blue-400/30',
    textColor: 'text-white',
    specs: [
      { label: 'Speed Benchmark', value: '100 / 100 Core Web Vitals' },
      { label: 'Source Code Rights', value: '100% Full Git Ownership' },
      { label: 'Edge Latency', value: '< 200ms Global TTFB' },
      { label: 'Platform Lock-in', value: 'Zero (Docker / Vercel / Node)' },
    ],
    projects: [
      {
        title: 'FlowPilot SaaS Portal',
        category: 'Web Applications',
        shortDesc: 'B2B enterprise analytics engine with real-time websocket pipelines and bespoke RBAC.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        metrics: '99.99% Uptime • Sub-100ms Hydration',
        technologies: ['Next.js 14', 'TypeScript', 'Tailwind', 'MongoDB', 'Edge APIs'],
        link: '/portfolio/flowpilot',
      },
      {
        title: 'Apex Capital Management',
        category: 'Fintech Portal',
        shortDesc: 'Institutional private equity portal with dynamic portfolio analytics and secure client vaults.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        metrics: '100/100 Lighthouse Performance',
        technologies: ['Next.js App Router', 'Server Components', 'Tailwind CSS'],
        link: '/portfolio/maison-elora',
      },
    ],
    pricing: [
      {
        tier: 'Custom Flagship Web App',
        price: 3450,
        timeline: '2 – 3 Weeks',
        revisions: 'Unlimited during sprint',
        description: 'Bespoke custom-coded platform engineered from Figma with sub-second performance.',
        features: [
          'Full Next.js 14 App Router + TypeScript setup',
          'Tailwind CSS & Framer Motion bespoke animations',
          'Serverless edge database & API integration',
          'Complete GitHub repository transfer upon launch',
          '100/100 Google Core Web Vitals optimization',
        ],
        isPopular: true,
        purchaseUrl: '/contact?service=custom-web-app',
      },
      {
        tier: 'Full Enterprise SaaS Suite',
        price: 5800,
        timeline: '4 – 6 Weeks',
        revisions: 'Full sprint governance',
        description: 'Complex multi-tenant web application, subscription auth, and custom dashboards.',
        features: [
          'Enterprise role-based authentication (RBAC)',
          'Stripe billing & customer subscription portal',
          'Real-time data visualization grid',
          'Production DevOps deployment & CI/CD pipeline',
          '30-day post-launch architectural support',
        ],
        purchaseUrl: '/contact?service=custom-enterprise-saas',
      },
    ],
    faqs: [
      {
        q: 'Do I receive full source code ownership?',
        a: 'Yes, 100%. Upon deployment, we transfer full Git repository ownership and environment credentials to your team. There are zero licensing fees or platform lock-in.',
      },
      {
        q: 'Where can our custom Next.js application be hosted?',
        a: 'Anywhere standard Node.js or serverless runs: Vercel, AWS, Google Cloud, DigitalOcean, or your private servers.',
      },
    ],
  },
  wix: {
    id: 'wix',
    name: 'Wix Studio Flagships',
    tagline: 'Dynamic Proportional Canvases & Fluid Commerce',
    badge: 'Visual Design Freedom',
    headline: 'Wix Studio Websites Engineered for High-Growth Brands',
    subheadline: 'Crafted on Wix Studio’s advanced responsive design engine. Combines fluid typography, custom CSS animations, and seamless marketing team independence without touching code.',
    icon: Layout,
    themeColor: '#FFD84D',
    themeBg: 'bg-[#18181B]',
    accentGradient: 'from-[#18181B] via-[#27272A] to-[#09090B]',
    buttonClass: 'bg-[#FFD84D] hover:bg-[#ffe066] text-[#151515] font-black',
    cardBg: 'bg-[#FFD84D]/10 border-[#FFD84D]/30',
    textColor: 'text-white',
    specs: [
      { label: 'Global CDN Delivery', value: 'Sub-Second Global Edge' },
      { label: 'Client Autonomy', value: '100% No-Code Content Editing' },
      { label: 'Server Maintenance', value: 'Zero Infrastructure Overhead' },
      { label: 'Animation Physics', value: 'Custom Velo & Fluid Breakpoints' },
    ],
    projects: [
      {
        title: 'Maison Élora Luxury Storefront',
        category: 'High-Fashion E-commerce',
        shortDesc: 'Bespoke Parisian lookbook storefront with synchronized inventory and fluid checkout.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
        metrics: '35% Higher Mobile Conversion Rate',
        technologies: ['Wix Studio', 'Velo JS', 'Wix Stores', 'Custom CSS'],
        link: '/portfolio/maison-elora',
      },
      {
        title: 'Verde Living Organic Platform',
        category: 'Wellness & Bookings',
        shortDesc: 'Subscription wellness portal with integrated appointment booking calendars.',
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Automated 24/7 Booking Engine',
        technologies: ['Wix Studio', 'Wix Bookings', 'CMS Collections'],
        link: '/portfolio/verde-living',
      },
    ],
    pricing: [
      {
        tier: 'Wix Studio Business Flagship',
        price: 1450,
        timeline: '7 – 10 Days',
        revisions: '3 Rounds Included',
        description: 'Complete high-design company website tailored to your brand aesthetic.',
        features: [
          'Up to 6 custom designed responsive pages',
          'Proportional fluid typography across desktop & mobile',
          'Interactive contact & lead qualification forms',
          'SEO schema markup and Google Search Console indexing',
          'Live recorded 1-on-1 team training session',
        ],
        isPopular: true,
        purchaseUrl: '/services/wix-business-website',
      },
      {
        tier: 'Wix Studio E-Commerce Atelier',
        price: 2250,
        timeline: '14 – 18 Days',
        revisions: '5 Rounds Included',
        description: 'Full-featured online store with multi-currency payment checkout.',
        features: [
          'Product catalog setup (up to 30 initial products)',
          'Automated shipping rates & tax calculator integration',
          'Custom micro-interactions and visual lookbooks',
          'Customer account portals and order tracking',
          'Abandoned cart recovery automation',
        ],
        purchaseUrl: '/services/wix-business-website',
      },
    ],
    faqs: [
      {
        q: 'Can our internal marketing team update text and images easily?',
        a: 'Yes! Wix Studio provides a dedicated Visual Editor mode where your team can edit copy, replace imagery, and publish blog articles without risking layout breakage.',
      },
      {
        q: 'Is Wix Studio fast enough for international SEO?',
        a: 'Absolutely. Wix Studio runs on AWS and Google multi-cloud CDN with automatic WebP conversion, HTTP/3, and sub-second global caching.',
      },
    ],
  },
  squarespace: {
    id: 'squarespace',
    name: 'Squarespace 7.1 Portfolios',
    tagline: 'Curated Editorial Monographs & Luxury Boutiques',
    badge: 'Editorial Standard',
    headline: 'Immaculate Typography & Curated Monograph Portfolios',
    subheadline: 'Designed on Squarespace 7.1 Fluid Engine. Perfect for architects, interior design studios, fine artists, and boutique consulting ateliers who demand editorial elegance with zero maintenance.',
    icon: Compass,
    themeColor: '#34D399',
    themeBg: 'bg-[#064E3B]',
    accentGradient: 'from-[#064E3B] via-[#0D9488] to-[#022C22]',
    buttonClass: 'bg-[#10B981] hover:bg-[#059669] text-white font-black',
    cardBg: 'bg-[#0D9488]/20 border-emerald-400/30',
    textColor: 'text-white',
    specs: [
      { label: 'Hosting & Security', value: '100% Fully Managed by Squarespace' },
      { label: 'Typography Standard', value: 'Curated Editorial Typekit Grids' },
      { label: 'Maintenance Requirement', value: 'Zero Security Patches or Plugins' },
      { label: 'Mobile Optimization', value: 'Pixel-Perfect Fluid Engine' },
    ],
    projects: [
      {
        title: 'Atelier North Architecture',
        category: 'Architecture Portfolio',
        shortDesc: 'Minimalist Nordic architecture monograph highlighting spatial narratives and full-bleed imagery.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Gallery-Grade Architectural Monograph',
        technologies: ['Squarespace 7.1', 'Fluid Engine', 'Custom Typekit', 'Interactive Blueprint Overlays'],
        link: '/portfolio/atelier-north',
      },
      {
        title: 'Solstice Luxury Atelier',
        category: 'Boutique Consultancy',
        shortDesc: 'Editorial advisory portfolio with bespoke scheduling and publication archives.',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
        metrics: '100% Clean Editorial Layout',
        technologies: ['Squarespace 7.1', 'Acuity Scheduling', 'Editorial Blog Engine'],
        link: '/portfolio/solstice-wellness',
      },
    ],
    pricing: [
      {
        tier: 'Squarespace Editorial Showcase',
        price: 1250,
        timeline: '5 – 7 Days',
        revisions: '3 Rounds Included',
        description: 'Museum-grade editorial portfolio showcasing your creative or architectural works.',
        features: [
          'Up to 5 bespoke gallery pages and case study templates',
          'Curated typography hierarchy and spacing rhythm',
          'Automated inquiry routing and contact integration',
          'Full-bleed image galleries with lightbox zoom',
          'Domain connection and platform handoff walk-through',
        ],
        isPopular: true,
        purchaseUrl: '/contact?service=squarespace-portfolio',
      },
      {
        tier: 'Squarespace Commerce Atelier',
        price: 1950,
        timeline: '10 – 14 Days',
        revisions: '4 Rounds Included',
        description: 'Editorial storefront combining luxury visual storytelling with integrated checkout.',
        features: [
          'Storefront setup with up to 20 initial monograph items',
          'Stripe, PayPal, and Apple Pay payment processing',
          'Custom appointment scheduling integration',
          'Bespoke digital press kit and publication archive',
          'Automated customer transaction emails',
        ],
        purchaseUrl: '/contact?service=squarespace-commerce',
      },
    ],
    faqs: [
      {
        q: 'Why choose Squarespace over Custom Code?',
        a: 'If your business needs a pristine editorial monograph or visual portfolio with zero ongoing software updates, zero security vulnerabilities, and simple blogging, Squarespace is unbeatable.',
      },
      {
        q: 'Can I connect my own custom domain?',
        a: 'Yes, we configure your DNS records to connect your existing domain seamlessly, complete with free SSL certificates.',
      },
    ],
  },
  seo: {
    id: 'seo',
    name: 'SEO & Speed Performance',
    tagline: 'Core Web Vitals Benchmark & Search Authority',
    badge: 'Growth Engineering',
    headline: 'Technical SEO & Sub-Second Speed Optimization',
    subheadline: 'Elevate your organic ranking and conversion rates. We engineer sub-500ms server response times, optimize Core Web Vitals, implement structured JSON-LD schema, and build international search authority.',
    icon: SearchCheck,
    themeColor: '#FFD84D',
    themeBg: 'bg-[#18181B]',
    accentGradient: 'from-[#18181B] via-[#27272A] to-[#09090B]',
    buttonClass: 'bg-[#FFD84D] hover:bg-[#FDE047] text-black font-black',
    cardBg: 'bg-white/5 border-yellow-400/30',
    textColor: 'text-white',
    specs: [
      { label: 'Target Lighthouse Score', value: '95 – 100 Performance' },
      { label: 'Time to First Byte (TTFB)', value: 'Sub-400ms Globally' },
      { label: 'Search Indexing Guarantee', value: '100% Validated Schema.org' },
      { label: 'Audit Rigor', value: 'Full Technical & Keyword Audit' },
    ],
    projects: [
      {
        title: 'Core Web Vitals 100/100 Overhaul',
        category: 'Speed Optimization',
        shortDesc: 'Reduced LCP from 4.2s to 0.8s on high-traffic e-commerce portal, lifting conversions by 28%.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        metrics: '0.8s LCP • 0 Cumulative Layout Shift',
        technologies: ['Next.js Image CDN', 'Edge Caching', 'Asset Minification'],
        link: '/portfolio/maison-elora',
      },
      {
        title: 'International SEO Architecture',
        category: 'Organic Authority',
        shortDesc: 'Structured hreflang, multi-lingual sitemaps, and rich snippet schemas for global consultancy.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        metrics: '140% Increase in Qualified Organic Inquiries',
        technologies: ['JSON-LD Schema', 'Hreflang Tags', 'Dynamic Sitemaps'],
        link: '/portfolio/flowpilot',
      },
    ],
    pricing: [
      {
        tier: 'Comprehensive Technical SEO & Speed Audit',
        price: 450,
        timeline: '3 – 5 Days',
        revisions: 'Full report & walk-through',
        description: 'Deep-dive architectural inspection uncovering indexation blockers and performance leaks.',
        features: [
          'Full Core Web Vitals diagnostic (LCP, FID, CLS, INP)',
          'Structured data (JSON-LD) schema validation',
          'Mobile responsiveness and crawl budget optimization',
          'Actionable code-level remediation blueprint',
          '30-minute executive summary video walkthrough',
        ],
        isPopular: true,
        purchaseUrl: '/contact?service=seo-speed-audit',
      },
      {
        tier: 'Monthly Authority & Performance Engine',
        price: 850,
        timeline: 'Ongoing Monthly Sprint',
        revisions: 'Continuous monthly optimization',
        description: 'Dedicated ongoing search rankings defense, technical speed tuning, and content strategy.',
        features: [
          'Continuous Core Web Vitals monitoring and maintenance',
          'Monthly technical SEO adjustments and schema updates',
          'Target keyword ranking tracking and competitor analysis',
          'Quarterly conversion rate optimization (CRO) testing',
          'Direct Slack channel access to our senior engineers',
        ],
        purchaseUrl: '/contact?service=seo-monthly-engine',
      },
    ],
    faqs: [
      {
        q: 'How fast can we see results from a speed optimization sprint?',
        a: 'Core Web Vitals scores and Lighthouse improvements are immediate upon deployment. Google search console reflecting the field data updates within 14 to 28 days.',
      },
      {
        q: 'Can you optimize existing Wix or Squarespace sites?',
        a: 'Yes! We optimize image payloads, asset loading sequences, mobile responsiveness, and clean up third-party script bloat across all supported platforms.',
      },
    ],
  },
};

export function generateStaticParams() {
  return [
    { platform: 'custom' },
    { platform: 'wix' },
    { platform: 'squarespace' },
    { platform: 'seo' },
  ];
}

export function generateMetadata({ params }: PlatformPageProps): Metadata {
  const p = PLATFORM_DATA[params.platform.toLowerCase()];
  if (!p) {
    return { title: 'Platform | MAULI WEB CO.' };
  }

  return {
    title: `${p.name} — Dedicated Agency Hub | MAULI WEB CO.`,
    description: p.subheadline,
  };
}

export default function DedicatedPlatformPage({ params }: PlatformPageProps) {
  const platform = PLATFORM_DATA[params.platform.toLowerCase()];

  if (!platform) {
    notFound();
  }

  const Icon = platform.icon;

  return (
    <div className={`min-h-screen ${platform.themeBg} ${platform.textColor} pt-32 pb-32 relative overflow-hidden transition-colors duration-500`}>
      
      {/* Background Architectural Ambient Glow */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] blur-[150px] opacity-40 pointer-events-none rounded-full"
        style={{ backgroundColor: platform.themeColor }}
      />
      
      {/* Subtle blueprint grid overlay */}
      <div className="absolute inset-0 bg-subtle-grid opacity-15 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between border-b border-white/10 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-white/70 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Agency Dashboard</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: platform.themeColor }} />
            <span className="text-white/60">Dedicated Platform Universe</span>
          </div>
        </div>

        {/* Hero Section Immersed in Platform Color */}
        <div className="max-w-4xl space-y-6">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-sm">
            <Icon className="w-4 h-4" style={{ color: platform.themeColor }} />
            <span className="text-xs font-mono uppercase tracking-wider font-bold">
              {platform.badge}
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-heading font-black tracking-tight leading-[1.05]">
            {platform.headline}
          </h1>

          <p className="text-base sm:text-xl text-white/80 font-normal leading-relaxed max-w-2xl">
            {platform.subheadline}
          </p>

          {/* Quick Platform Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
            {platform.specs.map((s, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-2xl border backdrop-blur-md ${platform.cardBg}`}
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-white/60 block">
                  {s.label}
                </span>
                <strong className="text-sm sm:text-base font-bold text-white block mt-1">
                  {s.value}
                </strong>
              </div>
            ))}
          </div>

          {/* Quick CTA Anchors */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#platform-schedule"
              className={`px-8 py-3.5 rounded-full text-xs font-heading font-black uppercase tracking-wider transition-all shadow-xl ${platform.buttonClass}`}
            >
              <span>Schedule {platform.name} Call &rarr;</span>
            </a>
            <a
              href="#platform-pricing"
              className="px-6 py-3.5 rounded-full text-xs font-mono uppercase tracking-wider bg-white/10 hover:bg-white/20 text-white border border-white/15 transition-colors"
            >
              <span>Review Pricing Packages</span>
            </a>
          </div>
        </div>

        {/* 1. PLATFORM EXCLUSIVE PROJECTS SHOWCASE */}
        <div className="space-y-8 pt-10 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest block" style={{ color: platform.themeColor }}>
                Verified Deployments
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-black mt-1">
                {platform.name} Project Showcase
              </h2>
            </div>
            <p className="text-xs text-white/60 max-w-sm">
              Explore real projects architected strictly using our verified {platform.name} methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {platform.projects.map((proj, idx) => (
              <div 
                key={idx} 
                className={`rounded-3xl border overflow-hidden backdrop-blur-md group transition-all duration-300 hover:-translate-y-1 ${platform.cardBg}`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-black/40">
                  <Image
                    src={proj.image}
                    alt={proj.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase border border-white/10">
                    {proj.category}
                  </div>
                </div>

                <div className="p-6 sm:p-8 space-y-4">
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-white group-hover:text-white/90">
                      {proj.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed mt-1">
                      {proj.shortDesc}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{proj.metrics}</span>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.technologies.map((t, i) => (
                      <span 
                        key={i} 
                        className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-white/10 border border-white/10 text-white/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={proj.link}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-white hover:underline"
                    >
                      <span>Inspect Case Study</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. PLATFORM EXCLUSIVE PRICING PACKAGES */}
        <div id="platform-pricing" className="space-y-8 pt-10 border-t border-white/10 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest block" style={{ color: platform.themeColor }}>
              Investment Structure
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-black">
              Fixed-Price {platform.name} Packages
            </h2>
            <p className="text-xs sm:text-sm text-white/70">
              Clear deliverables, fixed pricing, and guaranteed delivery timelines. Zero surprise development invoices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {platform.pricing.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 border backdrop-blur-md flex flex-col justify-between relative ${platform.cardBg} ${
                  pkg.isPopular ? 'ring-2 ring-white/40 shadow-2xl' : ''
                }`}
              >
                {pkg.isPopular && (
                  <span 
                    className="absolute -top-3.5 right-8 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider text-black shadow-lg"
                    style={{ backgroundColor: platform.themeColor }}
                  >
                    Recommended Choice
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-heading font-bold text-white">
                      {pkg.tier}
                    </h3>
                    <p className="text-xs text-white/70 mt-1">
                      {pkg.description}
                    </p>
                  </div>

                  {/* Price Banner */}
                  <div className="flex items-baseline gap-2 pb-4 border-b border-white/10">
                    <span className="text-4xl sm:text-5xl font-heading font-black text-white">
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span className="text-xs font-mono text-white/60">USD Fixed</span>
                  </div>

                  {/* Delivery & Scope */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-white/50 block text-[10px]">Timeline:</span>
                      <strong className="text-white">{pkg.timeline}</strong>
                    </div>
                    <div className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                      <span className="text-white/50 block text-[10px]">Revisions:</span>
                      <strong className="text-white">{pkg.revisions}</strong>
                    </div>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-2.5 pt-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-white/50 block">
                      Included Deliverables:
                    </span>
                    {pkg.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs text-white/90">
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: platform.themeColor }} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <Link
                    href={pkg.purchaseUrl}
                    className={`w-full py-3.5 px-6 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${platform.buttonClass}`}
                  >
                    <span>Initiate {pkg.tier} &rarr;</span>
                  </Link>
                </div>

              </div>
            ))}
          </div>
        </div>

        {/* 3. PLATFORM SPECIFIC INTERACTIVE SCHEDULE CALENDAR */}
        <div id="platform-schedule" className="pt-10 border-t border-white/10 scroll-mt-24">
          <PlatformScheduleCalendar
            platformName={platform.name}
            themeColor={platform.themeColor}
            themeBg={platform.themeBg}
            buttonClass={platform.buttonClass}
          />
        </div>

        {/* 4. PLATFORM SPECIFIC FAQS */}
        <div className="space-y-6 pt-10 border-t border-white/10 max-w-4xl mx-auto">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest block" style={{ color: platform.themeColor }}>
              Clarity & Transparency
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white">
              {platform.name} FAQs
            </h3>
          </div>

          <div className="space-y-4">
            {platform.faqs.map((faq, idx) => (
              <div 
                key={idx}
                className={`p-6 rounded-2xl border backdrop-blur-md space-y-2 ${platform.cardBg}`}
              >
                <h4 className="font-heading font-bold text-base text-white">
                  {faq.q}
                </h4>
                <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
