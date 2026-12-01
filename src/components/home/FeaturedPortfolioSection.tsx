'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ProjectPillCard } from '@/components/portfolio/ProjectPillCard';

const CATEGORIES = [
  { id: 'all', label: 'All Work' },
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

  return (
    <section className="py-24 sm:py-32 bg-[#F5F0E8] text-deepBlack relative overflow-hidden border-b border-[#E8E1D5]">
      
      {/* Texture */}
      <div className="absolute inset-0 bg-subtle-grid opacity-50 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E8E1D5]">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E8E1D5] text-deepBlack text-xs font-mono uppercase tracking-widest shadow-sm">
              <Sparkles className="w-3.5 h-3.5 text-royalBlue" />
              <span>Selected Works &bull; Exhibition</span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-deepBlack uppercase">
              Distinctive digital <br />
              <span className="font-serif italic font-normal text-royalBlue lowercase text-5xl sm:text-7xl">
                craftsmanship.
              </span>
            </h2>
            <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
              Explore how we translate bespoke visual directions across Custom Next.js, Wix Studio, and Squarespace.
            </p>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs font-bold transition-all duration-200',
                    isActive
                      ? 'bg-deepBlack text-white shadow-sm'
                      : 'bg-white text-[#555555] hover:text-deepBlack hover:bg-[#FAF9F6] border border-[#E8E1D5]'
                  )}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Exhibition Projects Display (Halo Lab / Dribbble Pill Card Grid) */}
        {loading ? (
          <div className="text-center py-24 font-mono text-xs text-[#8C8C8C] animate-pulse">
            Loading digital exhibition archive...
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project, idx) => (
              <ProjectPillCard
                key={project._id || project.id || project.slug}
                title={project.title}
                category={project.category}
                description={project.shortDescription}
                metrics={project.projectDuration ? `${project.industry} • ${project.projectDuration}` : project.industry}
                technologies={project.technologies}
                image={project.coverImage}
                link={`/portfolio/${project.slug}`}
                platform={project.platform}
                priority={idx === 0}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 font-mono text-xs text-[#888888]">
            No projects found matching the selected filter.
          </div>
        )}

        {/* Bottom Link to Full Portfolio */}
        <div className="pt-6 text-center">
          <Link
            href="/portfolio"
            className="btn-black px-8 py-4 text-xs font-extrabold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <span>View All Works (04)</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

      </div>
    </section>
  );
};
