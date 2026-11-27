import type { Metadata, Viewport } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

export const viewport: Viewport = {
  themeColor: '#102A56',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: {
    default: 'MAULI WEB CO. — Web Design. Development. Digital Growth.',
    template: '%s | MAULI WEB CO.',
  },
  description:
    'International web design and development agency. We engineer custom-coded Next.js applications and craft high-converting Wix and Squarespace websites for visionary brands worldwide.',
  keywords: [
    'web design agency',
    'custom web development',
    'wix studio agency',
    'squarespace web designer',
    'next.js developers',
    'international web design',
    'ecommerce website development',
    'architecture portfolio web design',
  ],
  authors: [{ name: 'MAULI WEB CO.' }],
  creator: 'MAULI WEB CO.',
  publisher: 'MAULI WEB CO.',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: 'MAULI WEB CO. — Web Design. Development. Digital Growth.',
    description:
      'We design and develop exceptional digital experiences for businesses worldwide — from custom-coded applications to beautiful Wix and Squarespace websites.',
    url: 'https://mauliweb.co',
    siteName: 'MAULI WEB CO.',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAULI WEB CO. — Web Design. Development. Digital Growth.',
    description:
      'International web design and development agency delivering Custom Code, Wix Studio, and Squarespace experiences.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen flex flex-col bg-lightBg font-sans text-slate-800 antialiased selection:bg-royal selection:text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
