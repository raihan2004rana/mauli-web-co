import { Project, ServiceItem, PricingTier, SiteSettings } from './types';
import { hashPassword } from './auth';

export const INITIAL_ADMIN = {
  email: process.env.ADMIN_EMAIL || 'admin@mauliweb.co',
  passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'AdminMauli2026!'),
  name: 'Mauli Web Co. Administrator',
  role: 'admin',
};

// 4 Initial Editable DRAFT Showcase Entries (Unpublished by default, clearly marked as placeholders)
export const INITIAL_PROJECTS: Omit<Project, '_id' | 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: 'Maison Élora',
    slug: 'maison-elora',
    shortDescription: 'Luxury fashion e-commerce storefront with bespoke catalog layouts, curated editorial lookbooks, and seamless checkout.',
    fullCaseStudy: `Maison Élora needed an elevated online presence that combined the visual prestige of a Parisian high-fashion atelier with intuitive digital shopping.

By leveraging Wix Studio's advanced responsive design engine, custom CSS styling, and Wix Stores eCommerce infrastructure, we delivered a high-end luxury storefront with fluid animations, dynamic typography, and synchronized inventory.

The client gained complete autonomous control over daily product releases, promotional banners, and customer order fulfillment without touching code.`,
    industry: 'High Fashion & Luxury Goods',
    category: 'E-commerce',
    platform: 'Wix',
    coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://wix.com',
    technologies: ['Wix Studio', 'Velo by Wix', 'Responsive Grid Engine', 'Custom CSS', 'Wix eCommerce Engine'],
    keyFeatures: [
      'Interactive lookbook with direct-to-cart pin points',
      'Editorial magazine layout integrated into product collections',
      'Mobile-optimized single-step checkout process',
      'VIP client portal and early-access drop system',
      'Multilingual and multi-currency international commerce support',
    ],
    projectDuration: '4 Weeks',
    isFeatured: true,
    status: 'draft', // DRAFT by default as required
    displayOrder: 1,
    isPlaceholder: true, // Clearly identified placeholder status
    seoTitle: 'Maison Élora — Luxury Fashion E-commerce Concept | Mauli Web Co.',
    seoDescription: 'Explore the Maison Élora luxury fashion e-commerce concept crafted on Wix Studio by Mauli Web Co.',
  },
  {
    title: 'Atelier North',
    slug: 'atelier-north',
    shortDescription: 'Minimalist architecture and interior design portfolio highlighting spatial narratives, full-bleed imagery, and editorial typography.',
    fullCaseStudy: `Atelier North required a portfolio that reflected their austere, Nordic architectural philosophy. Every pixel needed to breathe, giving monumental photography room to command attention.

Squarespace was selected as the optimal platform for its peerless visual portfolio capabilities, pristine typography controls, and maintenance-free infrastructure.

The result is a gallery-grade digital monograph where every project is treated as an architectural work of art, easily updatable by the studio's junior associates.`,
    industry: 'Architecture & Spatial Design',
    category: 'Portfolio',
    platform: 'Squarespace',
    coverImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://squarespace.com',
    technologies: ['Squarespace 7.1', 'Fluid Engine', 'Custom Typekit Typography', 'Curated Video Integration'],
    keyFeatures: [
      'Full-bleed immersive project case studies',
      'Interactive blueprint and floorplan zoom overlays',
      'Category filter: Residential, Commercial, and Cultural',
      'Client inquiry integration with automated consultation scheduling',
      'Press kit and publication archive engine',
    ],
    projectDuration: '3 Weeks',
    isFeatured: true,
    status: 'draft', // DRAFT by default
    displayOrder: 2,
    isPlaceholder: true, // Clearly identified placeholder status
    seoTitle: 'Atelier North — Architecture Portfolio Concept | Mauli Web Co.',
    seoDescription: 'Minimalist architectural showcase built on Squarespace by Mauli Web Co.',
  },
  {
    title: 'Verde Living',
    slug: 'verde-living',
    shortDescription: 'Modern wellness, botanical lifestyle brand and subscription club with appointment scheduling, member accounts, and content hub.',
    fullCaseStudy: `Verde Living blends conscious botanical products with community workshops and holistic lifestyle coaching.

They needed a platform that combined e-commerce, workshop bookings, and a rich wellness journal without requiring complex backend engineering.

We engineered a comprehensive Wix solution combining Wix Stores, Wix Bookings, and dynamic blog collections into one cohesive, serene brand universe with earthy palettes and smooth micro-interactions.`,
    industry: 'Wellness, Organic Lifestyle & Health',
    category: 'Business',
    platform: 'Wix',
    coverImage: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://wix.com',
    technologies: ['Wix Studio', 'Wix Bookings', 'Wix Stores', 'Custom Micro-Interactions', 'Dynamic CMS Collections'],
    keyFeatures: [
      'Integrated class booking calendar with automated reminders',
      'Recurring wellness product subscription billing',
      'Educational wellness journal with category filtering',
      'Interactive quiz recommending tailored botanical routines',
      'Customer loyalty rewards and member tier accounts',
    ],
    projectDuration: '4 Weeks',
    isFeatured: false,
    status: 'draft', // DRAFT by default
    displayOrder: 3,
    isPlaceholder: true, // Clearly identified placeholder status
    seoTitle: 'Verde Living — Wellness Lifestyle Platform | Mauli Web Co.',
    seoDescription: 'Wellness, e-commerce, and appointment booking experience designed on Wix Studio by Mauli Web Co.',
  },
  {
    title: 'FlowPilot',
    slug: 'flowpilot',
    shortDescription: 'Next-generation intelligent SaaS dashboard, real-time analytics suite, and workflow automation portal engineered with Next.js.',
    fullCaseStudy: `FlowPilot is a B2B productivity ecosystem that processes high-frequency telemetry, team collaboration streams, and enterprise workflow automation.

For requirements demanding custom state management, micro-second UI responsiveness, secure enterprise RBAC, and bespoke API webhooks, website builder platforms would not suffice.

We architected a custom-coded web application utilizing Next.js App Router, TypeScript, Tailwind CSS, and serverless edge databases. The result is a sub-100ms interface capable of handling enterprise data loads seamlessly.`,
    industry: 'Enterprise Software & SaaS',
    category: 'Web Applications',
    platform: 'Custom',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1600&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=1200&q=80',
    ],
    liveUrl: 'https://github.com',
    technologies: ['Next.js 14 App Router', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'REST & GraphQL APIs', 'WebSockets'],
    keyFeatures: [
      'High-throughput real-time analytics data grid',
      'Role-based access control with multi-tenant workspaces',
      'Custom webhook pipeline builder and live simulator',
      'Interactive dark/light enterprise design system',
      'Sub-second load times with edge caching and server-side rendering',
    ],
    projectDuration: '8 Weeks',
    isFeatured: true,
    status: 'draft', // DRAFT by default
    displayOrder: 4,
    isPlaceholder: true, // Clearly identified placeholder status
    seoTitle: 'FlowPilot — Custom SaaS Dashboard & Web App | Mauli Web Co.',
    seoDescription: 'Bespoke enterprise analytics dashboard engineered with Next.js and TypeScript by Mauli Web Co.',
  },
];

