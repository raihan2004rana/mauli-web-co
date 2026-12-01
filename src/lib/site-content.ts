import { Testimonial } from '@/lib/types';

export interface BentoPlatformCardConfig {
  badge: string;
  title: string;
  description: string;
  priceLabel: string;
  priceValue: string;
  metaText: string;
  ctaText: string;
}

export interface BentoContentConfig {
  tickerBrand: string;
  brandTitle: string;
  brandSubtitle: string;
  studioLabel: string;
  studioTagline: string;
  helloTitle: string;
  helloBio: string;
  helloAvailability: string;
  helloCtaText: string;
  directReplyBadge: string;
  customCard: BentoPlatformCardConfig;
  wixCard: BentoPlatformCardConfig;
  squarespaceCard: BentoPlatformCardConfig;
  seoCard: BentoPlatformCardConfig;
}

export interface PlatformShowcaseProjectItem {
  title: string;
  category: string;
  shortDesc: string;
  image: string;
  metrics: string;
  technologies: string[];
  link: string;
}

export interface PlatformPricingTierItem {
  tier: string;
  price: number;
  timeline: string;
  revisions: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  purchaseUrl: string;
}

export interface PlatformFaqItem {
  q: string;
  a: string;
}

export interface PlatformContentConfig {
  id: 'custom' | 'wix' | 'squarespace' | 'seo';
  name: string;
  tagline: string;
  badge: string;
  headline: string;
  subheadline: string;
  specs: { label: string; value: string }[];
  projects: PlatformShowcaseProjectItem[];
  pricing: PlatformPricingTierItem[];
  faqs: PlatformFaqItem[];
}

export interface AboutMetricCardItem {
  value: string;
  description: string;
}

export interface AboutExpertiseItem {
  id: string;
  title: string;
  tag: string;
  description: string;
  image: string;
  href: string;
}

export interface AboutContentConfig {
  heroTitle: string;
  heroCtaText: string;
  heroStatementStrong: string;
  heroStatementRest: string;
  metricsLabel: string;
  metrics: AboutMetricCardItem[];
  expertiseSectionLabel: string;
  expertiseTitle: string;
  expertiseSubtitle: string;
  expertiseCtaText: string;
  expertiseItems: AboutExpertiseItem[];
  ctaHeadline: string;
  ctaSubtitle: string;
}

export interface ChromeContentConfig {
  navCtaText: string;
  navMarketplaceText: string;
  footerDescription: string;
  footerResponseNote: string;
  footerStandards: string[];
  footerMarqueeText: string;
}

export interface SiteContentData {
  bento: BentoContentConfig;
  platforms: Record<'custom' | 'wix' | 'squarespace' | 'seo', PlatformContentConfig>;
  about: AboutContentConfig;
  chrome: ChromeContentConfig;
}

