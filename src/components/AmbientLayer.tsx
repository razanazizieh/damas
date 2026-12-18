import { useEffect, useRef } from 'react';

export type AmbientLayerVariant = 'dust' | 'bokeh';

interface AmbientLayerProps {
  variant: AmbientLayerVariant;
  className?: string;
}

interface DustParticle {
  baseX: number;
  y: number;
  diameter: number;
  vy: number;
  swayAmp: number;
  swayOmega: number;
  swayPhase: number;
  alpha: number;
  rgb: readonly [number, number, number];
}

interface BokehCircle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  minAlpha: number;
  maxAlpha: number;
  fadeOmega: number;
  fadePhase: number;
  rgb: readonly [number, number, number];
}

const IVORY_RGB: readonly [number, number, number] = [251, 248, 243];
const GOLD_DUST_RGB: readonly [number, number, number] = [217, 188, 138]; // #D9BC8A
const GOLD_BOKEH_RGB: readonly [number, number, number] = [184, 147, 90];

const MAX_DPR = 2;
const MOBILE_BREAKPOINT_PX = 768;

function getTargetCount(variant: AmbientLayerVariant, width: number): number {
  const isMobile = width < MOBILE_BREAKPOINT_PX;
  if (variant === 'dust') {
    return isMobile ? 16 : 36;
  }
  return isMobile ? 7 : 9;
}

function createDustParticle(
  index: number,
  total: number,
  width: number,
  height: number
): DustParticle {
  const t = Math.min(
    1,
    Math.max(0, (index + Math.random()) / Math.max(1, total))
  );
  const diameter = 1 + t * 1.5; // 1px to 2.5px
  const vy = -(2.8 + t * 6.7); // 2.8 to 9.5 px/s upward (smaller = slower)
  const swayAmp = 4 + t * 8; // 4 to 12 px
  const swayOmega = 0.12 + t * 0.08; // max vx <= 2.4 px/s -> hypot(vx, vy) <= 9.8 px/s < 12 px/s
  const alpha = 0.14 + t * 0.34; // smaller = dimmer
  const isGold = index % 2 === 1;

  return {
    baseX: Math.random() * width,
    y: Math.random() * height,
    diameter,
    vy,
    swayAmp,
    swayOmega,
    swayPhase: Math.random() * Math.PI * 2,
    alpha,
    rgb: isGold ? GOLD_DUST_RGB : IVORY_RGB,
  };
}

function createBokehCircle(
  index: number,
  width: number,
  height: number
): BokehCircle {
  const diameter = 60 + Math.random() * 160; // 60px to 220px
  const radius = diameter / 2;
  const speed = 2 + Math.random() * 4.5; // 2 to 6.5 px/s (< 12 px/s)
  const angle = Math.random() * Math.PI * 2;
  const minAlpha = 0.05;
  const maxAlpha = 0.08 + Math.random() * 0.08; // 0.05 to 0.16
  const fadePeriod = 16 + Math.random() * 12; // 16s to 28s slow fade
  const fadeOmega = (Math.PI * 2) / fadePeriod;
  const rgbChoice =
    index % 3 === 0 ? IVORY_RGB : index % 3 === 1 ? GOLD_DUST_RGB : GOLD_BOKEH_RGB;

  return {
    x: Math.random() * (width + radius * 2) - radius,
    y: Math.random() * (height + radius * 2) - radius,
    radius,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    minAlpha,
    maxAlpha,
    fadeOmega,
    fadePhase: Math.random() * Math.PI * 2,
    rgb: rgbChoice,
  };
}

function edgeFade(y: number, height: number): number {
  const margin = Math.min(48, height * 0.12);
  if (margin <= 0) return 1;
  if (y < margin) return Math.max(0, y / margin);
  if (y > height - margin) return Math.max(0, (height - y) / margin);
  return 1;
}

