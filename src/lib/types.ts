export type PlatformType = 'Custom' | 'Wix' | 'Squarespace';

export type WebsiteCategory =
  | 'E-commerce'
  | 'Business'
  | 'Portfolio'
  | 'Web Applications'
  | 'Corporate'
  | 'Landing Page'
  | 'Creative & Editorial';

export interface Project {
  _id?: string;
  id?: string;
  title: string;
  slug: string;
  shortDescription: string;
  fullCaseStudy: string;
  industry: string;
  category: WebsiteCategory;
  platform: PlatformType;
  coverImage: string;
  galleryImages: string[];
  liveUrl?: string;
  technologies: string[];
  keyFeatures: string[];
  projectDuration: string;
  isFeatured: boolean;
  status: 'draft' | 'published';
  displayOrder: number;
  isPlaceholder?: boolean; // Clearly marks placeholder showcase entries in the admin dashboard
  seoTitle?: string;
  seoDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export type InquiryStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal Sent' | 'Won' | 'Lost';

export interface Inquiry {
  _id?: string;
  id?: string;
  name: string;
  email: string;
  company?: string;
  websiteType: string;
  preferredPlatform: 'Custom Development' | 'Wix' | 'Squarespace' | 'Not Sure — Recommend the Best Platform';
  description: string;
  budgetRange: string;
  deadline?: string;
  referenceUrl?: string;
  status: InquiryStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceItem {
  _id?: string;
  id?: string;
  title: string;
  tagline: string;
  description: string;
  platformBadge?: string;
  platform: 'Custom' | 'Wix' | 'Squarespace' | 'Universal';
  features: string[];
  idealFor: string;
  startingPrice: string;
  deliveryTime: string;
  iconName: string;
  displayOrder: number;
}

export interface PricingTier {
  _id?: string;
  id?: string;
  name: string;
  badge?: string;
  platform: 'Wix' | 'Squarespace' | 'Custom Development' | 'Hybrid';
  startingPrice: number;
  priceNote: string;
  description: string;
  features: string[];
  bestFor: string;
  turnaroundTime: string;
  ctaText: string;
  isPopular?: boolean;
  displayOrder: number;
}

export interface Testimonial {
  _id?: string;
  id?: string;
  clientName: string;
  clientRole: string;
  companyName: string;
  platformUsed: PlatformType;
  quote: string;
  avatarUrl?: string;
  verified: boolean;
  isPublished: boolean;
  displayOrder: number;
}

export interface SiteSettings {
  agencyName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  officeLocation: string;
  workingHours: string;
  socials: {
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    github?: string;
    dribbble?: string;
  };
  seo: {
    defaultTitle: string;
    titleTemplate: string;
    defaultDescription: string;
    keywords: string[];
    ogImage: string;
  };
}
