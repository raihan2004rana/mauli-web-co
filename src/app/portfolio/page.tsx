'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Search, Sparkles, ArrowUpRight, ExternalLink, Filter, Layers } from 'lucide-react';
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
        // Fetch all projects (including draft placeholders for initial showcase)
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
    // 1. Filter Tab matching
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

    // 2. Search Query matching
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
    <div className="pt-28 pb-24 bg-lightBg min-h-screen">
      {/* Header */}
      <section className="bg-navy text-white py-16 mb-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 text-sky text-xs font-bold uppercase tracking-wider border border-white/10">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Curated Agency Showcase</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight">
            Portfolio & Case Studies
          </h1>
          <p className="text-slate-300 text-base sm:text-lg leading-relaxed">
            Discover how we apply Custom Next.js, Wix Studio, and Squarespace to create high-performing digital experiences for brands worldwide.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls: Search & Filter Tabs */}
        <div className="space-y-6 mb-12">
          
          {/* Search bar */}
          <div className="relative max-w-md mx-auto sm:mx-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by keyword, industry, or tech..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 bg-white text-sm text-navy placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-royal/30 focus:border-royal shadow-sm"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveFilter(tab)}
                className={cn(
                  'px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200',
                  activeFilter === tab
                    ? 'bg-navy text-white shadow-md shadow-navy/20'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-navy hover:bg-slate-50'
                )}
              >
                {tab}
              </button>
            ))}
          </div>

        </div>

        {/* Projects Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-96 rounded-2xl bg-white border border-slate-200 animate-pulse" />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4">
            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <Filter className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-xl text-navy">No Matching Projects</h3>
            <p className="text-xs text-slate-500">
              No projects found for &ldquo;{activeFilter}&rdquo; {searchQuery && `and &ldquo;${searchQuery}&rdquo;`}. Try clearing filters or search terms.
            </p>
            <Button
              onClick={() => {
                setActiveFilter('All Projects');
                setSearchQuery('');
              }}
              variant="outline"
              size="sm"
            >
              Reset Filters
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.slug || project._id}
                className="group bg-white rounded-2xl border border-surfaceBorder overflow-hidden hover:shadow-premium-hover transition-all duration-300 flex flex-col"
              >
                {/* Cover Image */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <Image
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                    <Badge platform={project.platform} size="md" className="shadow-sm" />
                    <span className="bg-navy/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10">
                      {project.category}
                    </span>
                    {project.status === 'draft' && (
                      <span className="bg-amber-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Concept Showcase
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-7 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-2">
                      <h3 className="font-heading font-black text-2xl text-navy group-hover:text-royal transition-colors">
                        {project.title}
                      </h3>
                      <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
                        {project.projectDuration}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                      Industry: {project.industry}
                    </p>

                    <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">
                      {project.shortDescription}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 5).map((tech, i) => (
                        <span
                          key={i}
                          className="text-[11px] bg-lightBg border border-slate-200 text-slate-600 px-2 py-0.5 rounded font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Link */}
                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      href={`/portfolio/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-bold text-royal hover:text-royal-hover group-hover:translate-x-1 transition-transform"
                    >
                      <span>Read Case Study</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-slate-400 hover:text-navy flex items-center gap-1 transition-colors"
                      >
                        <span>Live Site</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
