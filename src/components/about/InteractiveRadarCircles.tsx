'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export type RadarNodeId = 'insights' | 'product' | 'growth';

interface TopicItem {
  id: string;
  name: string;
  side: 'left' | 'right';
  xPercent: number; // percentage across container (0 to 100)
  yPercent: number; // percentage down container (0 to 100)
}

interface NodeData {
  id: RadarNodeId;
  label: string;
  markerPos: { x: number; y: number }; // SVG coordinates (0-700)
  labelOffset: { dx: number; dy: number };
  accentDot: { x: number; y: number };
  circleConfig: { cx: number; cy: number; r: number; fill: string };
  topics: TopicItem[];
}

const RADAR_NODES: Record<RadarNodeId, NodeData> = {
  insights: {
    id: 'insights',
    label: 'Insights',
    markerPos: { x: 265, y: 435 },
    labelOffset: { dx: 15, dy: -25 },
    accentDot: { x: 375, y: 430 },
    circleConfig: { cx: 400, cy: 340, r: 245, fill: '#E8E8EE' },
    topics: [
      { id: 'brand', name: 'Brand Systems', side: 'left', xPercent: 30, yPercent: 25 },
      { id: 'ux', name: 'User Experience', side: 'left', xPercent: 28, yPercent: 41 },
      { id: 'vd', name: 'Visual Design', side: 'right', xPercent: 60, yPercent: 74 },
      { id: 'dev', name: 'Custom Web Craft', side: 'right', xPercent: 73, yPercent: 65 },
    ],
  },
  product: {
    id: 'product',
    label: 'Product',
    markerPos: { x: 535, y: 135 },
    labelOffset: { dx: 16, dy: -20 },
    accentDot: { x: 495, y: 220 },
    circleConfig: { cx: 460, cy: 260, r: 175, fill: '#FFFFFF' },
    topics: [
      { id: 'uxs', name: 'UX Strategy', side: 'left', xPercent: 48, yPercent: 32 },
      { id: 'uxr', name: 'UI & Prototyping', side: 'left', xPercent: 55, yPercent: 52 },
      { id: 'fullstack', name: 'Next.js & Full-Stack', side: 'right', xPercent: 70, yPercent: 44 },
    ],
  },
  growth: {
    id: 'growth',
    label: 'Growth',
    markerPos: { x: 185, y: 535 },
    labelOffset: { dx: 16, dy: -22 },
    accentDot: { x: 255, y: 550 },
    circleConfig: { cx: 350, cy: 370, r: 320, fill: '#F1F1F5' },
    topics: [
      { id: 'cwv', name: 'Core Web Vitals', side: 'left', xPercent: 25, yPercent: 22 },
      { id: 'seo', name: 'Technical SEO', side: 'left', xPercent: 24, yPercent: 48 },
      { id: 'cro', name: 'Conversion Tuning', side: 'right', xPercent: 68, yPercent: 84 },
    ],
  },
};

