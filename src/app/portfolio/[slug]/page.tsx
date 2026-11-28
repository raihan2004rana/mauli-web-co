import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { Project } from '@/lib/types';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
} from 'lucide-react';

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  await ensureDbSeeded();
  const col = await getCollection('projects');
  const project = (await col.findOne({ slug: params.slug })) as Project | null;

  if (!project) {
    return {
      title: 'Project Not Found | MAULI WEB CO.',
    };
  }

  return {
    title: project.seoTitle || `${project.title} — Case Study | MAULI WEB CO.`,
    description: project.seoDescription || project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      images: [project.coverImage],
    },
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  await ensureDbSeeded();
  const col = await getCollection('projects');
  const project = (await col.findOne({ slug: params.slug })) as Project | null;

  if (!project) {
    notFound();
  }

  // Fetch adjacent project for next case study link
  const adjacent = (await col.findOne({
    slug: { $ne: project.slug },
    status: 'published',
  })) as Project | null;

  const plat = (project.platform || '').toLowerCase();
  const isWix = plat.includes('wix');
  const isSquarespace = plat.includes('squarespace');
  const isCustom = plat.includes('custom') || plat.includes('next');

  // Dynamic Theme Palette matching the Welcome Cards
  const theme = isWix
    ? {
        bg: 'bg-[#CCFF00]',
        textColor: 'text-[#151515]',
        headingColor: 'text-[#151515]',
        subtextColor: 'text-black/80',
        mutedColor: 'text-black/60',
        borderColor: 'border-black/15',
        cardBg: 'bg-white text-[#151515] border-black/10 shadow-xl',
        glassBg: 'bg-black/5 border-black/10 text-[#151515]',
        badgeBg: 'bg-[#151515] text-[#CCFF00]',
        accentTag: 'bg-[#151515] text-[#CCFF00]',
        btnPrimary: 'bg-[#151515] hover:bg-black text-[#CCFF00]',
        checkColor: '#151515',
        glowBg: 'bg-[#b8e600]',
        indicatorColor: '#151515',
        isLight: true,
      }
    : isSquarespace
    ? {
        bg: 'bg-[#FFFF00]',
        textColor: 'text-[#151515]',
        headingColor: 'text-[#151515]',
        subtextColor: 'text-black/80',
        mutedColor: 'text-black/60',
        borderColor: 'border-black/15',
        cardBg: 'bg-white text-[#151515] border-black/10 shadow-xl',
        glassBg: 'bg-black/5 border-black/10 text-[#151515]',
        badgeBg: 'bg-[#151515] text-[#FFFF00]',
        accentTag: 'bg-[#151515] text-[#FFFF00]',
        btnPrimary: 'bg-[#151515] hover:bg-black text-[#FFFF00]',
        checkColor: '#151515',
        glowBg: 'bg-[#FFEE00]',
        indicatorColor: '#151515',
        isLight: true,
      }
    : {
        // Custom Next.js (Electric Blue #0000FF)
        bg: 'bg-[#0000FF]',
        textColor: 'text-white',
        headingColor: 'text-white',
        subtextColor: 'text-white/90',
        mutedColor: 'text-white/70',
        borderColor: 'border-white/15',
        cardBg: 'bg-white/10 backdrop-blur-md border-white/20 text-white shadow-xl',
        glassBg: 'bg-white/10 border-white/20 text-white',
        badgeBg: 'bg-[#FFFF00] text-[#151515]',
        accentTag: 'bg-[#FFFF00] text-[#151515]',
        btnPrimary: 'bg-white hover:bg-neutral-100 text-[#0000FF]',
        checkColor: '#FFFF00',
        glowBg: 'bg-[#0000CC]',
        indicatorColor: '#FFFF00',
        isLight: false,
      };

  return (
    <div className={`pt-36 pb-32 ${theme.bg} ${theme.textColor} min-h-screen relative overflow-hidden transition-colors duration-500`}>
      
      {/* Background Architectural Ambient Glow */}
      <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[550px] blur-[160px] opacity-35 pointer-events-none rounded-full ${theme.glowBg}`} />

      {/* Background Subtle Blueprint Grid */}
      <div className={`absolute inset-0 bg-subtle-grid ${theme.isLight ? 'opacity-10 invert' : 'opacity-15'} pointer-events-none`} />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Back Navigation Bar */}
        <div className={`flex items-center justify-between border-b ${theme.borderColor} pb-6`}>
          <Link
            href="/portfolio"
            className={`inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest ${theme.subtextColor} hover:${theme.headingColor} transition-colors`}
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio Archive</span>
          </Link>

          <div className={`flex items-center gap-2 text-xs font-mono ${theme.mutedColor}`}>
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.indicatorColor }} />
            <span>Digital Exhibition &bull; {project.platform}</span>
          </div>
        </div>

        {/* Project Header Stage */}
        <div className={`space-y-6 max-w-5xl border-b ${theme.borderColor} pb-12`}>
          <div className="flex flex-wrap items-center gap-3">
            <span className={`text-xs font-mono uppercase px-3.5 py-1 rounded-full ${theme.badgeBg} font-black shadow-sm`}>
              {project.platform} Platform
            </span>
            <span className={`text-xs font-mono uppercase tracking-wider ${theme.subtextColor}`}>
              Industry: <strong>{project.industry}</strong>
            </span>
            {project.isPlaceholder && (
              <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full ${theme.isLight ? 'bg-black/10 text-black border border-black/20' : 'bg-white/20 text-white border border-white/30'} backdrop-blur-sm`}>
                Editorial Concept Showcase
              </span>
            )}
          </div>

          <h1 className={`font-heading font-black text-4xl sm:text-6xl lg:text-7xl tracking-tight uppercase ${theme.headingColor} leading-[1.02]`}>
            {project.title}
          </h1>

          <p className={`text-base sm:text-xl ${theme.subtextColor} font-normal leading-relaxed max-w-3xl`}>
            {project.shortDescription}
          </p>
        </div>

        {/* Hero Full-Bleed Media Display (Pill Card Rounded Frame) */}
        <div className={`relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-[28px] sm:rounded-[36px] bg-black/40 border ${theme.borderColor} shadow-2xl`}>
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1440px) 100vw, 1440px"
          />
        </div>

        {/* Editorial Storytelling & Metadata Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-4 items-start">
          
          {/* Main Case Study Narrative */}
          <div className="lg:col-span-8 space-y-12">
            
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest font-bold block" style={{ color: theme.indicatorColor }}>
                01 / THE ARCHITECTURAL NARRATIVE &amp; CHALLENGE
              </span>
              <div className={`text-base sm:text-lg ${theme.subtextColor} leading-relaxed font-normal space-y-4 whitespace-pre-line border-l-2 ${theme.borderColor} pl-6`}>
                {project.fullCaseStudy}
              </div>
            </div>

            {/* Key Deliverables & Features */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <div className={`space-y-6 pt-8 border-t ${theme.borderColor}`}>
                <span className="text-xs font-mono uppercase tracking-widest font-bold block" style={{ color: theme.indicatorColor }}>
                  02 / SPECIFICATIONS &amp; ENGINEERING HIGHLIGHTS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className={`p-4 rounded-2xl ${theme.cardBg} flex items-start gap-3 text-xs sm:text-sm`}
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: theme.checkColor }} />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery Image Exhibition */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className={`space-y-6 pt-8 border-t ${theme.borderColor}`}>
                <span className="text-xs font-mono uppercase tracking-widest font-bold block" style={{ color: theme.indicatorColor }}>
                  03 / VISUAL GALLERY EXHIBITS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/30 border ${theme.borderColor} shadow-md group`}
                    >
                      <Image
                        src={img}
                        alt={`${project.title} gallery exhibit ${idx + 1}`}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Adjacent Project Navigation */}
            {adjacent && (
              <div className={`pt-10 border-t ${theme.borderColor}`}>
                <Link
                  href={`/portfolio/${adjacent.slug}`}
                  className={`group block p-6 sm:p-8 rounded-3xl ${theme.cardBg} hover:opacity-95 transition-all`}
                >
                  <span className={`text-[10px] font-mono uppercase tracking-widest ${theme.mutedColor} block mb-2`}>
                    Next Exhibition Piece &rarr;
                  </span>
                  <div className="flex items-center justify-between">
                    <h4 className={`font-heading font-black text-2xl sm:text-3xl ${theme.headingColor} transition-colors`}>
                      {adjacent.title}
                    </h4>
                    <span className={`w-10 h-10 rounded-full ${theme.isLight ? 'bg-black text-white' : 'bg-white/20 text-white'} flex items-center justify-center transition-all`}>
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              </div>
            )}

          </div>

          {/* Right Column: Project Coordinates & Metadata */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className={`p-6 sm:p-8 rounded-3xl ${theme.cardBg} space-y-6`}>
              <span className={`text-[10px] font-mono uppercase tracking-widest ${theme.mutedColor} block border-b ${theme.borderColor} pb-3`}>
                Project Coordinates:
              </span>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className={`${theme.mutedColor} block uppercase text-[10px]`}>Client / Project:</span>
                  <span className={`${theme.headingColor} font-heading font-bold text-sm block mt-0.5`}>{project.title}</span>
                </div>
                <div>
                  <span className={`${theme.mutedColor} block uppercase text-[10px]`}>Platform Standard:</span>
                  <span className="font-bold block mt-0.5" style={{ color: theme.checkColor }}>{project.platform}</span>
                </div>
                <div>
                  <span className={`${theme.mutedColor} block uppercase text-[10px]`}>Category:</span>
                  <span className={`${theme.headingColor} block mt-0.5`}>{project.category}</span>
                </div>
                <div>
                  <span className={`${theme.mutedColor} block uppercase text-[10px]`}>Sprint Duration:</span>
                  <span className={`${theme.headingColor} block mt-0.5`}>{project.projectDuration}</span>
                </div>
              </div>

              {/* Technologies Stack */}
              <div className={`pt-4 border-t ${theme.borderColor} space-y-2`}>
                <span className={`text-[10px] font-mono uppercase tracking-widest ${theme.mutedColor} block`}>
                  Technology Stack:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className={`text-[10px] font-mono px-2.5 py-1 rounded-full ${theme.isLight ? 'bg-black/10 text-black border border-black/15 font-bold' : 'bg-white/15 border border-white/20 text-white font-medium'}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Live Preview Button */}
              {project.liveUrl && (
                <div className={`pt-4 border-t ${theme.borderColor}`}>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full ${theme.btnPrimary} font-heading font-black text-xs uppercase tracking-wider transition-colors shadow-lg`}
                  >
                    <span>Inspect Live Surface</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

            </div>

            {/* Direct Project Inquiry Widget */}
            <div className={`p-6 sm:p-8 rounded-3xl ${theme.isLight ? 'bg-white text-[#151515] border border-black/15' : 'bg-white text-[#151515] border border-white/20'} shadow-2xl space-y-4`}>
              <span className="text-xs font-mono uppercase text-[#0000FF] font-bold block">
                Inspired by this aesthetic?
              </span>
              <h4 className="text-xl font-heading font-black text-[#151515]">
                Let&apos;s Architect Your Flagship
              </h4>
              <p className="text-xs text-neutral-600 leading-relaxed">
                We engineer bespoke digital platforms tailored to your brand identity, conversion metrics, and speed standards.
              </p>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#151515] hover:bg-black text-white text-xs font-heading font-black uppercase tracking-wider transition-all shadow-md"
              >
                <span>Initiate Consultation &rarr;</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
