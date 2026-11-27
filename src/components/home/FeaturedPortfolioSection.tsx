'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { ArrowUpRight, ExternalLink, Sparkles } from 'lucide-react';

export const FeaturedPortfolioSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        // Fetch featured projects (or fall back to first projects)
        const res = await fetch('/api/portfolio?status=all&admin=true');
        const data = await res.json();
        if (data.projects) {
          // Take up to 4 projects
          setProjects(data.projects.slice(0, 4));
        }
      } catch (err) {
        console.error('Failed to load portfolio:', err);
      } finally {
        setLoading(false);
      }
    }
    loadFeatured();
  }, []);

  return (
    <section className="py-24 bg-white border-b border-surfaceBorder/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-royal/10 text-royal text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works & Capabilities</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-navy tracking-tight">
              Crafted With Purpose Across Every Platform
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              Explore how we leverage Custom Development, Wix Studio, and Squarespace to achieve distinct visual aesthetics and business objectives.
            </p>
          </div>

          <Button href="/portfolio" variant="navy" size="md" className="shrink-0 self-start md:self-auto">
            <span>View Full Portfolio</span>
            <ArrowUpRight className="w-4 h-4 ml-1.5" />
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.slug || project._id}
              className="group bg-lightBg rounded-2xl border border-surfaceBorder overflow-hidden hover:shadow-premium-hover transition-all duration-300 flex flex-col"
            >
              {/* Image Preview Container */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={project.coverImage}
                  alt={project.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                
                {/* Overlay Badges */}
                <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                  <Badge platform={project.platform} size="md" className="shadow-sm" />
                  <span className="bg-navy/80 backdrop-blur-md text-white text-[11px] font-semibold px-2.5 py-1 rounded-full border border-white/10">
                    {project.category}
                  </span>
                  {project.status === 'draft' && (
                    <span className="bg-amber-500/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Preview Concept
                    </span>
                  )}
                </div>
              </div>

              {/* Card Body */}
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

                  <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.shortDescription}
                  </p>

                  {/* Technologies tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[11px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Link */}
                <div className="pt-4 border-t border-slate-200/70 flex items-center justify-between">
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

      </div>
    </section>
  );
};
