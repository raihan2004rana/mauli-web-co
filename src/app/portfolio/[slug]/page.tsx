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

  return (
    <div className="pt-36 pb-32 bg-ink text-white min-h-screen relative overflow-hidden">
      
      {/* Background Subtle Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 space-y-16">
        
        {/* Back Navigation */}
        <div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-softGrey hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Digital Exhibition</span>
          </Link>
        </div>

        {/* Project Header Stage */}
        <div className="space-y-6 max-w-5xl border-b border-white/10 pb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-mono uppercase px-3 py-1 rounded-full bg-[#FFD84D] text-[#151515] font-bold">
              {project.platform} Platform
            </span>
            <span className="text-xs font-mono uppercase tracking-wider text-softGrey">
              Industry: {project.industry}
            </span>
            {project.isPlaceholder && (
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                Editorial Concept Showcase
              </span>
            )}
          </div>

          <h1 className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-white leading-[0.95]">
            {project.title}
          </h1>

          <p className="text-lg sm:text-2xl text-softGrey font-normal leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>
        </div>

        {/* Hero Full-Bleed Media Display */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-sm bg-neutral-900 border border-white/10 shadow-editorial">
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
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pt-8 items-start">
          
          {/* Main Case Study Narrative */}
          <div className="lg:col-span-8 space-y-12">
            
            <div className="space-y-6">
              <span className="text-xs font-mono uppercase tracking-widest text-[#FFD84D] font-bold block">
                01 / THE NARRATIVE & CHALLENGE
              </span>
              <div className="text-base sm:text-lg text-softGrey leading-relaxed font-normal space-y-4 whitespace-pre-line border-l-2 border-white/10 pl-6">
                {project.fullCaseStudy}
              </div>
            </div>

            {/* Key Deliverables & Features */}
            {project.keyFeatures && project.keyFeatures.length > 0 && (
              <div className="space-y-6 pt-6 border-t border-white/10">
                <span className="text-xs font-mono uppercase tracking-widest text-[#FFD84D] font-bold block">
                  02 / ARCHITECTURAL SPECIFICATIONS & HIGHLIGHTS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 flex items-start gap-3 text-xs sm:text-sm text-softGrey-light"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Gallery Image Exhibition */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div className="space-y-6 pt-6 border-t border-white/10">
                <span className="text-xs font-mono uppercase tracking-widest text-[#FFD84D] font-bold block">
                  03 / VISUAL GALLERY EXHIBITS
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.galleryImages.map((img, idx) => (
                    <div
                      key={idx}
                      className="relative aspect-[4/3] rounded-sm overflow-hidden bg-neutral-900 border border-white/10"
                    >
                      <Image
                        src={img}
                        alt={`${project.title} gallery exhibit ${idx + 1}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

          {/* Right Column: Project Coordinates & Metadata */}
          <div className="lg:col-span-4 space-y-8">
            
            <div className="p-6 sm:p-8 rounded-sm bg-ink-subtle border border-white/10 shadow-sm space-y-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey block border-b border-white/10 pb-3">
                Project Coordinates:
              </span>

              <div className="space-y-4 text-xs font-mono">
                <div>
                  <span className="text-softGrey block uppercase text-[10px]">Client / Concept:</span>
                  <span className="text-white font-heading font-bold text-sm">{project.title}</span>
                </div>
                <div>
                  <span className="text-softGrey block uppercase text-[10px]">Development Platform:</span>
                  <span className="text-royal font-bold">{project.platform}</span>
                </div>
                <div>
                  <span className="text-softGrey block uppercase text-[10px]">Category:</span>
                  <span className="text-white">{project.category}</span>
                </div>
                <div>
                  <span className="text-softGrey block uppercase text-[10px]">Sprint Duration:</span>
                  <span className="text-white">{project.projectDuration}</span>
                </div>
              </div>

              {/* Technologies Stack */}
              <div className="pt-4 border-t border-white/10 space-y-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-softGrey block">
                  Technology Stack:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-softGrey"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Live Preview Button */}
              {project.liveUrl && (
                <div className="pt-4 border-t border-white/10">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-white/10 hover:bg-[#FFD84D] hover:text-[#151515] text-white text-xs font-heading font-black uppercase tracking-wider transition-colors"
                  >
                    <span>Inspect Live Surface</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

            </div>

            {/* Direct Project Inquiry Widget */}
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <span className="text-xs font-mono uppercase text-[#FFD84D] font-bold">
                Like this direction?
              </span>
              <p className="text-xs text-softGrey leading-relaxed">
                We can architect a similar digital platform tailored to your brand aesthetic and commercial goals.
              </p>
              <Link
                href="/contact"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-full bg-[#FFD84D] hover:bg-[#ffe066] text-[#151515] text-xs font-heading font-black uppercase tracking-wider transition-colors"
              >
                <span>Initiate Project Consultation &rarr;</span>
              </Link>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
