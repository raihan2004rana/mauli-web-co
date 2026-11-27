'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Project } from '@/lib/types';
import { Badge } from '@/components/ui/Badge';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

export const FeaturedPortfolioSection = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const res = await fetch('/api/portfolio?status=all&admin=true');
        const data = await res.json();
        if (data.projects) {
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
    <section className="py-28 lg:py-36 bg-ink text-white border-b border-white/10 relative overflow-hidden">
      
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-12 space-y-20">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-8 border-b border-white/10">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-royal block">
              03 / SELECTED WORKS
            </span>
            <h2 className="font-heading font-black text-4xl sm:text-6xl tracking-tightest uppercase text-white">
              An Exhibition of <br />
              <span className="font-serif italic font-normal text-royal lowercase tracking-normal text-5xl sm:text-7xl">
                character
              </span>{' '}
              and precision.
            </h2>
            <p className="text-softGrey text-sm sm:text-base leading-relaxed">
              Explore how we translate bespoke design directions across Custom Next.js web applications, Wix Studio visual systems, and Squarespace architectural portfolios.
            </p>
          </div>

          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-sm bg-white/10 hover:bg-royal text-white border border-white/15 text-xs font-heading font-black uppercase tracking-wider transition-all duration-300 self-start md:self-auto group"
          >
            <span>View Full Exhibition (04)</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>

        {/* Dynamic Project Exhibition Layout */}
        {projects.length >= 4 ? (
          <div className="space-y-24">
            
            {/* EXHIBITION PIECE 01: Full-Bleed Masterwork (Maison Élora / Wix) */}
            {projects[0] && (
              <div className="group relative">
                <Link href={`/portfolio/${projects[0].slug}`} className="block">
                  <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full overflow-hidden rounded-sm bg-neutral-900 border border-white/10">
                    <Image
                      src={projects[0].coverImage}
                      alt={projects[0].title}
                      fill
                      priority
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-85 group-hover:opacity-100"
                      sizes="(max-width: 1440px) 100vw, 1440px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent opacity-80" />
                    
                    {/* Floating Metadata Card */}
                    <div className="absolute bottom-6 left-6 right-6 sm:bottom-10 sm:left-10 sm:right-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <div className="space-y-2 max-w-xl">
                        <div className="flex items-center gap-3">
                          <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold">
                            Piece 01 / {projects[0].category}
                          </span>
                          <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-white/15 text-white backdrop-blur-md">
                            {projects[0].platform}
                          </span>
                          {projects[0].isPlaceholder && (
                            <span className="text-[9px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                              Concept Showcase
                            </span>
                          )}
                        </div>
                        <h3 className="font-heading font-black text-3xl sm:text-5xl text-white tracking-tight uppercase group-hover:text-royal transition-colors">
                          {projects[0].title}
                        </h3>
                        <p className="text-xs sm:text-sm text-softGrey line-clamp-2 leading-relaxed">
                          {projects[0].shortDescription}
                        </p>
                      </div>

                      <div className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-white group-hover:text-royal transition-colors self-start sm:self-auto">
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            )}

            {/* EXHIBITION PIECES 02 & 03: Asymmetric Split Rhythm */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              
              {/* Project 02: Atelier North / Squarespace */}
              {projects[1] && (
                <div className="lg:col-span-7 group">
                  <Link href={`/portfolio/${projects[1].slug}`} className="block space-y-4">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-sm bg-neutral-900 border border-white/10">
                      <Image
                        src={projects[1].coverImage}
                        alt={projects[1].title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        sizes="(max-width: 1024px) 100vw, 60vw"
                      />
                      <div className="absolute top-4 right-4 bg-ink/70 backdrop-blur-md px-3 py-1 rounded-sm text-[10px] font-mono text-softGrey uppercase border border-white/10">
                        {projects[1].platform}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between text-xs font-mono text-softGrey">
                        <span>Piece 02 / {projects[1].category}</span>
                        <span>{projects[1].projectDuration}</span>
                      </div>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight uppercase group-hover:text-royal transition-colors flex items-center justify-between">
                        <span>{projects[1].title}</span>
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </h3>
                      <p className="text-xs sm:text-sm text-softGrey leading-relaxed line-clamp-2">
                        {projects[1].shortDescription}
                      </p>
                    </div>
                  </Link>
                </div>
              )}

              {/* Project 03: Verde Living / Wix */}
              {projects[2] && (
                <div className="lg:col-span-5 lg:pt-16 group">
                  <Link href={`/portfolio/${projects[2].slug}`} className="block space-y-4">
                    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-neutral-900 border border-white/10">
                      <Image
                        src={projects[2].coverImage}
                        alt={projects[2].title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105 opacity-90 group-hover:opacity-100"
                        sizes="(max-width: 1024px) 100vw, 40vw"
                      />
                      <div className="absolute top-4 right-4 bg-ink/70 backdrop-blur-md px-3 py-1 rounded-sm text-[10px] font-mono text-softGrey uppercase border border-white/10">
                        {projects[2].platform}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex items-center justify-between text-xs font-mono text-softGrey">
                        <span>Piece 03 / {projects[2].category}</span>
                        <span>{projects[2].projectDuration}</span>
                      </div>
                      <h3 className="font-heading font-black text-2xl sm:text-3xl text-white tracking-tight uppercase group-hover:text-royal transition-colors flex items-center justify-between">
                        <span>{projects[2].title}</span>
                        <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                      </h3>
                      <p className="text-xs sm:text-sm text-softGrey leading-relaxed line-clamp-2">
                        {projects[2].shortDescription}
                      </p>
                    </div>
                  </Link>
                </div>
              )}

            </div>

            {/* EXHIBITION PIECE 04: FlowPilot (Custom Next.js SaaS) */}
            {projects[3] && (
              <div className="group pt-8 border-t border-white/10">
                <Link href={`/portfolio/${projects[3].slug}`} className="block">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 rounded-sm bg-ink-subtle border border-white/10 hover:border-royal/50 transition-colors">
                    
                    <div className="lg:col-span-6 space-y-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono uppercase tracking-widest text-royal font-bold">
                          Piece 04 / {projects[3].category}
                        </span>
                        <span className="text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full bg-royal/20 text-royal font-bold">
                          {projects[3].platform} Development
                        </span>
                      </div>

                      <h3 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight uppercase group-hover:text-royal transition-colors">
                        {projects[3].title}
                      </h3>

                      <p className="text-sm text-softGrey leading-relaxed">
                        {projects[3].shortDescription}
                      </p>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {projects[3].technologies.slice(0, 4).map((t, idx) => (
                          <span key={idx} className="text-[10px] font-mono px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-softGrey">
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="pt-2">
                        <span className="inline-flex items-center gap-2 text-xs font-heading font-bold uppercase tracking-wider text-royal">
                          <span>Explore Full Custom Architecture</span>
                          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                        </span>
                      </div>
                    </div>

                    <div className="lg:col-span-6">
                      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-sm bg-neutral-900 border border-white/10">
                        <Image
                          src={projects[3].coverImage}
                          alt={projects[3].title}
                          fill
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                          sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                      </div>
                    </div>

                  </div>
                </Link>
              </div>
            )}

          </div>
        ) : (
          <div className="text-center py-20 text-softGrey font-mono text-sm">
            Loading digital exhibition...
          </div>
        )}

      </div>
    </section>
  );
};
