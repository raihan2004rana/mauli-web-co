'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';

export interface ProjectPillCardProps {
  title: string;
  category?: string;
  image: string;
  link: string;
  platform?: string;
  aspect?: string;
  priority?: boolean;
}

export const ProjectPillCard: React.FC<ProjectPillCardProps> = ({
  title,
  category,
  image,
  link,
  platform,
  aspect = 'aspect-[16/11]',
  priority = false,
}) => {
  return (
    <Link
      href={link}
      className="group relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-neutral-100 border border-black/5 shadow-sm hover:shadow-xl transition-all duration-300 block"
    >
      {/* Visual UI Frame */}
      <div className={`relative ${aspect} w-full overflow-hidden bg-neutral-200`}>
        <Image
          src={image}
          alt={title}
          fill
          priority={priority}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />

        {/* Optional Platform Pill at top-left */}
        {platform && (
          <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-mono text-[10px] uppercase font-bold tracking-wider border border-white/10">
            {platform}
          </div>
        )}

        {/* Floating White Pill at Bottom (Exact Dribbble / Halo Lab / Screenshot Style) */}
        <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 z-20 bg-white/95 backdrop-blur-md px-5 py-3 rounded-full flex items-center justify-between shadow-md border border-black/5 group-hover:shadow-xl transition-all duration-300">
          <div className="flex items-center gap-2 overflow-hidden mr-2">
            <span className="font-heading font-black text-xs sm:text-sm text-[#151515] tracking-tight truncate">
              {title}
            </span>
            {category && (
              <span className="hidden sm:inline text-[11px] font-mono text-[#8C8C8C] shrink-0">
                &bull; {category}
              </span>
            )}
          </div>

          <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#EAE6DF] text-[#151515] group-hover:bg-[#151515] group-hover:text-white flex items-center justify-center transition-all duration-300 shrink-0 shadow-sm">
            <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
        </div>
      </div>
    </Link>
  );
};
