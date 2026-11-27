'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { Search, ArrowUpRight, Sparkles, Filter } from 'lucide-react';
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
    <div className="pt-36 pb-32 bg-ink text-white min-h-screen relative overflow-hidden">
      
      {/* Background Blueprint Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 relative z-10 space-y-16">
        
        {/* Editorial Header */}
        <div className="space-y-6 max-w-4xl border-b border-white/10 pb-12">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-royal animate-pulse-subtle" />
            <span className="text-xs uppercase font-mono tracking-widest text-softGrey">
              Selected Works &bull; 2024 &ndash; 2026
            </span>
          </div>

          <h1 className="font-heading font-black text-5xl sm:text-7xl lg:text-8xl tracking-tightest uppercase text-white leading-[0.95]">
            A Digital <br />
            <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-6xl sm:text-8xl lg:text-9xl">
              exhibition.
            </span>
          </h1>

          <p className="text-base sm:text-xl text-softGrey font-normal leading-relaxed max-w-2xl">
            A curated showcase of bespoke digital applications, luxury e-commerce storefronts, and architectural monographs across Custom Next.js, Wix Studio, and Squarespace.
          </p>
        </div>

        {/* Filter Controls & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
          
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
                    'px-4 py-2 rounded-sm uppercase tracking-wider transition-all duration-200 font-bold border',
                    isSelected
                      ? 'bg-royal border-royal text-white shadow-glow-royal'
                      : 'bg-white/5 border-white/10 text-softGrey hover:text-white hover:bg-white/10'
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search Box */}
          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-softGrey absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by keyword or stack..."
              className="w-full h-10 pl-10 pr-4 rounded-sm bg-white/5 border border-white/10 text-xs font-mono text-white placeholder:text-softGrey focus:outline-none focus:border-royal transition-colors"
            />
          </div>

        </div>

        {/* Exhibition Projects Display */}
        {loading ? (
          <div className="text-center py-24 font-mono text-xs text-softGrey animate-pulse">
            Loading digital exhibition archive...
          </div>
        ) : filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
            {filteredProjects.map((project, idx) => (
              <div key={project._id || project.id || project.slug} className="group space-y-4">
                
                <Link href={`/portfolio/${project.slug}`} className="block relative aspect-[16/11] w-full overflow-hidden rounded-sm bg-neutral-900 border border-white/10">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 bg-ink/80 backdrop-blur-md px-3 py-1 rounded-sm text-[10px] font-mono uppercase text-white tracking-wider border border-white/10">
                    {project.platform}
                  </div>
                  {project.isPlaceholder && (
                    <div className="absolute top-4 right-4 bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-sm text-[9px] font-mono uppercase">
                      Concept Showcase
                    </div>
                  )}
                </Link>

                <div className="space-y-2 pt-2">
                  <div className="flex items-center justify-between text-xs font-mono text-softGrey">
                    <span>Piece 0{idx + 1} / {project.category}</span>
                    <span>{project.projectDuration}</span>
                  </div>

                  <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight uppercase group-hover:text-royal transition-colors flex items-center justify-between">
                    <Link href={`/portfolio/${project.slug}`}>
                      {project.title}
                    </Link>
                    <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </h3>

                  <p className="text-xs sm:text-sm text-softGrey leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded-sm bg-white/5 border border-white/10 text-softGrey">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 space-y-4 font-mono text-xs text-softGrey">
            <p>No project entries match your current filter criteria.</p>
            <button
              type="button"
              onClick={() => { setActiveFilter('All Projects'); setSearchQuery(''); }}
              className="text-royal underline uppercase font-bold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Ethical Transparency Note */}
        <div className="p-6 rounded-sm bg-white/5 border border-white/10 max-w-2xl text-xs font-mono text-softGrey space-y-1">
          <span className="text-royal font-bold uppercase block">[ Authenticity Standard ]</span>
          <p className="leading-relaxed">
            Placeholder showcase entries are clearly marked and reflect architectural design concepts. Verified client case studies replace placeholders upon live commercial deployment.
          </p>
        </div>

      </div>
    </div>
  );
}
