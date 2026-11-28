'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { ArrowUpRight, ArrowRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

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

        {/* Asymmetrical Project Exhibition Layout */}
        <div className="space-y-12">
          
          {/* Piece 1: Large Asymmetric Showcase (Maison Élora) */}
          {filteredProjects[0] && (
            <div className="group rounded-3xl bg-white border border-[#E8E1D5] overflow-hidden shadow-clean-card hover:shadow-clean-hover transition-all duration-300">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                
                {/* Image (7 cols) */}
                <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-neutral-100">
                  <Image
                    src={filteredProjects[0].coverImage}
                    alt={filteredProjects[0].title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-deepBlack font-bold text-xs shadow-sm">
                      {filteredProjects[0].platform}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-vibrantYellow text-deepBlack font-extrabold text-[11px] shadow-sm">
                      Concept Showcase
                    </span>
                  </div>
                </div>

                {/* Content (5 cols) */}
                <div className="lg:col-span-5 p-8 sm:p-12 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase text-[#888888] tracking-widest block">
                      Feature 01 &bull; {filteredProjects[0].category}
                    </span>
                    <h3 className="text-3xl sm:text-4xl font-black text-deepBlack tracking-tight">
                      {filteredProjects[0].title}
                    </h3>
                    <p className="text-sm text-[#555555] leading-relaxed">
                      {filteredProjects[0].shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E8E1D5]">
                    {filteredProjects[0].technologies.slice(0, 4).map((tech, i) => (
                      <span key={i} className="text-xs font-mono px-3 py-1 rounded-full bg-[#F5F0E8] text-[#555555]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="pt-2">
                    <Link
                      href={`/portfolio/${filteredProjects[0].slug}`}
                      className="btn-black px-6 py-3.5 text-xs font-bold uppercase tracking-wider group/link inline-flex items-center gap-2"
                    >
                      <span>View Case Study</span>
                      <ArrowUpRight className="w-4 h-4 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* Pieces 2 & 3: Alternating 2-Column Split Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Piece 2: Vanguard Robotics (High-Contrast Charcoal Card) */}
            {filteredProjects[1] && (
              <div className="group rounded-3xl bg-charcoal text-white border border-charcoal/80 overflow-hidden shadow-black-card hover:shadow-2xl transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                    <Image
                      src={filteredProjects[1].coverImage}
                      alt={filteredProjects[1].title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full bg-white text-deepBlack font-bold text-xs shadow-sm">
                        {filteredProjects[1].platform}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-vibrantYellow text-deepBlack font-extrabold text-[11px]">
                        Concept Showcase
                      </span>
                    </div>
                  </div>

                  <div className="p-8 space-y-3">
                    <span className="text-xs font-mono uppercase text-softSkyBlue tracking-widest block">
                      Feature 02 &bull; {filteredProjects[1].category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                      {filteredProjects[1].title}
                    </h3>
                    <p className="text-xs text-neutral-300 leading-relaxed line-clamp-2">
                      {filteredProjects[1].shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <Link
                    href={`/portfolio/${filteredProjects[1].slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-vibrantYellow hover:underline uppercase tracking-wider"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

            {/* Piece 3: Solstice Wellness (Warm Off-white Card) */}
            {filteredProjects[2] && (
              <div className="group rounded-3xl bg-white border border-[#E8E1D5] overflow-hidden shadow-clean-card hover:shadow-clean-hover transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-neutral-100">
                    <Image
                      src={filteredProjects[2].coverImage}
                      alt={filteredProjects[2].title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 flex gap-2">
                      <span className="px-3 py-1 rounded-full bg-white text-deepBlack font-bold text-xs shadow-sm">
                        {filteredProjects[2].platform}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-vibrantYellow text-deepBlack font-extrabold text-[11px]">
                        Concept Showcase
                      </span>
                    </div>
                  </div>

                  <div className="p-8 space-y-3">
                    <span className="text-xs font-mono uppercase text-[#888888] tracking-widest block">
                      Feature 03 &bull; {filteredProjects[2].category}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-deepBlack tracking-tight">
                      {filteredProjects[2].title}
                    </h3>
                    <p className="text-xs text-[#555555] leading-relaxed line-clamp-2">
                      {filteredProjects[2].shortDescription}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0">
                  <Link
                    href={`/portfolio/${filteredProjects[2].slug}`}
                    className="inline-flex items-center gap-2 text-xs font-bold text-royalBlue hover:underline uppercase tracking-wider"
                  >
                    <span>Explore Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            )}

          </div>

          {/* Piece 4: Wide Landscape Frame (Apex Financial) */}
          {filteredProjects[3] && (
            <div className="group rounded-3xl bg-warmWhite border border-[#E8E1D5] p-8 sm:p-10 shadow-clean-card hover:shadow-clean-hover transition-all duration-300 flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-0.5 rounded-full bg-deepBlack text-white text-[10px] font-bold uppercase">
                    {filteredProjects[3].platform}
                  </span>
                  <span className="text-xs font-mono text-[#888888]">
                    {filteredProjects[3].industry}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-deepBlack tracking-tight">
                  {filteredProjects[3].title}
                </h3>
                <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                  {filteredProjects[3].shortDescription}
                </p>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <Link
                  href={`/portfolio/${filteredProjects[3].slug}`}
                  className="btn-yellow px-6 py-3.5 text-xs font-bold uppercase tracking-wider"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          )}

        </div>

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
