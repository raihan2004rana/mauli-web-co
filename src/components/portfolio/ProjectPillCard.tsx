'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Sparkles } from 'lucide-react';

export interface ProjectPillCardProps {
  title: string;
  category?: string;
  description?: string;
  metrics?: string;
  technologies?: string[];
  image: string;
  link: string;
  platform?: string;
  aspect?: string;
  priority?: boolean;
}

export const ProjectPillCard: React.FC<ProjectPillCardProps> = ({
  title,
  category,
  description,
  metrics,
  technologies,
  image,
  link,
  platform,
  aspect = 'aspect-[16/10]',
  priority = false,
}) => {
  const platLower = (platform || '').toLowerCase();
  const dotColor = platLower.includes('wix')
    ? 'bg-[#CCFF00]'
    : platLower.includes('square')
    ? 'bg-[#FFFF00]'
    : platLower.includes('seo')
    ? 'bg-[#FFFF00]'
    : 'bg-[#3B82F6]';

  return (
    <Link
      href={link}
      className="group relative rounded-[28px] sm:rounded-[34px] bg-white p-3.5 sm:p-4 border border-black/[0.07] shadow-[0_14px_40px_-14px_rgba(0,0,0,0.14)] hover:shadow-[0_28px_60px_-12px_rgba(0,0,0,0.24)] hover:-translate-y-1.5 transition-all duration-500 ease-out flex flex-col justify-between h-full"
    >
      <div>
        {/* Visual Preview Viewport */}
        <div className={`relative ${aspect} w-full overflow-hidden rounded-[20px] sm:rounded-[24px] bg-[#F4F2EE]`}>
          <Image
            src={image}
            alt={title}
            fill
            priority={priority}
            unoptimized={image?.startsWith('data:')}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            sizes="(max-width: 768px) 100vw, 50vw"
          />

          {/* Subtle vignette at bottom/top only on hover for depth */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 opacity-60 group-hover:opacity-80 transition-opacity duration-500 pointer-events-none" />

          {/* Top Bar Badges */}
          <div className="absolute top-3.5 left-3.5 right-3.5 z-10 flex items-center justify-between gap-2">
            {platform && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#151515]/80 backdrop-blur-md text-white font-mono text-[10px] uppercase font-bold tracking-wider border border-white/15 shadow-sm">
                <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                <span>{platform}</span>
              </span>
            )}

            {metrics && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#151515] font-mono text-[10px] font-bold tracking-tight border border-black/10 shadow-sm truncate max-w-[58%]">
                <Sparkles className="w-3 h-3 text-emerald-600 shrink-0" />
                <span className="truncate">{metrics}</span>
              </span>
            )}
          </div>

          {/* Hover Reveal Floating Action Pill */}
          <div className="absolute bottom-3.5 right-3.5 z-10 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#CCFF00] text-[#151515] font-heading font-black text-[11px] uppercase tracking-wider shadow-lg">
              <span>View Case Study</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

        {/* Rich Editorial Details Area */}
        <div className="px-2 pt-4 pb-1 space-y-2.5">
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1 min-w-0">
              {category && (
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#777777] font-semibold block">
                  {category}
                </span>
              )}
              <h3 className="font-heading font-black text-lg sm:text-xl text-[#151515] tracking-tight leading-snug group-hover:text-[#0000FF] transition-colors duration-300">
                {title}
              </h3>
            </div>

            <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#F4F2EE] text-[#151515] group-hover:bg-[#151515] group-hover:text-[#CCFF00] flex items-center justify-center transition-all duration-300 shrink-0 shadow-xs mt-0.5">
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </span>
          </div>

          {description && (
            <p className="text-xs sm:text-[13px] text-[#555555] leading-relaxed line-clamp-2">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Bottom Technology Stack Chips */}
      {technologies && technologies.length > 0 && (
        <div className="px-2 pt-3 mt-3 border-t border-black/[0.06] flex flex-wrap items-center gap-1.5">
          {technologies.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="px-2.5 py-0.5 rounded-full bg-[#F6F4EF] border border-black/[0.05] text-[#333333] text-[10px] font-mono font-medium"
            >
              {tech}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
};