export function InteractiveRadarCircles() {
  const [activeNode, setActiveNode] = useState<RadarNodeId>('insights');

  const activeData = RADAR_NODES[activeNode];

  return (
    <div className="w-full flex flex-col items-center select-none">
      {/* Interactive Concentric Diagram Canvas */}
      <div className="relative w-full aspect-square max-w-[580px] mx-auto flex items-center justify-center">
        
        {/* SVG concentric/eccentric background circles */}
        <svg
          viewBox="0 0 700 700"
          className="w-full h-full drop-shadow-sm pointer-events-none"
        >
          {/* Outer circle: Growth */}
          <circle
            cx={RADAR_NODES.growth.circleConfig.cx}
            cy={RADAR_NODES.growth.circleConfig.cy}
            r={RADAR_NODES.growth.circleConfig.r}
            fill={RADAR_NODES.growth.circleConfig.fill}
            className="transition-colors duration-300"
          />

          {/* Middle circle: Insights */}
          <circle
            cx={RADAR_NODES.insights.circleConfig.cx}
            cy={RADAR_NODES.insights.circleConfig.cy}
            r={RADAR_NODES.insights.circleConfig.r}
            fill={RADAR_NODES.insights.circleConfig.fill}
            className="transition-colors duration-300"
          />

          {/* Inner circle: Product */}
          <circle
            cx={RADAR_NODES.product.circleConfig.cx}
            cy={RADAR_NODES.product.circleConfig.cy}
            r={RADAR_NODES.product.circleConfig.r}
            fill={RADAR_NODES.product.circleConfig.fill}
            className="transition-colors duration-300"
          />

          {/* Active Circle Highlight Stroke */}
          <motion.circle
            key={`stroke-${activeNode}`}
            cx={activeData.circleConfig.cx}
            cy={activeData.circleConfig.cy}
            r={activeData.circleConfig.r}
            fill="none"
            stroke="#151515"
            strokeWidth="1.5"
            initial={{ opacity: 0, pathLength: 0.1 }}
            animate={{ opacity: 1, pathLength: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
          />

          {/* Accent dot inside active zone */}
          <motion.circle
            key={`accent-${activeNode}`}
            cx={activeData.accentDot.x}
            cy={activeData.accentDot.y}
            r="4.5"
            fill="#0000FF"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.9 }}
            transition={{ duration: 0.3 }}
          />
        </svg>

        {/* Interactive Node Markers (Click & Hover Targets) */}
        {(['product', 'insights', 'growth'] as RadarNodeId[]).map((nodeId) => {
          const item = RADAR_NODES[nodeId];
          const isActive = activeNode === nodeId;
          const leftPercent = (item.markerPos.x / 700) * 100;
          const topPercent = (item.markerPos.y / 700) * 100;

          return (
            <div
              key={nodeId}
              style={{
                left: `${leftPercent}%`,
                top: `${topPercent}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute z-20 cursor-pointer group"
              onMouseEnter={() => setActiveNode(nodeId)}
              onClick={() => setActiveNode(nodeId)}
            >
              {/* Outer hit area & glow pulse */}
              <div className="relative flex items-center justify-center w-8 h-8">
                {isActive && (
                  <motion.div
                    layoutId="nodeGlow"
                    className="absolute inset-0 rounded-full bg-[#0000FF]/25 animate-ping opacity-60"
                  />
                )}
                {/* Node marker center dot */}
                <div
                  className={`rounded-full transition-all duration-300 shadow-md ${
                    isActive
                      ? 'w-4 h-4 bg-[#0000FF] ring-4 ring-[#0000FF]/20 ring-offset-2 ring-offset-white'
                      : 'w-3 h-3 bg-[#60A5FA] group-hover:bg-[#0000FF] group-hover:scale-125'
                  }`}
                />
              </div>

              {/* Node label */}
              <div
                style={{
                  left: `${item.labelOffset.dx}px`,
                  top: `${item.labelOffset.dy}px`,
                }}
                className={`absolute whitespace-nowrap font-heading text-sm transition-all duration-200 pointer-events-none select-none ${
                  isActive
                    ? 'font-black text-[#151515] scale-105'
                    : 'font-semibold text-[#8C8C8C] group-hover:text-[#151515]'
                }`}
              >
                {item.label}
              </div>
            </div>
          );
        })}

        {/* Floating Branching Topic Tags for Active Node */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeNode}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="absolute inset-0 pointer-events-none z-10"
          >
            {activeData.topics.map((t) => (
              <motion.div
                key={t.id}
                initial={{
                  opacity: 0,
                  x: t.side === 'left' ? -15 : 15,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: t.side === 'left' ? -10 : 10,
                  scale: 0.9,
                }}
                transition={{
                  duration: 0.35,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  left: `${t.xPercent}%`,
                  top: `${t.yPercent}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                className="absolute flex items-center gap-1.5 whitespace-nowrap bg-white/85 backdrop-blur-sm px-2 py-0.5 rounded-full border border-black/5 shadow-xs max-w-[44%]"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#151515] shrink-0" />
                <span className="font-heading font-medium text-[10px] sm:text-xs md:text-sm text-[#151515] tracking-tight truncate">
                  {t.name}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Mobile/Accessibility Interactive Pill Selector */}
      <div className="flex items-center gap-2 mt-4 p-1.5 rounded-full bg-[#F3F4F6] border border-black/5">
        {(['insights', 'product', 'growth'] as RadarNodeId[]).map((nodeId) => {
          const isActive = activeNode === nodeId;
          return (
            <button
              key={nodeId}
              type="button"
              onClick={() => setActiveNode(nodeId)}
              className={`px-4 py-1.5 rounded-full text-xs font-heading uppercase tracking-wider font-bold transition-all ${
                isActive
                  ? 'bg-white text-[#151515] shadow-sm'
                  : 'text-neutral-500 hover:text-neutral-900'
              }`}
            >
              {RADAR_NODES[nodeId].label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
