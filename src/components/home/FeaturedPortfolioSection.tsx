'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Project } from '@/lib/types';
import { 
  ArrowRight, 
  Sparkles, 
  Code2, 
  Layout, 
  Compass, 
  Layers,
  ArrowUpRight
} from 'lucide-react';

const CATEGORIES = [
  { id: 'all', label: 'All Projects' },
  { id: 'custom', label: 'Custom Next.js' },
  { id: 'wix', label: 'Wix Studio' },
  { id: 'squarespace', label: 'Squarespace 7.1' },
];

export const FeaturedPortfolioSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    async function loadFeatured() {
      try {
        const res = await fetch('/api/portfolio?status=all&admin=true');
        const data = await res.json();
        if (data.projects) {
          setProjects(data.projects);
        }
      } catch (err) {
        console.error('Failed to load portfolio:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  const filteredProjects = projects.filter((p) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'custom') return p.platform === 'Custom';
    if (activeFilter === 'wix') return p.platform === 'Wix';
    if (activeFilter === 'squarespace') return p.platform === 'Squarespace';
    return true;
  });

  const getPlatformBadge = (platform: string) => {
    switch (platform) {
      case 'Custom':
        return {
          label: 'Custom Next.js',
          icon: Code2,
        };
      case 'Wix':
        return {
          label: 'Wix Studio',
          icon: Layout,
        };
      case 'Squarespace':
        return {
          label: 'Squarespace 7.1',
          icon: Compass,
        };
      default:
        return {
          label: platform,
          icon: Layers,
        };
    }
  };

  return (
    <section className="relative py-24 px-5 sm:px-8 lg:px-12 bg-[#FAF8F5] text-[#0D0D0D] border-b border-[#E8E4DA] overflow-hidden">
      {/* Subtle Sand Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-8 border-b border-[#E8E4DA]">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span>Selected Works &bull; Case Studies</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight text-[#0D0D0D]">
              An Exhibition of{' '}
              <span className="font-serif italic font-normal text-[#666666] lowercase text-5xl sm:text-6xl lg:text-7xl">
                character
              </span>{' '}
              and precision.
            </h2>
            <p className="text-[#525252] text-base sm:text-lg leading-relaxed">
              Explore how we translate bespoke design directions across Custom Next.js web applications, Wix Studio visual systems, and Squarespace architectural portfolios.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FFFFFF] hover:bg-[#FAF8F5] text-[#0D0D0D] font-semibold text-sm border border-[#E8E4DA] shadow-sm transition-all duration-200"
            >
              <span>View All 4 Projects</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {CATEGORIES.map((cat) => {
            const isActive = activeFilter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[#0D0D0D] text-white shadow-sm'
                    : 'bg-[#FFFFFF] text-[#666666] hover:text-[#0D0D0D] hover:bg-[#FAF8F5] border border-[#E8E4DA]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const platformConfig = getPlatformBadge(project.platform);
            const PlatformIcon = platformConfig.icon;

            return (
              <div
                key={project._id || project.slug}
                className="group rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-[#0D0D0D]/30 hover:shadow-clean-hover flex flex-col justify-between shadow-clean-card"
              >
                <div>
                  {/* Browser Chrome Header */}
                  <div className="px-5 py-3.5 bg-[#FAF8F5] border-b border-[#E8E4DA] flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DA]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DA]" />
                      <span className="w-2.5 h-2.5 rounded-full bg-[#E8E4DA]" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D]">
                        <PlatformIcon className="w-3 h-3 text-[#666666]" />
                        <span>{platformConfig.label}</span>
                      </span>
                    </div>
                  </div>

                  {/* Project Image with Subtle Zoom on Hover */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-[#FAF8F5]">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />

                    {/* Floating Category Tag */}
                    <div className="absolute top-4 left-4">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/90 text-[#0D0D0D] backdrop-blur-md shadow-sm border border-white/50">
                        {project.category}
                      </span>
                    </div>

                    {/* Duration Pill */}
                    <div className="absolute bottom-4 right-4">
                      <span className="text-xs text-white font-mono bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/20">
                        {project.projectDuration || 'Sprint Build'}
                      </span>
                    </div>
                  </div>

                  {/* Details Area */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0D0D0D] group-hover:underline underline-offset-4 transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#525252] leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-[#FAF8F5] text-[#525252] border border-[#E8E4DA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="px-6 sm:px-8 py-4 bg-[#FAF8F5] border-t border-[#E8E4DA] flex items-center justify-between">
                  <span className="text-xs text-[#666666] font-mono">
                    Industry: <strong className="text-[#0D0D0D]">{project.industry}</strong>
                  </span>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D0D0D] group-hover:underline underline-offset-4 transition-colors"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Exhibition Footer Link */}
        <div className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#0D0D0D] hover:bg-[#262626] text-white font-bold text-sm shadow-sm transition-all duration-200"
          >
            <span>Explore All Client Acquisitions &bull; Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
