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
import { PlatformHeroBackground, PlatformHeroVisual } from '@/components/platform/PlatformHeroVisual';
import { ProjectPillCard } from '@/components/portfolio/ProjectPillCard';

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
    themeColor: '#FFFF00',
    themeBg: 'bg-[#0000FF]',
    accentGradient: 'from-[#0000FF] via-[#0000CC] to-[#000099]',
    buttonClass: 'bg-[#FFFF00] hover:bg-[#E6E600] text-[#151515] font-black shadow-lg',
    cardBg: 'bg-white/10 border-white/20',
    textColor: 'text-white',
    specs: [
      { label: 'Speed Benchmark', value: '100 / 100 Core Web Vitals' },
      { label: 'Source Code Rights', value: '100% Full Git Ownership' },
      { label: 'Edge Latency', value: '< 200ms Global TTFB' },
      { label: 'Platform Lock-in', value: 'Zero (Docker / Vercel / Node)' },
    ],
    projects: [
      {
        title: 'SaaS — Enterprise Cloud Analytics',
        category: 'Next.js 14 Web App',
        shortDesc: 'B2B enterprise analytics engine with real-time telemetry and bespoke role-based access.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        metrics: '99.99% Uptime • Sub-100ms Hydration',
        technologies: ['Next.js 14', 'TypeScript', 'Tailwind', 'MongoDB', 'Edge APIs'],
        link: '/portfolio/flowpilot',
      },
      {
        title: 'AI Platform’s Onboarding Engine',
        category: 'Next.js SaaS Portal',
        shortDesc: 'Dark mode AI workflow orchestrator with reactive canvas pipelines and billing dashboards.',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Instant Webhook Processing',
        technologies: ['Next.js App Router', 'TypeScript', 'Framer Motion'],
        link: '/portfolio/flowpilot',
      },
      {
        title: 'Lattice — HR & Workforce Portal',
        category: 'Enterprise Dashboard',
        shortDesc: 'High-volume employee engagement, performance review, and organizational directory portal.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        metrics: '100/100 Core Web Vitals',
        technologies: ['React 19', 'Server Actions', 'PostgreSQL'],
        link: '/portfolio/flowpilot',
      },
      {
        title: 'Apex Capital — FinTech Dashboard',
        category: 'Private Equity Portal',
        shortDesc: 'Institutional private wealth management portal with real-time asset allocations.',
        image: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Sub-200ms Global Latency',
        technologies: ['Next.js 14', 'Tailwind CSS', 'Edge APIs'],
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
    themeColor: '#151515',
    themeBg: 'bg-[#CCFF00]',
    accentGradient: 'from-[#CCFF00] via-[#b8e600] to-[#a3cc00]',
    buttonClass: 'bg-[#151515] hover:bg-black text-[#CCFF00] font-black shadow-xl',
    cardBg: 'bg-black/10 border-black/15 text-[#151515]',
    textColor: 'text-[#151515]',
    specs: [
      { label: 'Global CDN Delivery', value: 'Sub-Second Global Edge' },
      { label: 'Client Autonomy', value: '100% No-Code Content Editing' },
      { label: 'Server Maintenance', value: 'Zero Infrastructure Overhead' },
      { label: 'Animation Physics', value: 'Custom Velo & Fluid Breakpoints' },
    ],
    projects: [
      {
        title: 'Maison Élora — High-Fashion E-Commerce',
        category: 'Wix Studio Storefront',
        shortDesc: 'Bespoke Parisian lookbook storefront with synchronized inventory and fluid checkout.',
        image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
        metrics: '35% Higher Mobile Conversion Rate',
        technologies: ['Wix Studio', 'Velo JS', 'Wix Stores', 'Custom CSS'],
        link: '/portfolio/maison-elora',
      },
      {
        title: 'Social Media & Creator Community App',
        category: 'Wix Studio Web Portal',
        shortDesc: 'Dynamic creator ecosystem with subscription paywalls and interactive video feeds.',
        image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
        metrics: '100% Fluid Breakpoints',
        technologies: ['Wix Studio', 'Velo JS', 'CMS Collections'],
        link: '/portfolio/maison-elora',
      },
      {
        title: 'Verde Living — Wellness & Booking Portal',
        category: 'Wix Studio Platform',
        shortDesc: 'Subscription wellness portal with integrated appointment booking calendars.',
        image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Automated 24/7 Booking Engine',
        technologies: ['Wix Studio', 'Wix Bookings', 'CMS Collections'],
        link: '/portfolio/verde-living',
      },
      {
        title: 'Vanguard Robotics — Industrial Showcase',
        category: 'Wix Studio Portfolio',
        shortDesc: 'Interactive robotics engineering monograph with custom fluid animations.',
        image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Sub-second CDN Delivery',
        technologies: ['Wix Studio', 'Custom CSS', 'Velo JS'],
        link: '/portfolio/flowpilot',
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
    themeColor: '#151515',
    themeBg: 'bg-[#FFFF00]',
    accentGradient: 'from-[#FFFF00] via-[#FFEE00] to-[#E6E600]',
    buttonClass: 'bg-[#151515] hover:bg-black text-[#FFFF00] font-black shadow-xl',
    cardBg: 'bg-black/10 border-black/15 text-[#151515]',
    textColor: 'text-[#151515]',
    specs: [
      { label: 'Hosting & Security', value: '100% Fully Managed by Squarespace' },
      { label: 'Typography Standard', value: 'Curated Editorial Typekit Grids' },
      { label: 'Maintenance Requirement', value: 'Zero Security Patches or Plugins' },
      { label: 'Mobile Optimization', value: 'Pixel-Perfect Fluid Engine' },
    ],
    projects: [
      {
        title: 'Atelier North — Architecture Monograph',
        category: 'Squarespace 7.1 Fluid',
        shortDesc: 'Minimalist Nordic architecture monograph highlighting spatial narratives and full-bleed imagery.',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Gallery-Grade Architectural Monograph',
        technologies: ['Squarespace 7.1', 'Fluid Engine', 'Custom Typekit', 'Interactive Blueprint Overlays'],
        link: '/portfolio/atelier-north',
      },
      {
        title: 'Every Piece of Art Tells a Story — Gallery',
        category: 'Squarespace Exhibition',
        shortDesc: 'Curated editorial monograph showcasing contemporary fine art and sculptures.',
        image: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Zero-Maintenance Editorial Layout',
        technologies: ['Squarespace 7.1', 'Typekit Grids', 'Custom Gallery CSS'],
        link: '/portfolio/atelier-north',
      },
      {
        title: 'AR Tool & Creative Optics Exhibition',
        category: 'Squarespace Portfolio',
        shortDesc: 'Immersive product narrative with full-width responsive media interactions.',
        image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Sub-second Fluid Engine Rendering',
        technologies: ['Squarespace 7.1', 'Fluid Engine', 'Media Blocks'],
        link: '/portfolio/solstice-wellness',
      },
      {
        title: 'Solstice Advisory — Fine Art Monograph',
        category: 'Squarespace Atelier',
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
    themeColor: '#FFFF00',
    themeBg: 'bg-[#18181B]',
    accentGradient: 'from-[#18181B] via-[#27272A] to-[#09090B]',
    buttonClass: 'bg-[#FFFF00] hover:bg-[#FFEE00] text-black font-black',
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
        title: 'Core Web Vitals 100/100 Speed Overhaul',
        category: 'Technical Performance',
        shortDesc: 'Reduced LCP from 4.2s to 0.8s on high-traffic e-commerce portal, lifting conversions by 28%.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        metrics: '0.8s LCP • 0 Cumulative Layout Shift',
        technologies: ['Next.js Image CDN', 'Edge Caching', 'Asset Minification'],
        link: '/portfolio/maison-elora',
      },
      {
        title: 'International SEO & Search Indexing Engine',
        category: 'Organic Authority',
        shortDesc: 'Structured hreflang, multi-lingual sitemaps, and rich snippet schemas for global consultancy.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        metrics: '140% Increase in Qualified Organic Inquiries',
        technologies: ['JSON-LD Schema', 'Hreflang Tags', 'Dynamic Sitemaps'],
        link: '/portfolio/flowpilot',
      },
      {
        title: 'Sub-350ms Global TTFB Infrastructure',
        category: 'Edge Performance',
        shortDesc: 'Global edge network cache routing delivering sub-second response times worldwide.',
        image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
        metrics: 'Sub-350ms TTFB Worldwide',
        technologies: ['Cloudflare Edge', 'Next.js Dynamic Cache', 'Brotli Compression'],
        link: '/portfolio/flowpilot',
      },
      {
        title: 'Enterprise Conversion Rate Optimization',
        category: 'CRO & Analytics',
        shortDesc: 'Behavioral analytics mapping, checkout funnel redesign, and 34% conversion lift.',
        image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
        metrics: '+34% Checkout Conversion Lift',
        technologies: ['Heatmap Telemetry', 'A/B Testing Engine', 'Event Tracking'],
        link: '/portfolio/maison-elora',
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
  const isLight = platform.id === 'wix' || platform.id === 'squarespace';

  return (
    <div className={`min-h-screen ${platform.themeBg} ${isLight ? 'text-[#151515]' : platform.textColor} pt-32 pb-32 relative overflow-hidden transition-colors duration-500`}>
      
      {/* Clean Architectural Hero Background (Dot Matrix, Luminous Highlights & Concentric Rings) */}
      <PlatformHeroBackground platformId={platform.id} isLight={isLight} />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20">
        
        {/* Navigation Breadcrumb */}
        <div className={`flex items-center justify-between border-b ${isLight ? 'border-black/10' : 'border-white/15'} pb-6`}>
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${isLight ? 'text-black/75 hover:text-black' : 'text-white/75 hover:text-white'} transition-colors`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Agency Dashboard</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: isLight ? '#151515' : platform.themeColor }} />
            <span className={isLight ? 'text-black/65' : 'text-white/70'}>Dedicated Platform Universe</span>
          </div>
        </div>

        {/* Clean 12-Column Asymmetric Hero Stage */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy & CTA Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full ${isLight ? 'bg-white/70 border border-black/10 text-[#151515] shadow-xs' : 'bg-white/10 border border-white/20 text-white'} backdrop-blur-md`}>
                <Icon className="w-4 h-4" style={{ color: isLight ? '#151515' : platform.themeColor }} />
                <span className="text-xs font-mono uppercase tracking-wider font-bold">
                  {platform.badge}
                </span>
              </div>

              <h1 className={`text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-heading font-black tracking-tight leading-[1.04] ${isLight ? 'text-[#151515]' : 'text-white'}`}>
                {platform.headline}
              </h1>

              <p className={`text-base sm:text-lg font-normal leading-relaxed max-w-2xl ${isLight ? 'text-black/80' : 'text-white/85'}`}>
                {platform.subheadline}
              </p>

              {/* Quick CTA Anchors */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#platform-schedule"
                  className={`px-8 py-4 rounded-full text-xs font-heading font-black uppercase tracking-wider transition-all shadow-xl ${platform.buttonClass}`}
                >
                  <span>Schedule {platform.name} Call &rarr;</span>
                </a>
                <a
                  href="#platform-pricing"
                  className={`px-6 py-4 rounded-full text-xs font-mono uppercase tracking-wider ${isLight ? 'bg-white/75 hover:bg-white text-[#151515] border border-black/10 shadow-xs' : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'} backdrop-blur-md transition-colors`}
                >
                  <span>Review Pricing Packages</span>
                </a>
              </div>
            </div>

            {/* Right Architectural Blueprint Visual Card */}
            <div className="lg:col-span-5">
              <PlatformHeroVisual
                platformId={platform.id}
                platformName={platform.name}
                isLight={isLight}
              />
            </div>
          </div>

          {/* Quick Platform Metrics Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
            {platform.specs.map((s, idx) => (
              <div 
                key={idx} 
                className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-transform hover:-translate-y-0.5 ${isLight ? 'bg-white/65 border-black/10 shadow-xs' : platform.cardBg}`}
              >
                <span className={`text-[10px] font-mono uppercase tracking-wider block ${isLight ? 'text-black/60' : 'text-white/65'}`}>
                  {s.label}
                </span>
                <strong className={`text-sm sm:text-base font-bold block mt-1 ${isLight ? 'text-[#151515]' : 'text-white'}`}>
                  {s.value}
                </strong>
              </div>
            ))}
          </div>
        </div>

        {/* 1. PLATFORM EXCLUSIVE PROJECTS SHOWCASE */}
        <div className={`space-y-8 pt-10 border-t ${isLight ? 'border-black/10' : 'border-white/10'}`}>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest block font-bold" style={{ color: isLight ? '#151515' : platform.themeColor }}>
                Verified Deployments
              </span>
              <h2 className={`text-3xl sm:text-4xl font-heading font-black mt-1 ${isLight ? 'text-[#151515]' : 'text-white'}`}>
                {platform.name} Project Showcase
              </h2>
            </div>
            <p className={`text-xs max-w-sm ${isLight ? 'text-black/70' : 'text-white/60'}`}>
              Explore real projects architected strictly using our verified {platform.name} methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {platform.projects.map((proj, idx) => (
              <ProjectPillCard
                key={idx}
                title={proj.title}
                category={proj.category}
                description={proj.shortDesc}
                metrics={proj.metrics}
                technologies={proj.technologies}
                image={proj.image}
                link={proj.link}
                platform={platform.name}
              />
            ))}
          </div>
        </div>

        {/* 2. PLATFORM EXCLUSIVE PRICING PACKAGES */}
        <div id="platform-pricing" className={`space-y-8 pt-10 border-t ${isLight ? 'border-black/10' : 'border-white/10'} scroll-mt-24`}>
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest block font-bold" style={{ color: isLight ? '#151515' : platform.themeColor }}>
              Investment Structure
            </span>
            <h2 className={`text-3xl sm:text-4xl font-heading font-black ${isLight ? 'text-[#151515]' : 'text-white'}`}>
              Fixed-Price {platform.name} Packages
            </h2>
            <p className={`text-xs sm:text-sm ${isLight ? 'text-black/70' : 'text-white/70'}`}>
              Clear deliverables, fixed pricing, and guaranteed delivery timelines. Zero surprise development invoices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {platform.pricing.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 border backdrop-blur-md flex flex-col justify-between relative ${
                  isLight ? 'bg-white text-[#151515] border-black/10 shadow-xl' : `${platform.cardBg} text-white`
                } ${
                  pkg.isPopular ? (isLight ? 'ring-2 ring-black/40 shadow-2xl' : 'ring-2 ring-white/40 shadow-2xl') : ''
                }`}
              >
                {pkg.isPopular && (
                  <span 
                    className={`absolute -top-3.5 right-8 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-lg ${
                      isLight ? 'bg-[#151515] text-[#FFFF00]' : 'bg-[#FFFF00] text-[#151515]'
                    }`}
                  >
                    Recommended Choice
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className={`text-2xl font-heading font-bold ${isLight ? 'text-[#151515]' : 'text-white'}`}>
                      {pkg.tier}
                    </h3>
                    <p className={`text-xs mt-1 ${isLight ? 'text-black/70' : 'text-white/70'}`}>
                      {pkg.description}
                    </p>
                  </div>

                  {/* Price Banner */}
                  <div className={`flex items-baseline gap-2 pb-4 border-b ${isLight ? 'border-black/10' : 'border-white/10'}`}>
                    <span className={`text-4xl sm:text-5xl font-heading font-black ${isLight ? 'text-[#151515]' : 'text-white'}`}>
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span className={`text-xs font-mono ${isLight ? 'text-black/60' : 'text-white/60'}`}>USD Fixed</span>
                  </div>

                  {/* Delivery & Scope */}
                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-black/5 border-black/10' : 'bg-white/5 border-white/10'}`}>
                      <span className={`block text-[10px] ${isLight ? 'text-black/50' : 'text-white/50'}`}>Timeline:</span>
                      <strong className={isLight ? 'text-[#151515]' : 'text-white'}>{pkg.timeline}</strong>
                    </div>
                    <div className={`p-2.5 rounded-xl border ${isLight ? 'bg-black/5 border-black/10' : 'bg-white/5 border-white/10'}`}>
                      <span className={`block text-[10px] ${isLight ? 'text-black/50' : 'text-white/50'}`}>Revisions:</span>
                      <strong className={isLight ? 'text-[#151515]' : 'text-white'}>{pkg.revisions}</strong>
                    </div>
                  </div>

                  {/* Checklist */}
                  <div className="space-y-2.5 pt-2">
                    <span className={`text-[10px] font-mono uppercase tracking-wider block ${isLight ? 'text-black/50' : 'text-white/50'}`}>
                      Included Deliverables:
                    </span>
                    {pkg.features.map((feat, i) => (
                      <div key={i} className={`flex items-start gap-2.5 text-xs ${isLight ? 'text-black/90' : 'text-white/90'}`}>
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: isLight ? '#151515' : platform.themeColor }} />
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
        <div id="platform-schedule" className={`pt-16 border-t ${isLight ? 'border-black/10' : 'border-white/15'} scroll-mt-24 space-y-8`}>
          <div className="text-center space-y-2">
            <span className={`text-sm sm:text-base font-medium block tracking-wide ${isLight ? 'text-black/70' : 'text-white/70'}`}>
              Free consultation
            </span>
            <h2 className={`text-3xl sm:text-5xl font-heading font-black tracking-tight ${isLight ? 'text-[#151515]' : 'text-white'}`}>
              Let&apos;s have a chat about your project
            </h2>
          </div>

          <PlatformScheduleCalendar
            platformName={platform.name}
            themeColor={platform.themeColor}
            themeBg={platform.themeBg}
            buttonClass={platform.buttonClass}
          />
        </div>

        {/* 4. PLATFORM SPECIFIC FAQS */}
        <div className={`space-y-6 pt-10 border-t ${isLight ? 'border-black/10' : 'border-white/10'} max-w-4xl mx-auto`}>
          <div className="text-center space-y-2">
            <span className="text-xs font-mono uppercase tracking-widest block font-bold" style={{ color: isLight ? '#151515' : platform.themeColor }}>
              Clarity & Transparency
            </span>
            <h3 className={`text-2xl sm:text-3xl font-heading font-black ${isLight ? 'text-[#151515]' : 'text-white'}`}>
              {platform.name} FAQs
            </h3>
          </div>

          <div className="space-y-4">
            {platform.faqs.map((faq, idx) => (
              <div 
                key={idx}
                className={`p-6 rounded-2xl border backdrop-blur-md space-y-2 ${isLight ? 'bg-white text-[#151515] border-black/10 shadow-sm' : `${platform.cardBg} text-white`}`}
              >
                <h4 className={`font-heading font-bold text-base ${isLight ? 'text-[#151515]' : 'text-white'}`}>
                  {faq.q}
                </h4>
                <p className={`text-xs sm:text-sm leading-relaxed ${isLight ? 'text-black/70' : 'text-white/70'}`}>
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
