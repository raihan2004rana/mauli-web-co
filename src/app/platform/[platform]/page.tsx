import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  ArrowLeft,
  CheckCircle2,
  Code2,
  Layout,
  Compass,
  SearchCheck,
} from 'lucide-react';
import { PlatformScheduleCalendar } from '@/components/platform/PlatformScheduleCalendar';
import {
  PlatformHeroBackground,
  PlatformHeroVisual,
} from '@/components/platform/PlatformHeroVisual';
import { ProjectPillCard } from '@/components/portfolio/ProjectPillCard';
import { getSiteContent } from '@/lib/site-content-server';

export const dynamic = 'force-dynamic';

interface PlatformPageProps {
  params: { platform: string };
}

interface PlatformVisualTheme {
  icon: any;
  themeColor: string;
  themeBg: string;
  buttonClass: string;
  cardBg: string;
  textColor: string;
}

const PLATFORM_THEMES: Record<string, PlatformVisualTheme> = {
  custom: {
    icon: Code2,
    themeColor: '#FFFF00',
    themeBg: 'bg-[#0000FF]',
    buttonClass: 'bg-[#FFFF00] hover:bg-[#E6E600] text-[#151515] font-black shadow-lg',
    cardBg: 'bg-white/10 border-white/20',
    textColor: 'text-white',
  },
  wix: {
    icon: Layout,
    themeColor: '#151515',
    themeBg: 'bg-[#CCFF00]',
    buttonClass: 'bg-[#151515] hover:bg-black text-[#CCFF00] font-black shadow-xl',
    cardBg: 'bg-black/10 border-black/15 text-[#151515]',
    textColor: 'text-[#151515]',
  },
  squarespace: {
    icon: Compass,
    themeColor: '#151515',
    themeBg: 'bg-[#FFFF00]',
    buttonClass: 'bg-[#151515] hover:bg-black text-[#FFFF00] font-black shadow-xl',
    cardBg: 'bg-black/10 border-black/15 text-[#151515]',
    textColor: 'text-[#151515]',
  },
  seo: {
    icon: SearchCheck,
    themeColor: '#FFFF00',
    themeBg: 'bg-[#18181B]',
    buttonClass: 'bg-[#FFFF00] hover:bg-[#FFEE00] text-black font-black',
    cardBg: 'bg-white/5 border-yellow-400/30',
    textColor: 'text-white',
  },
};

export async function generateMetadata({ params }: PlatformPageProps): Promise<Metadata> {
  const key = params.platform.toLowerCase() as 'custom' | 'wix' | 'squarespace' | 'seo';
  const content = await getSiteContent();
  const p = content.platforms[key];
  if (!p) {
    return { title: 'Platform | MAULI WEB CO.' };
  }

  return {
    title: `${p.name} — Dedicated Agency Hub | MAULI WEB CO.`,
    description: p.subheadline,
  };
}

