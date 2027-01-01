import { useEffect, useRef } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

const COLORS = [
  '255, 94, 126',  // Coral rose
  '255, 179, 71',  // Warm amber
  '52, 211, 153',  // Mint green
  '56, 189, 248',  // Sky blue
  '168, 85, 247',  // Violet
];

/**
 * Minimal real-time mouse/touchpad hover transition trail:
 * - Soft flowing ambient aura
 * - Glowing micro-particles with delicate connecting filaments
 * Zero circles/rings, zero React re-renders, and idles when stationary.
 */
export function CursorGlow() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const particles: TrailParticle[] = [];

    let pointerX = width * 0.5;
    let pointerY = height * 0.5;
    let glowX = pointerX;
    let glowY = pointerY;
    let glowOpacity = 0;
    let targetOpacity = 0;
    let lastSpawnX = pointerX;
    let lastSpawnY = pointerY;
    let colorIdx = 0;
    let rafId = 0;
    let running = false;

    const spawnParticles = (x: number, y: number, count: number) => {
      for (let i = 0; i < count; i++) {
        if (particles.length >= 44) particles.shift();
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.2 + Math.random() * 0.85;
        particles.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.1,
          life: 1,
          maxLife: 28 + Math.random() * 20,
          size: 1.3 + Math.random() * 2.1,
          color: COLORS[colorIdx++ % COLORS.length],
        });
      }
    };

    const startLoop = () => {
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const dist = Math.hypot(e.clientX - lastSpawnX, e.clientY - lastSpawnY);
      pointerX = e.clientX;
      pointerY = e.clientY;

      if (targetOpacity === 0) {
        glowX = pointerX;
        glowY = pointerY;
      }
      targetOpacity = 1;

      if (dist > 9) {
        const count = Math.min(3, Math.max(1, Math.floor(dist / 20)));
        spawnParticles(pointerX, pointerY, count);
        lastSpawnX = pointerX;
        lastSpawnY = pointerY;
      }

      startLoop();
    };

    const onPointerLeave = () => {
      targetOpacity = 0;
      startLoop();
    };

    const tick = () => {
      ctx.clearRect(0, 0, width, height);

      glowX += (pointerX - glowX) * 0.14;
      glowY += (pointerY - glowY) * 0.14;
      glowOpacity += (targetOpacity - glowOpacity) * 0.12;

      // 1. Soft flowing rainbow ambient gradient glow (no hard ring or circle edge)
      if (glowOpacity > 0.01) {
        const glowRadius = 210;
        const glow = ctx.createRadialGradient(glowX, glowY, 0, glowX, glowY, glowRadius);
        const activeColor = COLORS[Math.floor((glowX + glowY) * 0.012) % COLORS.length];
        glow.addColorStop(0, `rgba(${activeColor}, ${(0.12 * glowOpacity).toFixed(3)})`);
        glow.addColorStop(0.45, `rgba(168, 85, 247, ${(0.065 * glowOpacity).toFixed(3)})`);
        glow.addColorStop(1, 'rgba(9, 8, 12, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(glowX - glowRadius, glowY - glowRadius, glowRadius * 2, glowRadius * 2);
      }

      // 2. Update glowing micro-particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life -= 1 / p.maxLife;
        if (p.life <= 0) {
          particles.splice(i, 1);
        }
      }

      // 3. Connect nearby trailing particles with rainbow filaments
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 70) {
            const lineAlpha = Math.min(a.life, b.life) * (1 - d / 70) * 0.32;
            ctx.strokeStyle = `rgba(${a.color}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // 4. Draw soft trailing glow sparks
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const alpha = Math.max(0, p.life * 0.88);
        ctx.fillStyle = `rgba(${p.color}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * (0.45 + p.life * 0.55), 0, Math.PI * 2);
        ctx.fill();
      }

      const settled =
        Math.hypot(pointerX - glowX, pointerY - glowY) < 0.5 &&
        Math.abs(targetOpacity - glowOpacity) < 0.01;

      if (particles.length > 0 || !settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('mouseleave', onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="cursor-hover-canvas"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
