'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glow: boolean;
  phase: number;
  floatSpeed: number;
}

const BRAND_COLORS = [
  '#0000FF', // Electric Blue (Custom Next.js)
  '#FFFF00', // Canary Yellow (Squarespace)
  '#CCFF00', // Neon Lime (Wix Studio)
  '#FFFFFF', // Crisp White
  '#A78BFA', // Vibrant Violet (SEO & Speed)
  '#38BDF8', // Sky Blue Accent
];

export const InteractiveColorDots: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number; active: boolean; radius: number }>({
    x: -1000,
    y: -1000,
    active: false,
    radius: 75,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const initParticles = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;

      // Handle retina displays
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);

      particles = [];
      // Number of dots based on canvas area
      const count = Math.max(28, Math.min(45, Math.floor((width * height) / 1200)));

      for (let i = 0; i < count; i++) {
        // Distribute nicely with padding from edges
        const padding = 16;
        const originX = padding + Math.random() * (width - padding * 2);
        const originY = padding + Math.random() * (height - padding * 2);

        // Mix of dot sizes: small specks to prominent marbles
        const sizeRand = Math.random();
        let radius = 3.5;
        if (sizeRand > 0.85) radius = 9; // Big glowing marble
        else if (sizeRand > 0.6) radius = 6; // Medium dot
        else if (sizeRand > 0.3) radius = 4.5; // Small dot

        const color = BRAND_COLORS[Math.floor(Math.random() * BRAND_COLORS.length)];

        particles.push({
          x: originX,
          y: originY,
          originX,
          originY,
          vx: (Math.random() - 0.5) * 0.5,
          vy: (Math.random() - 0.5) * 0.5,
          radius,
          color,
          glow: radius >= 6,
          phase: Math.random() * Math.PI * 2,
          floatSpeed: 0.015 + Math.random() * 0.02,
        });
      }
    };

    initParticles();

    // Resize observer
    const resizeObserver = new ResizeObserver(() => {
      initParticles();
    });
    resizeObserver.observe(container);

    let time = 0;

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // 1. Ambient gentle floating oscillation around origin
        const ambientX = p.originX + Math.sin(time * p.floatSpeed + p.phase) * 6;
        const ambientY = p.originY + Math.cos(time * p.floatSpeed * 0.8 + p.phase) * 6;

        // 2. Cursor repulsion physics
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 0) {
            const force = (1 - dist / mouse.radius) * 7.5;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // 3. Elastic spring return towards ambient position
        const spring = 0.045;
        const damping = 0.88;

        p.vx += (ambientX - p.x) * spring;
        p.vy += (ambientY - p.y) * spring;

        p.vx *= damping;
        p.vy *= damping;

        p.x += p.vx;
        p.y += p.vy;

        // 4. Draw particle with smooth glowing aura
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);

        if (p.glow) {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
        }

        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    // Mouse and touch interaction handlers
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    // Click creates a radial shockwave push!
    const handleClick = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const clickY = e.clientY - rect.top;

      particles.forEach((p) => {
        const dx = p.x - clickX;
        const dy = p.y - clickY;
        const dist = Math.hypot(dx, dy);
        if (dist < 120 && dist > 0) {
          const burst = (1 - dist / 120) * 16;
          p.vx += (dx / dist) * burst;
          p.vy += (dy / dist) * burst;
        }
      });
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current.x = e.touches[0].clientX - rect.left;
        mouseRef.current.y = e.touches[0].clientY - rect.top;
        mouseRef.current.active = true;
      }
    };

    const handleTouchEnd = () => {
      mouseRef.current.active = false;
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);
    canvas.addEventListener('click', handleClick);
    canvas.addEventListener('touchmove', handleTouchMove, { passive: true });
    canvas.addEventListener('touchend', handleTouchEnd);

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener('mousemove', handleMouseMove);
      canvas.removeEventListener('mouseleave', handleMouseLeave);
      canvas.removeEventListener('click', handleClick);
      canvas.removeEventListener('touchmove', handleTouchMove);
      canvas.removeEventListener('touchend', handleTouchEnd);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[160px] sm:h-[190px] my-2 rounded-2xl bg-white/[0.02] border border-white/5 overflow-hidden cursor-crosshair group/dots transition-colors hover:bg-white/[0.04]"
      title="Hover or drag your cursor to scatter the brand particles"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Subtle interaction micro-hint in corner */}
      <div className="absolute bottom-2.5 right-3 text-[9px] font-mono tracking-widest uppercase text-neutral-500 opacity-60 group-hover/dots:opacity-100 transition-opacity pointer-events-none select-none flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-[#CCFF00] animate-pulse" />
        <span>Interactive Canvas</span>
      </div>
    </div>
  );
};
