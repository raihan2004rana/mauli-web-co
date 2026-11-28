'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { Search, ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function PortfolioPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [searchQuery, setSearchQuery] = useState('');

  const filterTabs = [
    'All Projects',
    'Custom Development',
    'Wix',
    'Squarespace',
    'E-commerce',
    'Business',
    'Portfolio',
    'Web Applications',
  ];

  useEffect(() => {
    async function loadProjects() {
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
    loadProjects();
  }, []);

  const filteredProjects = projects.filter((project) => {
    let matchesTab = true;
    if (activeFilter === 'Custom Development') {
      matchesTab = project.platform === 'Custom';
    } else if (activeFilter === 'Wix') {
      matchesTab = project.platform === 'Wix';
    } else if (activeFilter === 'Squarespace') {
      matchesTab = project.platform === 'Squarespace';
    } else if (activeFilter !== 'All Projects') {
      matchesTab = project.category === activeFilter;
    }

    let matchesSearch = true;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      matchesSearch =
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.industry.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));
    }

    return matchesTab && matchesSearch;
  });

  return (
    <div className="pt-32 pb-32 bg-[#FAF8F5] text-[#0D0D0D] min-h-screen relative overflow-hidden">
      
      {/* Subtle Sand Texture */}
      <div className="absolute inset-0 bg-cream-grid opacity-40 pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 relative z-10 space-y-16">
        
        {/* Editorial Header */}
        <div className="space-y-6 max-w-4xl border-b border-[#E8E4DA] pb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-[#0D0D0D] text-xs font-mono uppercase tracking-widest shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>Selected Works &bull; 2024 &ndash; 2026</span>
          </div>

          <h1 className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tight uppercase text-[#0D0D0D] leading-[0.95]">
            A Digital <br />
            <span className="font-serif italic font-normal text-[#666666] lowercase text-6xl sm:text-8xl lg:text-9xl">
              exhibition.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-[#525252] font-normal leading-relaxed max-w-2xl">
            A curated showcase of bespoke digital applications, luxury e-commerce storefronts, and architectural monographs across Custom Next.js, Wix Studio, and Squarespace.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#E8E4DA]">
          
          {/* Platform & Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {filterTabs.map((tab) => {
              const isSelected = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={cn(
                    'px-4 py-2 rounded-full uppercase tracking-wider transition-all duration-200 font-semibold border text-xs',
                    isSelected
                      ? 'bg-[#0D0D0D] border-[#0D0D0D] text-white shadow-sm'
                      : 'bg-[#FFFFFF] border-[#E8E4DA] text-[#666666] hover:text-[#0D0D0D] hover:bg-[#FAF8F5]'
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#8C8C8C] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search keyword or stack..."
              className="w-full h-10 pl-10 pr-4 rounded-full bg-[#FFFFFF] border border-[#E8E4DA] text-xs font-mono text-[#0D0D0D] placeholder:text-[#8C8C8C] focus:outline-none focus:border-[#0D0D0D] transition-colors shadow-sm"
            />
          </div>

        </div>

        {/* Exhibition Projects Display */}
        {loading ? (
          <div className="text-center py-24 font-mono text-xs text-[#8C8C8C] animate-pulse">
            Loading digital exhibition archive...
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12">
            {filteredProjects.map((project, idx) => (
              <div
                key={project._id || project.id || project.slug}
                className="group rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] overflow-hidden shadow-clean-card hover:shadow-clean-hover hover:border-[#0D0D0D]/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <Link href={`/portfolio/${project.slug}`} className="block relative aspect-[16/10] w-full overflow-hidden bg-[#FAF8F5]">
                    <Image
                      src={project.coverImage}
                      alt={project.title}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 bg-[#FFFFFF]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-mono uppercase font-bold text-[#0D0D0D] tracking-wider border border-[#E8E4DA] shadow-sm">
                      {project.platform}
                    </div>
                    {project.isPlaceholder && (
                      <div className="absolute top-4 right-4 bg-amber-500/20 text-amber-900 border border-amber-500/40 px-2.5 py-0.5 rounded-full text-[9px] font-mono uppercase backdrop-blur-md font-bold">
                        Concept Showcase
                      </div>
                    )}
                  </Link>

                  <div className="p-7 space-y-3">
                    <div className="flex items-center justify-between text-xs font-mono text-[#8C8C8C]">
                      <span>Piece 0{idx + 1} &bull; {project.category}</span>
                      <span>{project.projectDuration}</span>
                    </div>

                    <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#0D0D0D] tracking-tight group-hover:underline underline-offset-4 transition-colors flex items-center justify-between">
                      <Link href={`/portfolio/${project.slug}`}>
                        {project.title}
                      </Link>
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform text-[#0D0D0D]" />
                    </h3>

                    <p className="text-xs sm:text-sm text-[#525252] leading-relaxed line-clamp-2">
                      {project.shortDescription}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {project.technologies.slice(0, 4).map((tech, i) => (
                        <span key={i} className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FAF8F5] border border-[#E8E4DA] text-[#666666]">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-7 py-4 bg-[#FAF8F5] border-t border-[#E8E4DA] flex items-center justify-between text-xs font-mono text-[#666666]">
                  <span>Industry: <strong className="text-[#0D0D0D]">{project.industry}</strong></span>
                  <Link href={`/portfolio/${project.slug}`} className="font-bold text-[#0D0D0D] hover:underline underline-offset-4">
                    Case Study &rarr;
                  </Link>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 space-y-4 font-mono text-xs text-[#8C8C8C]">
            <p>No project entries match your current filter criteria.</p>
            <button
              type="button"
              onClick={() => { setActiveFilter('All Projects'); setSearchQuery(''); }}
              className="text-[#0D0D0D] underline uppercase font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Ethical Transparency Note */}
        <div className="p-6 rounded-3xl bg-[#FFFFFF] border border-[#E8E4DA] max-w-2xl text-xs font-mono text-[#666666] space-y-1 shadow-sm">
          <span className="text-[#0D0D0D] font-bold uppercase block">&bull; Authenticity Standard</span>
          <p className="leading-relaxed">
            Placeholder showcase entries are clearly marked and reflect architectural design concepts. Verified client case studies replace placeholders upon live commercial deployment.
          </p>
        </div>

      </div>
    </div>
  );
}