export const INITIAL_SERVICES: Omit<ServiceItem, '_id' | 'id'>[] = [
  {
    title: 'Custom Web Applications',
    tagline: 'Engineered from scratch for boundless performance and tailored workflows.',
    description: 'When off-the-shelf templates cannot support your complex business logic, custom integrations, or high-scale user portals, we build high-performance web applications using modern stacks like Next.js, TypeScript, and robust databases.',
    platform: 'Custom',
    platformBadge: 'Full Custom Code',
    features: [
      'Next.js, React, Node.js & TypeScript stack',
      'Custom database schemas and relational data modeling',
      'Bespoke API integrations, payment flows & webhooks',
      'Proprietary SaaS dashboards and multi-tenant architectures',
      '100/100 Google Lighthouse Core Web Vitals targets',
    ],
    idealFor: 'Tech startups, SaaS platforms, high-traffic portals, and businesses requiring unique custom workflows.',
    startingPrice: '$4,500',
    deliveryTime: '4 – 8 Weeks',
    iconName: 'Code2',
    displayOrder: 1,
  },
  {
    title: 'Wix Studio Development',
    tagline: 'Dynamic, feature-rich websites with drag-and-drop client management.',
    description: 'Wix Studio empowers businesses with sophisticated responsive visual layouts, e-commerce, memberships, and automated marketing tools without continuous developer overhead.',
    platform: 'Wix',
    platformBadge: 'Wix Studio Certified',
    features: [
      'Fluid proportional layouts with Wix Studio engine',
      'Custom Velo JavaScript interactions and API connectors',
      'Complete Wix Stores e-commerce setup and payment gateway',
      'Appointment bookings, event ticketing & member areas',
      'Hands-on CMS training so your team manages content effortlessly',
    ],
    idealFor: 'Growing businesses, retail e-commerce, service providers, and brands needing fast time-to-market.',
    startingPrice: '$2,200',
    deliveryTime: '2 – 4 Weeks',
    iconName: 'Palette',
    displayOrder: 2,
  },
  {
    title: 'Squarespace Design & Build',
    tagline: 'Timeless aesthetic minimalism for portfolio and boutique brands.',
    description: 'Squarespace is the gold standard for editorial elegance, pristine typography, and maintenance-free reliability. Perfect for creatives, architects, consultants, and premium service firms.',
    platform: 'Squarespace',
    platformBadge: 'Squarespace Expert',
    features: [
      'Award-winning editorial typography and spatial compositions',
      'Fluid Engine customized styling and CSS embellishments',
      'Zero-maintenance hosting with automatic security updates',
      'Integrated newsletter, portfolio galleries, and blog engine',
      'Optimized search engine metadata and mobile responsiveness',
    ],
    idealFor: 'Architects, interior designers, creative directors, consultants, and luxury boutique firms.',
    startingPrice: '$1,800',
    deliveryTime: '2 – 3 Weeks',
    iconName: 'Layout',
    displayOrder: 3,
  },
  {
    title: 'Platform Strategy & Advisory',
    tagline: 'Objective, vendor-neutral guidance on the right digital foundation.',
    description: 'Not sure if you need custom code, Wix, or Squarespace? We analyze your feature requirements, budget, team technical skills, and 3-year growth goals to recommend the exact right platform.',
    platform: 'Universal',
    platformBadge: 'Vendor Neutral',
    features: [
      'Honest Total Cost of Ownership (TCO) breakdown',
      'Platform capability comparison for your specific features',
      'Migration feasibility analysis from legacy platforms',
      'Architecture blueprint and vendor selection roadmap',
    ],
    idealFor: 'Founders and marketing directors evaluating website redesigns.',
    startingPrice: 'Included with Inquiries',
    deliveryTime: '48 Hours',
    iconName: 'Compass',
    displayOrder: 4,
  },
];