export const INITIAL_SITE_CONTENT: SiteContentData = {
  bento: {
    tickerBrand: 'MAULI WEB CO. • Integrated Platform Ecosystem',
    brandTitle: 'MAULI',
    brandSubtitle: 'COLLECTIVE',
    studioLabel: 'International Studio',
    studioTagline: 'Web Design. Development. Digital Growth. Worldwide Commissions.',
    helloTitle: 'Hello',
    helloBio:
      'MAULI WEB CO. is an international web design & development studio. We build websites that Turn Your Vision Into digital reality across Custom Code, Wix Studio, Squarespace, and SEO Growth.',
    helloAvailability: 'Available Q1/Q2',
    helloCtaText: 'Start Inquiry',
    directReplyBadge: '< 24h Reply',
    customCard: {
      badge: 'ELECTRIC BLUE • CUSTOM NEXT.JS',
      title: 'Next.js 14 & Headless Architecture',
      description:
        'Sub-second edge routing, custom state logic, 100/100 Core Web Vitals, and full source code & Git repository ownership.',
      priceLabel: 'Starting Investment:',
      priceValue: '$3,450 USD',
      metaText: 'View Custom Projects →',
      ctaText: 'View Custom Projects →',
    },
    wixCard: {
      badge: 'NEON LIME • WIX STUDIO',
      title: 'Bringing Vision to Life With Fluid Design',
      description:
        'Sub-second global CDN delivery, fluid proportional responsive canvases, and complete marketing agility without developer bottlenecks.',
      priceLabel: 'Starting Investment:',
      priceValue: '$1,450 USD',
      metaText: 'Fixed Pricing • 7–10 Days Delivery',
      ctaText: 'Explore Wix Studio Hub →',
    },
    squarespaceCard: {
      badge: 'CANARY YELLOW • SQUARESPACE 7.1',
      title: 'Curated Editorial Monographs',
      description:
        'Pristine typography hierarchy for luxury ateliers, fine artists, and architects. Zero maintenance overhead.',
      priceLabel: 'Starting Investment:',
      priceValue: '$1,250 USD',
      metaText: 'Explore →',
      ctaText: 'Explore →',
    },
    seoCard: {
      badge: 'SEO & SPEED PERFORMANCE',
      title: 'Search Authority & Core Web Vitals',
      description:
        'Sub-400ms global TTFB, 100/100 Lighthouse benchmark optimization, and structured search indexing.',
      priceLabel: 'Audit Sprint:',
      priceValue: '$450 USD',
      metaText: 'View SEO Hub →',
      ctaText: 'View SEO Hub →',
    },
  },
  platforms: {
    custom: {
      id: 'custom',
      name: 'Custom Next.js & SaaS',
      tagline: 'High-Performance Bespoke Web Engineering',
      badge: 'Enterprise Architecture',
      headline: 'Custom-Coded Platforms With Complete Independence',
      subheadline:
        'Engineered with Next.js 14 App Router, TypeScript, Tailwind CSS, and edge microservices for businesses requiring bespoke logic, sub-second speed, and 100% source code ownership.',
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
          shortDesc:
            'B2B enterprise analytics engine with real-time telemetry and bespoke role-based access.',
          image:
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
          metrics: '99.99% Uptime • Sub-100ms Hydration',
          technologies: ['Next.js 14', 'TypeScript', 'Tailwind', 'MongoDB', 'Edge APIs'],
          link: '/portfolio/flowpilot',
        },
        {
          title: 'AI Platform’s Onboarding Engine',
          category: 'Next.js SaaS Portal',
          shortDesc:
            'Dark mode AI workflow orchestrator with reactive canvas pipelines and billing dashboards.',
          image:
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
          metrics: 'Instant Webhook Processing',
          technologies: ['Next.js App Router', 'TypeScript', 'Framer Motion'],
          link: '/portfolio/flowpilot',
        },
        {
          title: 'Lattice — HR & Workforce Portal',
          category: 'Enterprise Dashboard',
          shortDesc:
            'High-volume employee engagement, performance review, and organizational directory portal.',
          image:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
          metrics: '100/100 Core Web Vitals',
          technologies: ['React 19', 'Server Actions', 'PostgreSQL'],
          link: '/portfolio/flowpilot',
        },
        {
          title: 'Apex Capital — FinTech Dashboard',
          category: 'Private Equity Portal',
          shortDesc:
            'Institutional private wealth management portal with real-time asset allocations.',
          image:
            'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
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
          description:
            'Bespoke custom-coded platform engineered from Figma with sub-second performance.',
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
          description:
            'Complex multi-tenant web application, subscription auth, and custom dashboards.',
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
      subheadline:
        'Crafted on Wix Studio’s advanced responsive design engine. Combines fluid typography, custom CSS animations, and seamless marketing team independence without touching code.',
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
          shortDesc:
            'Bespoke Parisian lookbook storefront with synchronized inventory and fluid checkout.',
          image:
            'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
          metrics: '35% Higher Mobile Conversion Rate',
          technologies: ['Wix Studio', 'Velo JS', 'Wix Stores', 'Custom CSS'],
          link: '/portfolio/maison-elora',
        },
        {
          title: 'Social Media & Creator Community App',
          category: 'Wix Studio Web Portal',
          shortDesc:
            'Dynamic creator ecosystem with subscription paywalls and interactive video feeds.',
          image:
            'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80',
          metrics: '100% Fluid Breakpoints',
          technologies: ['Wix Studio', 'Velo JS', 'CMS Collections'],
          link: '/portfolio/maison-elora',
        },
        {
          title: 'Verde Living — Wellness & Booking Portal',
          category: 'Wix Studio Platform',
          shortDesc:
            'Subscription wellness portal with integrated appointment booking calendars.',
          image:
            'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
          metrics: 'Automated 24/7 Booking Engine',
          technologies: ['Wix Studio', 'Wix Bookings', 'CMS Collections'],
          link: '/portfolio/verde-living',
        },
        {
          title: 'Vanguard Robotics — Industrial Showcase',
          category: 'Wix Studio Portfolio',
          shortDesc:
            'Interactive robotics engineering monograph with custom fluid animations.',
          image:
            'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=80',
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
          description:
            'Complete high-design company website tailored to your brand aesthetic.',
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
          description:
            'Full-featured online store with multi-currency payment checkout.',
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
      subheadline:
        'Designed on Squarespace 7.1 Fluid Engine. Perfect for architects, interior design studios, fine artists, and boutique consulting ateliers who demand editorial elegance with zero maintenance.',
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
          shortDesc:
            'Minimalist Nordic architecture monograph highlighting spatial narratives and full-bleed imagery.',
          image:
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
          metrics: 'Gallery-Grade Architectural Monograph',
          technologies: [
            'Squarespace 7.1',
            'Fluid Engine',
            'Custom Typekit',
            'Interactive Blueprint Overlays',
          ],
          link: '/portfolio/atelier-north',
        },
        {
          title: 'Every Piece of Art Tells a Story — Gallery',
          category: 'Squarespace Exhibition',
          shortDesc:
            'Curated editorial monograph showcasing contemporary fine art and sculptures.',
          image:
            'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
          metrics: 'Zero-Maintenance Editorial Layout',
          technologies: ['Squarespace 7.1', 'Typekit Grids', 'Custom Gallery CSS'],
          link: '/portfolio/atelier-north',
        },
        {
          title: 'AR Tool & Creative Optics Exhibition',
          category: 'Squarespace Portfolio',
          shortDesc:
            'Immersive product narrative with full-width responsive media interactions.',
          image:
            'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
          metrics: 'Sub-second Fluid Engine Rendering',
          technologies: ['Squarespace 7.1', 'Fluid Engine', 'Media Blocks'],
          link: '/portfolio/solstice-wellness',
        },
        {
          title: 'Solstice Advisory — Fine Art Monograph',
          category: 'Squarespace Atelier',
          shortDesc:
            'Editorial advisory portfolio with bespoke scheduling and publication archives.',
          image:
            'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=1200&q=80',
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
          description:
            'Museum-grade editorial portfolio showcasing your creative or architectural works.',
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
          description:
            'Editorial storefront combining luxury visual storytelling with integrated checkout.',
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
      subheadline:
        'Elevate your organic ranking and conversion rates. We engineer sub-500ms server response times, optimize Core Web Vitals, implement structured JSON-LD schema, and build international search authority.',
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
          shortDesc:
            'Reduced LCP from 4.2s to 0.8s on high-traffic e-commerce portal, lifting conversions by 28%.',
          image:
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
          metrics: '0.8s LCP • 0 Cumulative Layout Shift',
          technologies: ['Next.js Image CDN', 'Edge Caching', 'Asset Minification'],
          link: '/portfolio/maison-elora',
        },
        {
          title: 'International SEO & Search Indexing Engine',
          category: 'Organic Authority',
          shortDesc:
            'Structured hreflang, multi-lingual sitemaps, and rich snippet schemas for global consultancy.',
          image:
            'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
          metrics: '140% Increase in Qualified Organic Inquiries',
          technologies: ['JSON-LD Schema', 'Hreflang Tags', 'Dynamic Sitemaps'],
          link: '/portfolio/flowpilot',
        },
        {
          title: 'Sub-350ms Global TTFB Infrastructure',
          category: 'Edge Performance',
          shortDesc:
            'Global edge network cache routing delivering sub-second response times worldwide.',
          image:
            'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80',
          metrics: 'Sub-350ms TTFB Worldwide',
          technologies: ['Cloudflare Edge', 'Next.js Dynamic Cache', 'Brotli Compression'],
          link: '/portfolio/flowpilot',
        },
        {
          title: 'Enterprise Conversion Rate Optimization',
          category: 'CRO & Analytics',
          shortDesc:
            'Behavioral analytics mapping, checkout funnel redesign, and 34% conversion lift.',
          image:
            'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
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
          description:
            'Deep-dive architectural inspection uncovering indexation blockers and performance leaks.',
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
          description:
            'Dedicated ongoing search rankings defense, technical speed tuning, and content strategy.',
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
  },
  about: {
    heroTitle: 'We Strive to Innovate',
    heroCtaText: 'Become a Client',
    heroStatementStrong: 'Solid Strategy',
    heroStatementRest:
      'aligned with business needs and robust data analysis are fundamental ingredients to extract actionable insights',
    metricsLabel: 'Some Number About Us',
    metrics: [
      { value: '+300', description: 'We have successfully completed a total of 300+ projects' },
      {
        value: '100K',
        description:
          "We've gathered dozens of reviews from the clients and + 100k reviews from their users",
      },
      { value: '+10', description: 'Years of experience' },
      { value: '+280', description: 'Team members all over the world' },
    ],
    expertiseSectionLabel: 'Our Expertise',
    expertiseTitle: 'How we take your business to the next level',
    expertiseSubtitle:
      'We are a digital web agency with deep expertise, on a mission to help you take the next step in your business.',
    expertiseCtaText: 'See all services',
    expertiseItems: [
      {
        id: 'brand',
        title: 'Brand Identity',
        tag: 'Strategic Visual Systems',
        description:
          'Distinct visual identities, typography guidelines, and design systems crafted for visionary brands.',
        image:
          'https://images.unsplash.com/photo-1600132806370-bf17e65e942f?auto=format&fit=crop&w=600&q=80',
        href: '/services',
      },
      {
        id: 'nextjs',
        title: 'Custom Next.js',
        tag: 'Bespoke Full-Stack Engineering',
        description:
          'Sub-second digital flagships engineered with Next.js 14 App Router, TypeScript, fluid physics, and 100% full Git code rights.',
        image:
          'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=600&q=80',
        href: '/platform/custom',
      },
      {
        id: 'wix',
        title: 'Wix Studio',
        tag: 'Proportional Fluid Canvases',
        description:
          'Advanced responsive design with fluid typography, custom CSS animations, and 100% client autonomy without touching code.',
        image:
          'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80',
        href: '/platform/wix',
      },
      {
        id: 'squarespace',
        title: 'Squarespace',
        tag: 'Editorial Design & Monograph Portfolios',
        description:
          'Curated typography hierarchies and fluid grid layouts crafted for high-end architecture, art, and boutique studios.',
        image:
          'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=600&q=80',
        href: '/platform/squarespace',
      },
      {
        id: 'seo',
        title: 'SEO & Speed',
        tag: 'Core Web Vitals & Organic Growth',
        description:
          'Semantic markup, global edge caching, and keyword authority to achieve 100/100 Core Web Vitals and dominate Google rankings.',
        image:
          'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80',
        href: '/platform/seo',
      },
    ],
    ctaHeadline: 'Ready to elevate your digital presence?',
    ctaSubtitle:
      'Explore our direct marketplace packages or schedule an architectural consultation.',
  },
  chrome: {
    navCtaText: "Let's Talk",
    navMarketplaceText: 'Marketplace',
    footerDescription:
      'We design and engineer high-performance digital experiences across Custom Next.js, Wix Studio, and Squarespace for visionary businesses worldwide.',
    footerResponseNote: 'Response < 24h • Worldwide',
    footerStandards: [
      '100% Code & IP Transfer',
      'Sub-Second Performance',
      'Zero Vendor Lock-in',
    ],
    footerMarqueeText: 'MAULI WEB CO.',
  },
};

export const INITIAL_TESTIMONIALS: Omit<Testimonial, '_id' | 'id'>[] = [
  {
    clientName: 'Julian Vance',
    clientRole: 'Principal',
    companyName: 'Vance Architecture Studio',
    platformUsed: 'Custom',
    quote:
      'Mauli Web Co. architected our custom digital platform with unbelievable speed and design precision. Their multi-platform expertise saved us months of trial and error.',
    verified: true,
    isPublished: true,
    displayOrder: 1,
  },
  {
    clientName: 'Sophia Laurent',
    clientRole: 'Creative Director',
    companyName: 'Laurent Atelier',
    platformUsed: 'Wix',
    quote:
      'Our Wix Studio e-commerce launch achieved a 35% higher checkout conversion within the first two weeks. Complete independence for our marketing team.',
    verified: true,
    isPublished: true,
    displayOrder: 2,
  },
  {
    clientName: 'Marcus Sterling',
    clientRole: 'VP Technology',
    companyName: 'Apex Capital',
    platformUsed: 'Custom',
    quote:
      'The technical SEO and Core Web Vitals optimization brought our mobile Lighthouse score to 100/100. Outstanding engineering rigor.',
    verified: true,
    isPublished: true,
    displayOrder: 3,
  },
];

export function mergeSiteContent(stored?: Partial<SiteContentData> | null): SiteContentData {
  const s = stored || {};
  return {
    bento: {
      ...INITIAL_SITE_CONTENT.bento,
      ...(s.bento || {}),
      customCard: {
        ...INITIAL_SITE_CONTENT.bento.customCard,
        ...(s.bento?.customCard || {}),
      },
      wixCard: {
        ...INITIAL_SITE_CONTENT.bento.wixCard,
        ...(s.bento?.wixCard || {}),
      },
      squarespaceCard: {
        ...INITIAL_SITE_CONTENT.bento.squarespaceCard,
        ...(s.bento?.squarespaceCard || {}),
      },
      seoCard: {
        ...INITIAL_SITE_CONTENT.bento.seoCard,
        ...(s.bento?.seoCard || {}),
      },
    },
    platforms: {
      custom: {
        ...INITIAL_SITE_CONTENT.platforms.custom,
        ...(s.platforms?.custom || {}),
      },
      wix: {
        ...INITIAL_SITE_CONTENT.platforms.wix,
        ...(s.platforms?.wix || {}),
      },
      squarespace: {
        ...INITIAL_SITE_CONTENT.platforms.squarespace,
        ...(s.platforms?.squarespace || {}),
      },
      seo: {
        ...INITIAL_SITE_CONTENT.platforms.seo,
        ...(s.platforms?.seo || {}),
      },
    },
    about: {
      ...INITIAL_SITE_CONTENT.about,
      ...(s.about || {}),
    },
    chrome: {
      ...INITIAL_SITE_CONTENT.chrome,
      ...(s.chrome || {}),
    },
  };
}
