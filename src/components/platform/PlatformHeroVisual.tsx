'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Compass,
  SearchCheck,
  ShieldCheck,
  Zap,
  Globe,
  Layers,
} from 'lucide-react';

interface PlatformHeroBackgroundProps {
  platformId: string;
  isLight: boolean;
}

export const PlatformHeroBackground: React.FC<PlatformHeroBackgroundProps> = ({
  platformId,
  isLight,
}) => {
  const dotColor = isLight ? 'rgba(21, 21, 21, 0.14)' : 'rgba(255, 255, 255, 0.18)';
  const lineColor = isLight ? 'rgba(21, 21, 21, 0.09)' : 'rgba(255, 255, 255, 0.12)';
  const highlightGlow =
    platformId === 'wix'
      ? 'rgba(255, 255, 255, 0.55)'
      : platformId === 'squarespace'
      ? 'rgba(255, 255, 255, 0.5)'
      : platformId === 'custom'
      ? 'rgba(96, 165, 250, 0.35)'
      : 'rgba(204, 255, 0, 0.18)';

  const secondaryGlow =
    platformId === 'custom'
      ? 'rgba(255, 255, 0, 0.14)'
      : platformId === 'seo'
      ? 'rgba(255, 255, 0, 0.12)'
      : 'rgba(255, 255, 255, 0.32)';

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      {/* 1. Clean Dotted Architectural Matrix (feathered radially) */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `radial-gradient(${dotColor} 1.25px, transparent 1.25px)`,
          backgroundSize: '26px 26px',
          maskImage: 'radial-gradient(ellipse 85% 75% at 65% 28%, black 25%, transparent 95%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 65% 28%, black 25%, transparent 95%)',
        }}
      />

      {/* 2. Pure Luminous Highlights (zero dark/muddy shadows) */}
      <div
        className="absolute -top-36 right-[-8%] w-[640px] h-[640px] rounded-full blur-[130px]"
        style={{ background: highlightGlow }}
      />
      <div
        className="absolute top-1/3 left-[-10%] w-[460px] h-[460px] rounded-full blur-[120px]"
        style={{ background: secondaryGlow }}
      />

      {/* 3. Architectural Precision Concentric Rings & Vector Crosshairs */}
      <svg
        className="absolute -top-24 -right-24 w-[760px] h-[760px] opacity-80"
        viewBox="0 0 760 760"
        fill="none"
      >
        <circle cx="440" cy="300" r="140" stroke={lineColor} strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="440" cy="300" r="230" stroke={lineColor} strokeWidth="1" />
        <circle cx="440" cy="300" r="320" stroke={lineColor} strokeWidth="1" strokeDasharray="8 8" />
        <line x1="80" y1="300" x2="740" y2="300" stroke={lineColor} strokeWidth="0.75" />
        <line x1="440" y1="20" x2="440" y2="660" stroke={lineColor} strokeWidth="0.75" />
        {/* Precision intersection nodes */}
        <circle cx="440" cy="300" r="4" fill={dotColor} />
        <circle cx="210" cy="300" r="3.5" fill={dotColor} />
        <circle cx="440" cy="70" r="3.5" fill={dotColor} />
      </svg>

      {/* 4. Diagonal Sweeping Architectural Beam */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: `linear-gradient(90deg, transparent 0%, ${lineColor} 50%, transparent 100%)`,
        }}
      />
    </div>
  );
};

interface PlatformHeroVisualProps {
  platformId: string;
  platformName: string;
  isLight: boolean;
}

