import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getCollection } from '@/lib/db';
import { ensureDbSeeded } from '@/lib/seed';
import { Project } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import {
  ArrowLeft,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  Calendar,
  Layers,
  Sparkles,
  Code2,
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

  return (
    <div className="pt-28 pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-navy transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Portfolio Showcase</span>
          </Link>
        </div>

        {/* Hero Header */}
        <div className="space-y-6 mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <Badge platform={project.platform} size="md" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
              {project.category}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              Industry: {project.industry}
            </span>
            {project.status === 'draft' && (
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700 bg-amber-100 px-3 py-1 rounded-full">
                Concept Preview
              </span>
            )}
          </div>

          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-navy tracking-tight">
            {project.title}
          </h1>

          <p className="text-lg sm:text-xl text-slate-600 max-w-4xl leading-relaxed">
            {project.shortDescription}
          </p>

          {/* Metadata quick stats */}
          <div className="pt-4 border-t border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Platform</span>
              <span className="font-semibold text-navy mt-0.5 block">{project.platform}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Duration</span>
              <span className="font-semibold text-navy mt-0.5 block">{project.projectDuration}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Website Category</span>
              <span className="font-semibold text-navy mt-0.5 block">{project.category}</span>
            </div>
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">Live Engagement</span>
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-royal hover:underline inline-flex items-center gap-1 mt-0.5"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-slate-400">Available on request</span>
              )}
            </div>
          </div>
        </div>

        {/* Featured Hero Cover Image */}
        <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-surfaceBorder shadow-premium mb-16 bg-slate-100">
          <Image
            src={project.coverImage}
            alt={project.title}
            fill
            priority
            className="object-cover object-center"
            sizes="100vw"
          />
        </div>

        {/* Content Layout: Case study & Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
          
          {/* Main Case Study */}
          <div className="lg:col-span-8 space-y-10">
            <div>
              <h2 className="font-heading font-black text-2xl sm:text-3xl text-navy mb-4">
                Project Overview & Challenge
              </h2>
              <div className="text-slate-700 text-base leading-relaxed space-y-4 whitespace-pre-line">
                {project.fullCaseStudy}
              </div>
            </div>

            {/* Key Features */}
            <div>
              <h3 className="font-heading font-black text-2xl text-navy mb-4">
                Key Deliverables & Implemented Features
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {project.keyFeatures.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-lightBg border border-surfaceBorder flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-royal shrink-0 mt-0.5" />
                    <span className="text-sm font-medium text-slate-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Image Gallery */}
            {project.galleryImages && project.galleryImages.length > 0 && (
              <div>
                <h3 className="font-heading font-black text-2xl text-navy mb-4">
                  Visual Details & Compositions
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.galleryImages.map((img, i) => (
                    <div
                      key={i}
                      className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100"
                    >
                      <Image
                        src={img}
                        alt={`${project.title} gallery detail ${i + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar Specs */}
          <div className="lg:col-span-4 space-y-6">
            <div className="p-7 rounded-2xl bg-lightBg border border-surfaceBorder space-y-6">
              <div>
                <h4 className="font-heading font-bold text-base text-navy uppercase tracking-wider mb-3">
                  Technologies & Ecosystem
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((t, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-white border border-slate-200 text-slate-700 font-mono px-3 py-1 rounded-md font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 space-y-4">
                <h4 className="font-heading font-bold text-base text-navy">
                  Need a Similar Website?
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  We can engineer a tailored solution on {project.platform} or recommend alternative platforms based on your exact budget and timeline.
                </p>
                <Button
                  href={`/contact?platform=${encodeURIComponent(project.platform)}`}
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  <span>Inquire for Similar Project</span>
                  <ArrowUpRight className="w-4 h-4 ml-1.5" />
                </Button>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
