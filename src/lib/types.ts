export type PlatformType = 'Custom' | 'Wix' | 'Squarespace';

export type WebsiteCategory =
  | 'E-commerce'
  | 'Business'
  | 'Portfolio'
  | 'Web Applications'
  | 'Corporate'
  | 'Landing Page'
  | 'Creative & Editorial';

export type ServiceMarketplaceCategory =
  | 'Custom Development'
  | 'Wix'
  | 'Squarespace'
  | 'E-commerce'
  | 'Business Websites'
  | 'Landing Pages'
  | 'Website Redesign'
  | 'Maintenance'
  | 'Web Applications'
  | 'Portfolio';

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
  isPlaceholder?: boolean;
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

export interface ServiceAddOn {
  id: string;
  name: string;
  price: number;
  description: string;
  deliveryTimeAddedDays?: number;
}

export interface ServicePackage {
  _id?: string;
  id?: string;
  serviceId?: string;
  tier: 'Starter' | 'Professional' | 'Premium' | 'Custom';
  name: string;
  price: number;
  salePrice?: number;
  features: string[];
  deliveryTime: string;
  revisions: string;
  scopePages: string;
  ctaText?: string;
  isVisible: boolean;
  displayOrder: number;
}

export interface ProductizedService {
  _id?: string;
  id?: string;
  name: string;
  slug: string;
  thumbnail: string;
  shortDescription: string;
  detailedDescription: string;
  platform: PlatformType;
  category: ServiceMarketplaceCategory;
  regularPrice: number;
  salePrice?: number;
  discountPercentage?: number;
  isDiscountActive?: boolean;
  discountStartDate?: string;
  discountEndDate?: string;
  scopePages: string;
  revisions: string;
  deliveryTime: string;
  features: string[];
  packages?: ServicePackage[];
  addOns?: ServiceAddOn[];
  faqs?: { q: string; a: string }[];
  customerRequirements?: string[];
  isDirectPurchaseEnabled: boolean;
  isFeatured: boolean;
  status: 'published' | 'draft' | 'archived';
  displayOrder: number;
  createdAt?: string;
  updatedAt?: string;
}

export type OrderStatus =
  | 'Pending Payment'
  | 'Paid'
  | 'Under Review'
  | 'In Progress'
  | 'Awaiting Client Feedback'
  | 'Revision Requested'
  | 'Completed'
  | 'Cancelled'
  | 'Refunded';

export type PaymentStatus = 'Pending' | 'Completed' | 'Failed' | 'Refunded';

export interface OrderCustomerInfo {
  name: string;
  email: string;
  company?: string;
  existingUrl?: string;
  projectDescription: string;
  preferredPlatform: PlatformType;
  referenceWebsites?: string;
  specialRequirements?: string;
}

export interface Order {
  _id?: string;
  id?: string;
  orderNumber: string;
  customerId?: string;
  customerInfo: OrderCustomerInfo;
  serviceId: string;
  serviceName: string;
  serviceSlug: string;
  platform: PlatformType;
  packageId?: string;
  packageName: string;
  packagePrice: number;
  selectedAddOns: {
    id: string;
    name: string;
    price: number;
  }[];
  couponCode?: string;
  discountAmount: number;
  subtotal: number;
  totalAmount: number;
  currency: 'USD';
  orderStatus: OrderStatus;
  paymentStatus: PaymentStatus;
  paymentProvider?: 'stripe' | 'manual';
  paymentIntentId?: string;
  stripeSessionId?: string;
  internalAdminNotes?: string;
  orderToken: string;
  customerMessages?: {
    sender: 'customer' | 'admin';
    message: string;
    timestamp: string;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRecord {
  _id?: string;
  id?: string;
  orderId: string;
  orderNumber: string;
  provider: 'stripe' | 'manual';
  transactionId: string;
  amount: number;
  currency: 'USD';
  status: 'succeeded' | 'failed' | 'refunded';
  metadata?: any;
  createdAt: string;
}

export interface Coupon {
  _id?: string;
  id?: string;
  code: string;
  discountType: 'percentage' | 'fixed';
  discountValue: number;
  expiryDate?: string;
  maxUsage: number;
  currentUsage: number;
  minOrderAmount: number;
  isActive: boolean;
  createdAt: string;
}

export interface OrderActivity {
  _id?: string;
  id?: string;
  orderId: string;
  orderNumber: string;
  type:
    | 'status_change'
    | 'order_created'
    | 'payment_verified'
    | 'payment_failed'
    | 'note_added'
    | 'customer_message'
    | 'refund_recorded';
  description: string;
  actor: 'system' | 'admin' | 'customer';
  timestamp: string;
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

export interface ConsultantProfileSettings {
  name: string;
  role: string;
  avatarUrl: string;
  meetingDurationMinutes: number;
  meetingPlatformLabel: string;
  meetingLink: string;
  availableSlots: string[];
  defaultTimezone: string;
}

export type ConsultationStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Rescheduled'
  | 'Completed'
  | 'Cancelled';

export interface ConsultationBooking {
  _id?: string;
  id?: string;
  bookingCode: string;
  clientName: string;
  clientEmail: string;
  projectNotes?: string;
  platformId?: string;
  platformName: string;
  preferredPlatform:
    | 'Custom Development'
    | 'Wix'
    | 'Squarespace'
    | 'Not Sure — Recommend the Best Platform';
  dateKey: string; // YYYY-MM-DD
  timeSlot: string; // HH:mm (24h)
  timezone: string;
  durationMinutes: number;
  meetingLink: string;
  consultantName: string;
  status: ConsultationStatus;
  adminNotes?: string;
  inquiryId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SiteSettings {
  agencyName: string;
  tagline: string;
  contactEmail: string;
  contactPhone: string;
  officeLocation: string;
  workingHours: string;
  consultantProfile?: ConsultantProfileSettings;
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
