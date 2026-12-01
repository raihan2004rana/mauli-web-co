import { SiteSettings } from '@/lib/types';

export const DEFAULT_SITE_SETTINGS_CLIENT: SiteSettings = {
  agencyName: 'MAULI WEB CO.',
  tagline: 'Web Design. Development. Digital Growth.',
  contactEmail: 'contact@mauliweb.co',
  contactPhone: '+1 (555) 382-9471',
  officeLocation:
    'International Operations — Serving Clients Across North America, Europe & Asia-Pacific',
  workingHours: 'Mon - Fri: 9:00 AM - 6:00 PM EST',
  consultantProfile: {
    name: 'Sam Harrison',
    role: 'Principal Web Architect',
    avatarUrl:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    meetingDurationMinutes: 20,
    meetingPlatformLabel: 'Google Meet',
    meetingLink: 'https://meet.google.com/new',
    availableSlots: [
      '10:00',
      '11:30',
      '14:00',
      '16:30',
      '17:00',
      '17:30',
      '18:00',
      '18:30',
      '19:00',
      '19:30',
    ],
    defaultTimezone: 'Asia/Dhaka',
  },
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
    defaultDescription:
      'International web design and development agency delivering custom-coded web applications, Wix websites, and Squarespace digital experiences for visionary brands worldwide.',
    keywords: [],
    ogImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
  },
};