export const PlatformHeroVisual: React.FC<PlatformHeroVisualProps> = ({
  platformId,
  platformName,
  isLight,
}) => {
  const cardSurface = isLight
    ? 'bg-white/85 border-black/10 text-[#151515] shadow-[0_24px_60px_-15px_rgba(0,0,0,0.14)]'
    : 'bg-white/[0.08] border-white/20 text-white shadow-[0_24px_60px_-15px_rgba(0,0,0,0.35)]';

  const subtleBox = isLight
    ? 'bg-[#FAF9F6] border-black/[0.07] text-[#151515]'
    : 'bg-white/[0.07] border-white/10 text-white';

  const mutedText = isLight ? 'text-black/55' : 'text-white/60';

  const accentBadge =
    platformId === 'wix'
      ? 'bg-[#151515] text-[#CCFF00]'
      : platformId === 'squarespace'
      ? 'bg-[#151515] text-[#FFFF00]'
      : platformId === 'custom'
      ? 'bg-[#FFFF00] text-[#151515]'
      : 'bg-[#FFFF00] text-[#151515]';

  const Icon =
    platformId === 'custom'
      ? Code2
      : platformId === 'wix'
      ? Layout
      : platformId === 'squarespace'
      ? Compass
      : SearchCheck;

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="relative"
    >
      {/* Clean Studio Architectural Card */}
      <div
        className={`rounded-[30px] border backdrop-blur-xl p-6 sm:p-7 space-y-5 relative overflow-hidden ${cardSurface}`}
      >
        {/* Top Studio Window Chrome */}
        <div className={`flex items-center justify-between pb-4 border-b ${isLight ? 'border-black/10' : 'border-white/15'}`}>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
            <span className={`ml-2 text-[11px] font-mono tracking-wider ${mutedText}`}>
              mauli.studio/{platformId}
            </span>
          </div>
          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${accentBadge}`}>
            Production Ready
          </span>
        </div>

        {/* Center Architectural Blueprint Preview */}
        <div className={`rounded-2xl border p-5 space-y-4 ${subtleBox}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-sm ${accentBadge}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <span className={`text-[10px] font-mono uppercase tracking-widest block ${mutedText}`}>
                  System Architecture
                </span>
                <strong className="text-sm sm:text-base font-heading font-black block">
                  {platformName}
                </strong>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-mono text-emerald-500 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>100/100</span>
            </div>
          </div>

          {/* Platform-Specific Mini Wireframe Mockup */}
          {platformId === 'custom' && (
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="col-span-2 rounded-xl bg-white/10 border border-white/15 p-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-white/70">
                  <span>edge-router.ts</span>
                  <span className="text-[#FFFF00]">42ms</span>
                </div>
                <div className="h-1.5 w-3/4 rounded-full bg-white/25" />
                <div className="h-1.5 w-1/2 rounded-full bg-[#FFFF00]/80" />
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 p-3 flex flex-col justify-between">
                <Globe className="w-4 h-4 text-[#FFFF00]" />
                <span className="text-[10px] font-mono font-bold">Git IP</span>
              </div>
            </div>
          )}

          {platformId === 'wix' && (
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="col-span-2 rounded-xl bg-[#CCFF00]/30 border border-black/10 p-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-black/70">
                  <span>Fluid Grid 1440px</span>
                  <span className="font-bold text-[#151515]">Proportional</span>
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  <div className="h-5 rounded-md bg-[#151515]/85" />
                  <div className="h-5 rounded-md bg-white border border-black/10" />
                  <div className="h-5 rounded-md bg-[#151515]/15" />
                </div>
              </div>
              <div className="rounded-xl bg-[#151515] text-[#CCFF00] p-3 flex flex-col justify-between">
                <Layers className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold">CMS Live</span>
              </div>
            </div>
          )}

          {platformId === 'squarespace' && (
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="col-span-2 rounded-xl bg-[#FFFF00]/35 border border-black/10 p-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-black/70">
                  <span>Fluid Engine 7.1</span>
                  <span className="font-bold text-[#151515]">Editorial</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-2 w-4/5 rounded-full bg-[#151515]" />
                  <div className="h-1.5 w-3/5 rounded-full bg-black/25" />
                </div>
              </div>
              <div className="rounded-xl bg-[#151515] text-[#FFFF00] p-3 flex flex-col justify-between">
                <Compass className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold">Zero Maint.</span>
              </div>
            </div>
          )}

          {platformId === 'seo' && (
            <div className="grid grid-cols-3 gap-2.5 pt-1">
              <div className="col-span-2 rounded-xl bg-white/5 border border-white/10 p-3 space-y-2">
                <div className="flex items-center justify-between text-[10px] font-mono text-white/70">
                  <span>LCP / CLS / INP</span>
                  <span className="text-[#FFFF00] font-bold">0.8s</span>
                </div>
                <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full w-[98%] rounded-full bg-[#FFFF00]" />
                </div>
              </div>
              <div className="rounded-xl bg-[#FFFF00] text-[#151515] p-3 flex flex-col justify-between">
                <Zap className="w-4 h-4" />
                <span className="text-[10px] font-mono font-bold">Schema OK</span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Trust Telemetry Strip */}
        <div className="grid grid-cols-3 gap-2.5 text-center">
          <div className={`rounded-xl border py-2.5 px-2 ${subtleBox}`}>
            <ShieldCheck className="w-3.5 h-3.5 mx-auto mb-1 opacity-80" />
            <span className="text-[10px] font-mono font-bold block">100% IP</span>
          </div>
          <div className={`rounded-xl border py-2.5 px-2 ${subtleBox}`}>
            <Zap className="w-3.5 h-3.5 mx-auto mb-1 opacity-80" />
            <span className="text-[10px] font-mono font-bold block">&lt; 400ms</span>
          </div>
          <div className={`rounded-xl border py-2.5 px-2 ${subtleBox}`}>
            <Globe className="w-3.5 h-3.5 mx-auto mb-1 opacity-80" />
            <span className="text-[10px] font-mono font-bold block">Global CDN</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