export default async function DedicatedPlatformPage({ params }: PlatformPageProps) {
  const key = params.platform.toLowerCase() as 'custom' | 'wix' | 'squarespace' | 'seo';
  const visual = PLATFORM_THEMES[key];
  if (!visual) {
    notFound();
  }

  const content = await getSiteContent();
  const platform = content.platforms[key];
  if (!platform) {
    notFound();
  }

  const Icon = visual.icon;
  const isLight = platform.id === 'wix' || platform.id === 'squarespace';

  return (
    <div
      className={`min-h-screen ${visual.themeBg} ${
        isLight ? 'text-[#151515]' : visual.textColor
      } pt-32 pb-32 relative overflow-hidden transition-colors duration-500`}
    >
      {/* Clean Architectural Hero Background */}
      <PlatformHeroBackground platformId={platform.id} isLight={isLight} />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-20">
        {/* Navigation Breadcrumb */}
        <div
          className={`flex items-center justify-between border-b ${
            isLight ? 'border-black/10' : 'border-white/15'
          } pb-6`}
        >
          <Link
            href="/"
            className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider ${
              isLight ? 'text-black/75 hover:text-black' : 'text-white/75 hover:text-white'
            } transition-colors`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Agency Dashboard</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-mono">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: isLight ? '#151515' : visual.themeColor }}
            />
            <span className={isLight ? 'text-black/65' : 'text-white/70'}>
              Dedicated Platform Universe
            </span>
          </div>
        </div>

        {/* Clean 12-Column Asymmetric Hero Stage */}
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div
                className={`inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full ${
                  isLight
                    ? 'bg-white/70 border border-black/10 text-[#151515] shadow-xs'
                    : 'bg-white/10 border border-white/20 text-white'
                } backdrop-blur-md`}
              >
                <Icon
                  className="w-4 h-4"
                  style={{ color: isLight ? '#151515' : visual.themeColor }}
                />
                <span className="text-xs font-mono uppercase tracking-wider font-bold">
                  {platform.badge}
                </span>
              </div>

              <h1
                className={`text-4xl sm:text-5xl lg:text-6xl xl:text-[64px] font-heading font-black tracking-tight leading-[1.04] ${
                  isLight ? 'text-[#151515]' : 'text-white'
                }`}
              >
                {platform.headline}
              </h1>

              <p
                className={`text-base sm:text-lg font-normal leading-relaxed max-w-2xl ${
                  isLight ? 'text-black/80' : 'text-white/85'
                }`}
              >
                {platform.subheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#platform-schedule"
                  className={`px-8 py-4 rounded-full text-xs font-heading font-black uppercase tracking-wider transition-all shadow-xl ${visual.buttonClass}`}
                >
                  <span>Schedule {platform.name} Call &rarr;</span>
                </a>
                <a
                  href="#platform-pricing"
                  className={`px-6 py-4 rounded-full text-xs font-mono uppercase tracking-wider ${
                    isLight
                      ? 'bg-white/75 hover:bg-white text-[#151515] border border-black/10 shadow-xs'
                      : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
                  } backdrop-blur-md transition-colors`}
                >
                  <span>Review Pricing Packages</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PlatformHeroVisual
                platformId={platform.id}
                platformName={platform.name}
                isLight={isLight}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
            {platform.specs.map((s, idx) => (
              <div
                key={idx}
                className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-transform hover:-translate-y-0.5 ${
                  isLight ? 'bg-white/65 border-black/10 shadow-xs' : visual.cardBg
                }`}
              >
                <span
                  className={`text-[10px] font-mono uppercase tracking-wider block ${
                    isLight ? 'text-black/60' : 'text-white/65'
                  }`}
                >
                  {s.label}
                </span>
                <strong
                  className={`text-sm sm:text-base font-bold block mt-1 ${
                    isLight ? 'text-[#151515]' : 'text-white'
                  }`}
                >
                  {s.value}
                </strong>
              </div>
            ))}
          </div>
        </div>

        {/* 1. PLATFORM EXCLUSIVE PROJECTS SHOWCASE */}
        <div
          className={`space-y-8 pt-10 border-t ${
            isLight ? 'border-black/10' : 'border-white/10'
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span
                className="text-xs font-mono uppercase tracking-widest block font-bold"
                style={{ color: isLight ? '#151515' : visual.themeColor }}
              >
                Verified Deployments
              </span>
              <h2
                className={`text-3xl sm:text-4xl font-heading font-black mt-1 ${
                  isLight ? 'text-[#151515]' : 'text-white'
                }`}
              >
                {platform.name} Project Showcase
              </h2>
            </div>
            <p
              className={`text-xs max-w-sm ${
                isLight ? 'text-black/70' : 'text-white/60'
              }`}
            >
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
        <div
          id="platform-pricing"
          className={`space-y-8 pt-10 border-t ${
            isLight ? 'border-black/10' : 'border-white/10'
          } scroll-mt-24`}
        >
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span
              className="text-xs font-mono uppercase tracking-widest block font-bold"
              style={{ color: isLight ? '#151515' : visual.themeColor }}
            >
              Investment Structure
            </span>
            <h2
              className={`text-3xl sm:text-4xl font-heading font-black ${
                isLight ? 'text-[#151515]' : 'text-white'
              }`}
            >
              Fixed-Price {platform.name} Packages
            </h2>
            <p
              className={`text-xs sm:text-sm ${
                isLight ? 'text-black/70' : 'text-white/70'
              }`}
            >
              Clear deliverables, fixed pricing, and guaranteed delivery timelines. Zero surprise development invoices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {platform.pricing.map((pkg, idx) => (
              <div
                key={idx}
                className={`rounded-3xl p-8 border backdrop-blur-md flex flex-col justify-between relative ${
                  isLight
                    ? 'bg-white text-[#151515] border-black/10 shadow-xl'
                    : `${visual.cardBg} text-white`
                } ${
                  pkg.isPopular
                    ? isLight
                      ? 'ring-2 ring-black/40 shadow-2xl'
                      : 'ring-2 ring-white/40 shadow-2xl'
                    : ''
                }`}
              >
                {pkg.isPopular && (
                  <span
                    className={`absolute -top-3.5 right-8 px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider shadow-lg ${
                      isLight
                        ? 'bg-[#151515] text-[#FFFF00]'
                        : 'bg-[#FFFF00] text-[#151515]'
                    }`}
                  >
                    Recommended Choice
                  </span>
                )}

                <div className="space-y-6">
                  <div>
                    <h3
                      className={`text-2xl font-heading font-bold ${
                        isLight ? 'text-[#151515]' : 'text-white'
                      }`}
                    >
                      {pkg.tier}
                    </h3>
                    <p
                      className={`text-xs mt-1 ${
                        isLight ? 'text-black/70' : 'text-white/70'
                      }`}
                    >
                      {pkg.description}
                    </p>
                  </div>

                  <div
                    className={`flex items-baseline gap-2 pb-4 border-b ${
                      isLight ? 'border-black/10' : 'border-white/10'
                    }`}
                  >
                    <span
                      className={`text-4xl sm:text-5xl font-heading font-black ${
                        isLight ? 'text-[#151515]' : 'text-white'
                      }`}
                    >
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span
                      className={`text-xs font-mono ${
                        isLight ? 'text-black/60' : 'text-white/60'
                      }`}
                    >
                      USD Fixed
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <div
                      className={`p-2.5 rounded-xl border ${
                        isLight
                          ? 'bg-black/5 border-black/10'
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span
                        className={`block text-[10px] ${
                          isLight ? 'text-black/50' : 'text-white/50'
                        }`}
                      >
                        Timeline:
                      </span>
                      <strong className={isLight ? 'text-[#151515]' : 'text-white'}>
                        {pkg.timeline}
                      </strong>
                    </div>
                    <div
                      className={`p-2.5 rounded-xl border ${
                        isLight
                          ? 'bg-black/5 border-black/10'
                          : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <span
                        className={`block text-[10px] ${
                          isLight ? 'text-black/50' : 'text-white/50'
                        }`}
                      >
                        Revisions:
                      </span>
                      <strong className={isLight ? 'text-[#151515]' : 'text-white'}>
                        {pkg.revisions}
                      </strong>
                    </div>
                  </div>

                  <div className="space-y-2.5 pt-2">
                    <span
                      className={`text-[10px] font-mono uppercase tracking-wider block ${
                        isLight ? 'text-black/50' : 'text-white/50'
                      }`}
                    >
                      Included Deliverables:
                    </span>
                    {pkg.features.map((feat, i) => (
                      <div
                        key={i}
                        className={`flex items-start gap-2.5 text-xs ${
                          isLight ? 'text-black/90' : 'text-white/90'
                        }`}
                      >
                        <CheckCircle2
                          className="w-4 h-4 shrink-0 mt-0.5"
                          style={{ color: isLight ? '#151515' : visual.themeColor }}
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-8">
                  <Link
                    href={pkg.purchaseUrl}
                    className={`w-full py-3.5 px-6 rounded-xl font-heading font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shadow-lg ${visual.buttonClass}`}
                  >
                    <span>Initiate {pkg.tier} &rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 3. PLATFORM SPECIFIC INTERACTIVE SCHEDULE CALENDAR */}
        <div
          id="platform-schedule"
          className={`pt-16 border-t ${
            isLight ? 'border-black/10' : 'border-white/15'
          } scroll-mt-24 space-y-8`}
        >
          <div className="text-center space-y-2">
            <span
              className={`text-sm sm:text-base font-medium block tracking-wide ${
                isLight ? 'text-black/70' : 'text-white/70'
              }`}
            >
              Free consultation
            </span>
            <h2
              className={`text-3xl sm:text-5xl font-heading font-black tracking-tight ${
                isLight ? 'text-[#151515]' : 'text-white'
              }`}
            >
              Let&apos;s have a chat about your project
            </h2>
          </div>

          <PlatformScheduleCalendar
            platformName={platform.name}
            themeColor={visual.themeColor}
            themeBg={visual.themeBg}
            buttonClass={visual.buttonClass}
          />
        </div>

        {/* 4. PLATFORM SPECIFIC FAQS */}
        <div
          className={`space-y-6 pt-10 border-t ${
            isLight ? 'border-black/10' : 'border-white/10'
          } max-w-4xl mx-auto`}
        >
          <div className="text-center space-y-2">
            <span
              className="text-xs font-mono uppercase tracking-widest block font-bold"
              style={{ color: isLight ? '#151515' : visual.themeColor }}
            >
              Clarity &amp; Transparency
            </span>
            <h3
              className={`text-2xl sm:text-3xl font-heading font-black ${
                isLight ? 'text-[#151515]' : 'text-white'
              }`}
            >
              {platform.name} FAQs
            </h3>
          </div>

          <div className="space-y-4">
            {platform.faqs.map((faq, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-2xl border backdrop-blur-md space-y-2 ${
                  isLight
                    ? 'bg-white text-[#151515] border-black/10 shadow-sm'
                    : `${visual.cardBg} text-white`
                }`}
              >
                <h4
                  className={`font-heading font-bold text-base ${
                    isLight ? 'text-[#151515]' : 'text-white'
                  }`}
                >
                  {faq.q}
                </h4>
                <p
                  className={`text-xs sm:text-sm leading-relaxed ${
                    isLight ? 'text-black/70' : 'text-white/70'
                  }`}
                >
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
