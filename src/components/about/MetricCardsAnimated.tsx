'use client';

import React from 'react';
import { motion } from 'framer-motion';

export function MetricCardsAnimated() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      
      {/* Card 1: +300 Projects with Continuously Spinning 3D Top */}
      <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow group">
        <div className="space-y-1 z-10">
          <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
            +300
          </span>
          <p className="text-xs text-[#666666] leading-relaxed max-w-[150px]">
            We have successfully completed a total of 300+ projects
          </p>
        </div>

        {/* Animated 3D Spinning Top SVG */}
        <div className="absolute right-3 bottom-2 w-20 h-20 pointer-events-none opacity-90">
          <motion.div
            animate={{
              rotate: [0, 360],
              y: [0, -3, 0],
            }}
            transition={{
              rotate: { duration: 4.5, repeat: Infinity, ease: 'linear' },
              y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            className="w-full h-full"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
              <defs>
                <linearGradient id="coneGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#1E1E24" />
                  <stop offset="60%" stopColor="#2D2D38" />
                  <stop offset="100%" stopColor="#111116" />
                </linearGradient>
                <linearGradient id="pedestalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#DDD6FE" />
                  <stop offset="100%" stopColor="#C4B5FD" />
                </linearGradient>
              </defs>
              <ellipse cx="50" cy="50" rx="35" ry="12" fill="url(#coneGrad)" />
              <path d="M15 50 Q50 20 85 50 Q50 35 15 50" fill="#4B4B58" opacity="0.4" />
              <path d="M47 50 L50 15 L53 50 Z" fill="#E5E7EB" />
              <ellipse cx="50" cy="15" rx="3" ry="2" fill="#9CA3AF" />
              <path d="M38 52 C38 68, 44 82, 50 88 C56 82, 62 68, 62 52 Z" fill="url(#pedestalGrad)" />
              <ellipse cx="50" cy="88" rx="2" ry="1.5" fill="#7C3AED" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Card 2: 100K Reviews with Continuously Bobbing/Breathing 3D Helix */}
      <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow group">
        <div className="space-y-1 z-10">
          <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
            100K
          </span>
          <p className="text-xs text-[#666666] leading-relaxed max-w-[160px]">
            We&apos;ve gathered dozens of reviews from the clients and + 100k reviews from their users
          </p>
        </div>

        {/* Animated Purple Accordion Helix SVG */}
        <div className="absolute right-2 bottom-1 w-20 h-20 pointer-events-none opacity-90">
          <motion.div
            animate={{
              y: [0, -7, 0],
              scaleY: [1, 1.12, 0.96, 1],
              rotate: [0, 3, -3, 0],
            }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full origin-bottom"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
              <defs>
                <linearGradient id="helixGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3B0764" />
                  <stop offset="50%" stopColor="#581C87" />
                  <stop offset="100%" stopColor="#2E1065" />
                </linearGradient>
              </defs>
              <path d="M75 35 Q85 45 75 55 Q65 65 75 75 Q85 85 70 90" stroke="url(#helixGrad)" strokeWidth="8" strokeLinecap="round" fill="none" />
              <path d="M65 40 Q75 50 65 60 Q55 70 65 80" stroke="#7E22CE" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />
              <circle cx="75" cy="35" r="4" fill="#A855F7" />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Card 3: +10 Years with Continuously Ticking & Floating Desk Clock */}
      <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow group">
        <div className="space-y-1 z-10">
          <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
            +10
          </span>
          <p className="text-xs text-[#666666] leading-relaxed max-w-[150px]">
            Years of experience
          </p>
        </div>

        {/* Animated Desk Clock SVG */}
        <div className="absolute right-2 bottom-0 w-20 h-20 pointer-events-none opacity-95">
          <motion.div
            animate={{
              y: [0, -5, 0],
              rotate: [0, 2, -2, 0],
            }}
            transition={{
              duration: 3.8,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
              <defs>
                <radialGradient id="woodGrad" cx="40%" cy="35%" r="70%">
                  <stop offset="0%" stopColor="#F5D0A9" />
                  <stop offset="50%" stopColor="#D4A373" />
                  <stop offset="100%" stopColor="#A97142" />
                </radialGradient>
              </defs>
              <circle cx="58" cy="58" r="30" fill="url(#woodGrad)" />
              <circle cx="58" cy="58" r="23" fill="#FFFDF8" />
              <circle cx="58" cy="58" r="2.5" fill="#C084FC" />
              {/* Animated Minute Hand */}
              <motion.line
                x1="58"
                y1="58"
                x2="58"
                y2="42"
                stroke="#C084FC"
                strokeWidth="2.5"
                strokeLinecap="round"
                animate={{ rotate: 360 }}
                transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '58px', originY: '58px' }}
              />
              {/* Animated Hour Hand */}
              <motion.line
                x1="58"
                y1="58"
                x2="70"
                y2="58"
                stroke="#A855F7"
                strokeWidth="2"
                strokeLinecap="round"
                animate={{ rotate: 360 }}
                transition={{ duration: 72, repeat: Infinity, ease: 'linear' }}
                style={{ originX: '58px', originY: '58px' }}
              />
            </svg>
          </motion.div>
        </div>
      </div>

      {/* Card 4: +280 Global Team with Continuously Bouncing 3D Tennis Ball */}
      <div className="p-6 rounded-3xl bg-[#F8F9FA] border border-[#E9EBEF] relative overflow-hidden flex flex-col justify-between min-h-[160px] shadow-xs hover:shadow-md transition-shadow group">
        <div className="space-y-1 z-10">
          <span className="font-heading font-black text-4xl sm:text-5xl text-[#151515] tracking-tight block">
            +280
          </span>
          <p className="text-xs text-[#666666] leading-relaxed max-w-[150px]">
            Team members all over the world
          </p>
        </div>

        {/* Animated Neon Tennis Ball SVG */}
        <div className="absolute right-2 bottom-1 w-20 h-20 pointer-events-none opacity-95">
          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, 20, 0],
              scaleY: [1, 1.05, 0.97, 1],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-full h-full origin-bottom"
          >
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
              <defs>
                <radialGradient id="tennisGrad" cx="35%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FACC15" />
                  <stop offset="50%" stopColor="#CCFF00" />
                  <stop offset="100%" stopColor="#84CC16" />
                </radialGradient>
              </defs>
              <circle cx="58" cy="58" r="28" fill="url(#tennisGrad)" />
              <path d="M38 40 Q55 58 55 78" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
              <path d="M78 45 Q62 58 65 82" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.9" />
            </svg>
          </motion.div>
        </div>
      </div>

    </div>
  );
}