export function AmbientLayer({ variant, className = '' }: AmbientLayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas || typeof window === 'undefined') return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isReducedMotion = motionQuery.matches;
    let isInView = true;
    let isTabVisible = document.visibilityState !== 'hidden';

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

    let dustParticles: DustParticle[] = [];
    let bokehCircles: BokehCircle[] = [];

    let rafId: number | null = null;
    let lastTimeMs: number | null = null;
    let elapsedSec = 0;

    const initParticles = (w: number, h: number) => {
      const count = getTargetCount(variant, w);
      if (variant === 'dust') {
        dustParticles = Array.from({ length: count }, (_, idx) =>
          createDustParticle(idx, count, w, h)
        );
        bokehCircles = [];
      } else {
        bokehCircles = Array.from({ length: count }, (_, idx) =>
          createBokehCircle(idx, w, h)
        );
        dustParticles = [];
      }
    };

    const drawFrame = (timeSec: number) => {
      if (width <= 0 || height <= 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      if (variant === 'dust') {
        for (let i = 0; i < dustParticles.length; i += 1) {
          const p = dustParticles[i];
          const x =
            p.baseX + Math.sin(timeSec * p.swayOmega + p.swayPhase) * p.swayAmp;
          const alpha = p.alpha * edgeFade(p.y, height);
          if (alpha <= 0.002) continue;

          const coreRadius = p.diameter / 2;
          const glowRadius = coreRadius * 2.8;
          const [r, g, b] = p.rgb;

          const grad = ctx.createRadialGradient(
            x,
            p.y,
            0,
            x,
            p.y,
            glowRadius
          );
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
          grad.addColorStop(0.36, `rgba(${r}, ${g}, ${b}, ${alpha * 0.55})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(x, p.y, glowRadius, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        for (let i = 0; i < bokehCircles.length; i += 1) {
          const c = bokehCircles[i];
          const fadeT =
            0.5 - 0.5 * Math.cos(timeSec * c.fadeOmega + c.fadePhase);
          const alpha = c.minAlpha + fadeT * (c.maxAlpha - c.minAlpha);
          if (alpha <= 0.002) continue;

          const [r, g, b] = c.rgb;
          const grad = ctx.createRadialGradient(
            c.x,
            c.y,
            0,
            c.x,
            c.y,
            c.radius
          );
          grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha})`);
          grad.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, ${alpha * 0.78})`);
          grad.addColorStop(0.72, `rgba(${r}, ${g}, ${b}, ${alpha * 0.34})`);
          grad.addColorStop(0.9, `rgba(${r}, ${g}, ${b}, ${alpha * 0.08})`);
          grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const stepSimulation = (dt: number) => {
      if (variant === 'dust') {
        const pad = 12;
        for (let i = 0; i < dustParticles.length; i += 1) {
          const p = dustParticles[i];
          p.y += p.vy * dt;
          if (p.y < -pad) {
            p.y = height + pad;
            p.baseX = Math.random() * width;
          }
        }
      } else {
        for (let i = 0; i < bokehCircles.length; i += 1) {
          const c = bokehCircles[i];
          c.x += c.vx * dt;
          c.y += c.vy * dt;

          if (c.x < -c.radius) c.x = width + c.radius;
          else if (c.x > width + c.radius) c.x = -c.radius;

          if (c.y < -c.radius) c.y = height + c.radius;
          else if (c.y > height + c.radius) c.y = -c.radius;
        }
      }
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTimeMs = null;
    };

    const tick = (nowMs: number) => {
      rafId = null;
      if (!isInView || !isTabVisible || isReducedMotion) return;

      if (lastTimeMs === null) {
        lastTimeMs = nowMs;
      }
      const rawDt = (nowMs - lastTimeMs) / 1000;
      const dt = Math.min(Math.max(rawDt, 0), 0.05);
      lastTimeMs = nowMs;
      elapsedSec += dt;

      stepSimulation(dt);
      drawFrame(elapsedSec);

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoopState = () => {
      if (width <= 0 || height <= 0) {
        stopLoop();
        return;
      }

      if (isReducedMotion) {
        stopLoop();
        drawFrame(elapsedSec);
        return;
      }

      if (isInView && isTabVisible) {
        if (rafId === null) {
          lastTimeMs = null;
          rafId = window.requestAnimationFrame(tick);
        }
      } else {
        stopLoop();
      }
    };

    const updateSize = () => {
      const rect = container.getBoundingClientRect();
      const nextWidth = Math.max(0, Math.round(rect.width));
      const nextHeight = Math.max(0, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);

      if (nextWidth === 0 || nextHeight === 0) return;

      const sizeChanged = nextWidth !== width || nextHeight !== height;
      const dprChanged = nextDpr !== dpr;

      if (!sizeChanged && !dprChanged) return;

      const prevWidth = width;
      const prevHeight = height;

      width = nextWidth;
      height = nextHeight;
      dpr = nextDpr;

      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));

      const targetCount = getTargetCount(variant, width);

      if (prevWidth === 0 || prevHeight === 0) {
        initParticles(width, height);
      } else {
        const scaleX = width / prevWidth;
        const scaleY = height / prevHeight;

        if (variant === 'dust') {
          if (dustParticles.length !== targetCount) {
            initParticles(width, height);
          } else {
            for (let i = 0; i < dustParticles.length; i += 1) {
              dustParticles[i].baseX *= scaleX;
              dustParticles[i].y *= scaleY;
            }
          }
        } else if (bokehCircles.length !== targetCount) {
          initParticles(width, height);
        } else {
          for (let i = 0; i < bokehCircles.length; i += 1) {
            bokehCircles[i].x *= scaleX;
            bokehCircles[i].y *= scaleY;
          }
        }
      }

      drawFrame(elapsedSec);
      syncLoopState();
    };

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        updateSize();
      });
      resizeObserver.observe(container);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry) {
            isInView = entry.isIntersecting;
            syncLoopState();
          }
        },
        { threshold: 0 }
      );
      intersectionObserver.observe(container);
    }

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState !== 'hidden';
      syncLoopState();
    };

    const handleMotionChange = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
      syncLoopState();
    };

    window.addEventListener('resize', updateSize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibilityChange);
    motionQuery.addEventListener('change', handleMotionChange);

    updateSize();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener('resize', updateSize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      motionQuery.removeEventListener('change', handleMotionChange);
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 select-none overflow-hidden ${className}`.trim()}
    >
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none block h-full w-full"
      />
    </div>
  );
}
