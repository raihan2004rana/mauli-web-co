'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { 
  ArrowRight, 
  Sparkles, 
  ExternalLink, 
  Code2, 
  Layout, 
  Compass, 
  TrendingUp, 
  Zap, 
  Layers,
  Flame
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
          label: 'Custom Next.js & TS',
          icon: Code2,
          color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
          glow: 'group-hover:border-blue-500/50 group-hover:shadow-glow-royal',
        };
      case 'Wix':
        return {
          label: 'Wix Studio Interactive',
          icon: Layout,
          color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
          glow: 'group-hover:border-emerald-500/50 group-hover:shadow-glow-emerald',
        };
      case 'Squarespace':
        return {
          label: 'Squarespace 7.1 Editorial',
          icon: Compass,
          color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
          glow: 'group-hover:border-purple-500/50 group-hover:shadow-glow-purple',
        };
      default:
        return {
          label: platform,
          icon: Layers,
          color: 'text-slate-300 bg-slate-800 border-slate-700',
          glow: 'group-hover:border-slate-500',
        };
    }
  };

  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[#070D1E] overflow-hidden text-white">
      {/* Radiant ambient glow */}
      <div className="absolute top-1/4 -left-36 w-[550px] h-[550px] bg-blue-600/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-36 w-[550px] h-[550px] bg-purple-600/15 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-mesh-vibrant opacity-25 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 pb-8 border-b border-slate-800">
          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works & Case Studies</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              An Exhibition of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
                High-Impact Design
              </span>{' '}
              & Speed.
            </h2>
            <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
              Explore how we translate bespoke design directions across Custom Next.js web applications, Wix Studio visual systems, and Squarespace architectural portfolios.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-white font-semibold text-sm border border-slate-700/80 hover:border-slate-500 transition-all duration-300 shadow-sm"
            >
              <span>View All 4 Projects</span>
              <ArrowRight className="w-4 h-4" />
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
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-glow-royal'
                    : 'bg-slate-900/60 text-slate-400 hover:text-white hover:bg-slate-800/80 border border-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredProjects.map((project, idx) => {
            const platformConfig = getPlatformBadge(project.platform);
            const PlatformIcon = platformConfig.icon;

            return (
              <div
                key={project._id || project.slug}
                className={`group rounded-3xl bg-slate-900/80 border border-slate-800 overflow-hidden backdrop-blur-xl transition-all duration-500 hover:-translate-y-1.5 flex flex-col justify-between ${platformConfig.glow}`}
              >
                <div>
                  {/* Browser Chrome Header */}
                  <div className="px-5 py-3.5 bg-slate-950/70 border-b border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${platformConfig.color}`}>
                        <PlatformIcon className="w-3 h-3" />
                        <span>{platformConfig.label}</span>
                      </span>
                    </div>
                  </div>

                  {/* Project Image with Zoom on Hover */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-950">
                    <img
                      src={project.coverImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-80" />

                    {/* Floating Category Tag */}
                    <div className="absolute top-4 left-4">
                      <span className="text-xs font-semibold px-3 py-1 rounded-lg bg-slate-950/80 text-white backdrop-blur-md border border-white/10">
                        {project.category}
                      </span>
                    </div>

                    {/* Duration / Status Pill */}
                    <div className="absolute bottom-4 right-4">
                      <span className="text-xs text-slate-300 font-mono bg-slate-900/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700">
                        {project.projectDuration || 'Sprint Build'}
                      </span>
                    </div>
                  </div>

                  {/* Details Area */}
                  <div className="p-6 sm:p-8 space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-300 group-hover:to-cyan-200 transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-slate-800/80 text-slate-300 border border-slate-700/60"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Action Bar */}
                <div className="px-6 sm:px-8 py-4 bg-slate-950/50 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-xs text-slate-400 font-mono">
                    Industry: <strong className="text-slate-200">{project.industry}</strong>
                  </span>

                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-400 group-hover:text-blue-300 transition-colors"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Global Exhibition Footer Banner */}
        <div className="mt-16 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-glow-royal transition-all duration-300 hover:scale-[1.02]"
          >
            <span>Explore All Client Acquisitions & Case Studies</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