export const INITIAL_PRICING: Omit<PricingTier, '_id' | 'id'>[] = [
  {
    name: 'Squarespace Showcase',
    badge: 'Fast Turnaround',
    platform: 'Squarespace',
    startingPrice: 1800,
    priceNote: 'Starting from $1,800 USD',
    description: 'Ideal for creative studios, consultants, architects, and brands wanting an editorial showcase that is effortless to self-manage.',
    features: [
      'Up to 6 custom-styled pages',
      'Editorial portfolio or project gallery',
      'Custom CSS enhancements & brand styling',
      'Integrated contact & lead capture forms',
      'Mobile optimization & Core SEO setup',
      'Video walkthrough & handover training',
    ],
    bestFor: 'Designers, Consultants, Photographers & Boutique Agencies',
    turnaroundTime: '2 – 3 Weeks',
    ctaText: 'Select Squarespace',
    isPopular: false,
    displayOrder: 1,
  },
  {
    name: 'Wix Studio Experience',
    badge: 'Most Versatile',
    platform: 'Wix',
    startingPrice: 2400,
    priceNote: 'Starting from $2,400 USD',
    description: 'Perfect for businesses requiring advanced layout freedom, e-commerce, appointment booking, or dynamic database collections.',
    features: [
      'Up to 10 bespoke responsive pages',
      'E-commerce setup or appointment booking system',
      'Custom Velo interactions & dynamic collections',
      'Interactive animations & micro-interactions',
      'Complete analytics & marketing pixel setup',
      '30 days post-launch support and maintenance',
    ],
    bestFor: 'Growing Brands, E-commerce, & Service Companies',
    turnaroundTime: '3 – 4 Weeks',
    ctaText: 'Select Wix Studio',
    isPopular: true,
    displayOrder: 2,
  },
  {
    name: 'Custom Engineered Web',
    badge: 'Maximum Performance',
    platform: 'Custom Development',
    startingPrice: 4800,
    priceNote: 'Starting from $4,800 USD',
    description: 'Engineered with Next.js, TypeScript, and modern backend architectures for companies with complex business logic or bespoke UI requirements.',
    features: [
      'Custom Next.js App Router & TypeScript architecture',
      'Bespoke database schema & API endpoints',
      'Tailored customer dashboard or portal logic',
      'Full source code repository ownership',
      'Enterprise security & Sub-second performance',
      'Dedicated staging environment & CI/CD deployment',
    ],
    bestFor: 'SaaS Platforms, Tech Companies & High-Scale Brands',
    turnaroundTime: '4 – 8 Weeks',
    ctaText: 'Select Custom Build',
    isPopular: false,
    displayOrder: 3,
  },
];

export const INITIAL_SETTINGS: SiteSettings = {
  agencyName: 'MAULI WEB CO.',
  tagline: 'Web Design. Development. Digital Growth.',
  contactEmail: 'contact@mauliweb.co',
  contactPhone: '+1 (555) 382-9471',
  officeLocation: 'International Operations — Serving Clients Across North America, Europe & Asia-Pacific',
  workingHours: 'Mon - Fri: 9:00 AM - 6:00 PM EST',
  socials: {
    linkedin: 'https://linkedin.com',
    twitter: 'https://twitter.com',
    instagram: 'https://instagram.com',
    github: 'https://github.com',
    dribbble: 'https://dribbble.com',
  },
  seo: {
    defaultTitle: 'MAULI WEB CO. — Web Design. Development. Digital Growth.',
    titleTemplate: '%s | MAULI WEB CO.',
    defaultDescription: 'International web design and development agency delivering custom-coded web applications, Wix websites, and Squarespace digital experiences for visionary brands worldwide.',
    keywords: [
      'web design agency',
      'custom web development',
      'wix studio development',
      'squarespace web design',
      'next.js web development',
      'international web agency',
      'responsive website design',
    ],
    ogImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
};
