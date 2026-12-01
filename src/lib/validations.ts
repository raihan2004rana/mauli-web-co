import { z } from 'zod';

export const inquirySchema = z.object({
  name: z.string().min(2, 'Please enter your name'),
  email: z.string().email('Please enter a valid email address'),
  company: z.string().optional(),
  websiteType: z.string().min(1, 'Please select a website type'),
  preferredPlatform: z.enum([
    'Custom Development',
    'Wix',
    'Squarespace',
    'Not Sure — Recommend the Best Platform',
  ], {
    required_error: 'Please select a platform preference',
  }),
  description: z.string().min(10, 'Please describe your project vision (at least 10 characters)'),
  budgetRange: z.string().min(1, 'Please select your estimated budget range'),
  deadline: z.string().optional(),
  referenceUrl: z.string().url('Please enter a valid URL').optional().or(z.literal('')),
});

export const projectSchema = z.object({
  title: z.string().min(2, 'Title must be at least 2 characters'),
  slug: z.string().min(2, 'Slug must be at least 2 characters'),
  shortDescription: z.string().min(10, 'Short description is required'),
  fullCaseStudy: z.string().min(20, 'Full case study is required'),
  industry: z.string().min(2, 'Industry is required'),
  category: z.enum([
    'E-commerce',
    'Business',
    'Portfolio',
    'Web Applications',
    'Corporate',
    'Landing Page',
    'Creative & Editorial',
  ]),
  platform: z.enum(['Custom', 'Wix', 'Squarespace']),
  coverImage: z.string().min(1, 'Cover image URL is required'),
  galleryImages: z.array(z.string()).default([]),
  liveUrl: z.string().url().optional().or(z.literal('')),
  technologies: z.array(z.string()).min(1, 'Provide at least one technology or tool'),
  keyFeatures: z.array(z.string()).min(1, 'Provide at least one key feature'),
  projectDuration: z.string().min(1, 'Project duration is required (e.g. 3 Weeks)'),
  isFeatured: z.boolean().default(false),
  status: z.enum(['draft', 'published']).default('draft'),
  displayOrder: z.number().int().default(0),
  isPlaceholder: z.boolean().default(false),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const serviceSchema = z.object({
  title: z.string().min(2, 'Title is required'),
  tagline: z.string().min(5, 'Tagline is required'),
  description: z.string().min(10, 'Description is required'),
  platform: z.enum(['Custom', 'Wix', 'Squarespace', 'Universal']),
  platformBadge: z.string().optional(),
  features: z.array(z.string()).min(1, 'At least one feature is required'),
  idealFor: z.string().min(5, 'Ideal for field is required'),
  startingPrice: z.string().min(1, 'Starting price is required'),
  deliveryTime: z.string().min(1, 'Delivery time is required'),
  iconName: z.string().default('Code2'),
  displayOrder: z.number().int().default(0),
});

export const pricingSchema = z.object({
  name: z.string().min(2, 'Plan name is required'),
  badge: z.string().optional(),
  platform: z.enum(['Wix', 'Squarespace', 'Custom Development', 'Hybrid']),
  startingPrice: z.number().min(0, 'Starting price must be positive'),
  priceNote: z.string().min(2, 'Price note is required'),
  description: z.string().min(5, 'Description is required'),
  features: z.array(z.string()).min(1, 'At least one feature is required'),
  bestFor: z.string().min(3, 'Best for field is required'),
  turnaroundTime: z.string().min(1, 'Turnaround time is required'),
  ctaText: z.string().default('Get Started'),
  isPopular: z.boolean().default(false),
  displayOrder: z.number().int().default(0),
});

export const inquiryStatusUpdateSchema = z.object({
  status: z.enum(['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost']),
  adminNotes: z.string().optional(),
});

export const consultationBookingSchema = z.object({
  clientName: z.string().trim().min(2, 'Please enter your full name'),
  clientEmail: z.string().trim().email('Please enter a valid work email address'),
  projectNotes: z.string().trim().optional(),
  platformId: z.string().optional(),
  platformName: z.string().trim().min(1, 'Platform name is required'),
  dateKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Invalid meeting date format (YYYY-MM-DD)'),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/, 'Invalid meeting time slot format (HH:mm)'),
  timezone: z.string().trim().min(1, 'Timezone is required'),
});

export const consultationUpdateSchema = z.object({
  status: z.enum(['Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled']).optional(),
  dateKey: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  timeSlot: z.string().regex(/^\d{2}:\d{2}$/).optional(),
  timezone: z.string().trim().min(1).optional(),
  meetingLink: z.string().trim().optional(),
  adminNotes: z.string().optional(),
});
