'use client';

import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  vx: number;
  vy: number;
  baseRadius: number;
  radius: number;
  color: string;
  glow: boolean;
  phase: number;
  floatSpeed: number;
  state: 'idle' | 'swelling' | 'exploded' | 'respawning';
  swellProgress: number;
  respawnTimer: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

interface Shockwave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: string;
  alpha: number;
}

// Brand color palette heavily weighted with neon lime #c7f800 as requested
const pickBrandColor = (): { color: string; isLime: boolean } => {
  const rand = Math.random();
  // ~48% chance of neon lime #c7f800
  if (rand < 0.48) {
    return { color: '#c7f800', isLime: true };
  }
  if (rand < 0.68) {
    return { color: '#0000FF', isLime: false }; // Electric Blue
  }
  if (rand < 0.82) {
    return { color: '#FFFF00', isLime: false }; // Canary Yellow
  }
  if (rand < 0.92) {
    return { color: '#FFFFFF', isLime: false }; // Crisp White
  }
  return { color: '#A78BFA', isLime: false }; // Violet
};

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
    let sparks: Spark[] = [];
    let shockwaves: Shockwave[] = [];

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
      sparks = [];
      shockwaves = [];

      // Generous density of dots: 32 to 46 dots
      const count = Math.max(30, Math.min(46, Math.floor((width * height) / 1000)));

      for (let i = 0; i < count; i++) {
        const padding = 12;
        const originX = padding + Math.random() * (width - padding * 2);
        const originY = padding + Math.random() * (height - padding * 2);

        // Mix of dot sizes: prominent marbles to small twinkling specks
        const sizeRand = Math.random();
        let baseRadius = 3.5;
        if (sizeRand > 0.82) baseRadius = 8.5; // Big glowing marble
        else if (sizeRand > 0.55) baseRadius = 5.5; // Medium dot
        else if (sizeRand > 0.28) baseRadius = 4; // Small dot
        else baseRadius = 2.8; // Speck

        const { color, isLime } = pickBrandColor();

        particles.push({
          x: originX,
          y: originY,
          originX,
          originY,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          baseRadius,
          radius: baseRadius,
          color,
          glow: isLime || baseRadius >= 5.5,
          phase: Math.random() * Math.PI * 2,
          floatSpeed: 0.012 + Math.random() * 0.018,
          state: 'idle',
          swellProgress: 0,
          respawnTimer: 0,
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

    const triggerBurst = (p: Particle) => {
      // Spawn burst of sparkling debris fragments
      const sparkCount = 14 + Math.floor(Math.random() * 6);
      for (let s = 0; s < sparkCount; s++) {
        const angle = (Math.PI * 2 * s) / sparkCount + (Math.random() - 0.5) * 0.45;
        const speed = 2.8 + Math.random() * 4.6;
        sparks.push({
          x: p.x,
          y: p.y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.max(1.5, p.baseRadius * 0.32 * (0.7 + Math.random() * 0.7)),
          color: p.color,
          alpha: 1,
          life: 0,
          maxLife: 26 + Math.floor(Math.random() * 16),
        });
      }

      // Add expanding radiant shockwave ring
      shockwaves.push({
        x: p.x,
        y: p.y,
        radius: p.radius * 0.8,
        maxRadius: p.radius * 3.5 + 24,
        color: p.color,
        alpha: 0.95,
      });

      p.state = 'exploded';
      p.respawnTimer = 95; // ~1.6s before respawn starts
    };

    const render = () => {
      time += 1;
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;

      // 1. Update and draw main particles
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Exploded state: countdown to respawn
        if (p.state === 'exploded') {
          p.respawnTimer--;
          if (p.respawnTimer <= 0) {
            p.state = 'respawning';
            p.swellProgress = 0;
            p.x = p.originX + (Math.random() - 0.5) * 6;
            p.y = p.originY + (Math.random() - 0.5) * 6;
            p.vx = 0;
            p.vy = 0;
          }
          continue; // Hidden while exploded
        }

        // Swelling state: expands up to 2.5x before bursting
        if (p.state === 'swelling') {
          p.swellProgress += 0.15; // fast swell over ~7 frames
          const scale = 1 + Math.sin(p.swellProgress * Math.PI * 0.5) * 1.5;
          p.radius = p.baseRadius * scale;

          if (p.swellProgress >= 1) {
            triggerBurst(p);
            continue;
          }
        } else if (p.state === 'respawning') {
          p.swellProgress += 0.08;
          p.radius = p.baseRadius * Math.min(1, p.swellProgress);
          if (p.swellProgress >= 1) {
            p.state = 'idle';
            p.radius = p.baseRadius;
          }
        }

        // Ambient gentle floating oscillation
        const ambientX = p.originX + Math.sin(time * p.floatSpeed + p.phase) * 6;
        const ambientY = p.originY + Math.cos(time * p.floatSpeed * 0.8 + p.phase) * 6;

        // Cursor repulsion physics
        if (mouse.active && p.state === 'idle') {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);

          if (dist < mouse.radius && dist > 0) {
            const force = (1 - dist / mouse.radius) * 7.5;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Elastic spring return towards ambient position
        const spring = 0.045;
        const damping = 0.88;

        p.vx += (ambientX - p.x) * spring;
        p.vy += (ambientY - p.y) * spring;

        p.vx *= damping;
        p.vy *= damping;

        p.x += p.vx;
        p.y += p.vy;

        // Draw particle
        ctx.save();
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(0.5, p.radius), 0, Math.PI * 2);

        if (p.glow || p.state === 'swelling') {
          ctx.shadowColor = p.color;
          ctx.shadowBlur = p.state === 'swelling' ? 18 : 9;
        }

        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.restore();
      }

      // 2. Update & Draw Sparks
      for (let s = sparks.length - 1; s >= 0; s--) {
        const sp = sparks[s];
        sp.life++;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vx *= 0.94;
        sp.vy *= 0.94;
        sp.vy += 0.06; // subtle gravity
        sp.alpha = Math.max(0, 1 - sp.life / sp.maxLife);

        ctx.save();
        ctx.globalAlpha = sp.alpha;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.radius, 0, Math.PI * 2);
        ctx.fillStyle = sp.color;
        ctx.shadowColor = sp.color;
        ctx.shadowBlur = 8;
        ctx.fill();
        ctx.restore();

        if (sp.life >= sp.maxLife) {
          sparks.splice(s, 1);
        }
      }

      // 3. Update & Draw Shockwaves
      for (let w = shockwaves.length - 1; w >= 0; w--) {
        const sw = shockwaves[w];
        sw.radius += (sw.maxRadius - sw.radius) * 0.18 + 0.6;
        sw.alpha *= 0.9;

        ctx.save();
        ctx.globalAlpha = sw.alpha;
        ctx.beginPath();
        ctx.arc(sw.x, sw.y, sw.radius, 0, Math.PI * 2);
        ctx.strokeStyle = sw.color;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = sw.color;
        ctx.shadowBlur = 8;
        ctx.stroke();
        ctx.restore();

        if (sw.alpha < 0.03 || sw.radius >= sw.maxRadius) {
          shockwaves.splice(w, 1);
        }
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

    // Click handler: swell and pop target dot, or ripple push
    const handlePointerAction = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const clickX = clientX - rect.left;
      const clickY = clientY - rect.top;

      // Find closest active particle
      let closest: Particle | null = null;
      let minDistance = Infinity;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.state !== 'idle') continue;
        const dist = Math.hypot(p.x - clickX, p.y - clickY);
        if (dist < minDistance) {
          minDistance = dist;
          closest = p;
        }
      }

      // If clicked near a particle (within radius + 22px), trigger swelling & burst!
      if (closest && minDistance <= Math.max(26, closest.radius + 22)) {
        closest.state = 'swelling';
        closest.swellProgress = 0;
      } else {
        // Shockwave ripple in empty space
        shockwaves.push({
          x: clickX,
          y: clickY,
          radius: 4,
          maxRadius: 55,
          color: '#c7f800',
          alpha: 0.65,
        });

        // Repel nearby dots
        particles.forEach((p) => {
          if (p.state === 'exploded') return;
          const dx = p.x - clickX;
          const dy = p.y - clickY;
          const dist = Math.hypot(dx, dy);
          if (dist < 95 && dist > 0) {
            const burst = (1 - dist / 95) * 14;
            p.vx += (dx / dist) * burst;
            p.vy += (dy / dist) * burst;
          }
        });
      }
    };

    const handleClick = (e: MouseEvent) => {
      handlePointerAction(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current.x = e.touches[0].clientX - rect.left;
        mouseRef.current.y = e.touches[0].clientY - rect.top;
        mouseRef.current.active = true;
      }
    };

    const handleTouchEnd = (e: TouchEvent) => {
      if (e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        handlePointerAction(touch.clientX, touch.clientY);
      }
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
      className="relative w-full h-[180px] sm:h-[210px] my-1 overflow-hidden cursor-pointer select-none bg-transparent"
      title="Click any dot to make it swell and burst!"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full block bg-transparent"
      />
    </div>
  );
};
