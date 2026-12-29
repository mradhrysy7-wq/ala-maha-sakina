import {useEffect, useRef} from 'react';

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

interface RainCanvasProps {
  active: boolean;
  density?: number; // 10..100
  tintRgb?: string; // "244, 248, 242"
  lightSurface?: boolean;
}

export function RainCanvas({
  active,
  density = 55,
  tintRgb = '244, 248, 242',
  lightSurface = false,
}: RainCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!active) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let drops: RainDrop[] = [];
    let isVisible = !document.hidden;

    const clamped = Math.max(10, Math.min(100, density));
    const scaleFactor = clamped / 60;

    const createDrops = () => {
      const baseCount = Math.floor((width * height) / 20000);
      const count = Math.min(110, Math.max(14, Math.round(baseCount * scaleFactor)));
      drops = Array.from({length: count}, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 13 + Math.random() * 22,
        speed: 4.2 + Math.random() * 4.8,
        opacity: lightSurface
          ? 0.08 + Math.random() * 0.14
          : 0.09 + Math.random() * 0.24,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createDrops();
    };

    const strokeRgb = lightSurface ? '45, 66, 48' : tintRgb;

    const draw = () => {
      if (!isVisible) return;
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      for (const drop of drops) {
        ctx.strokeStyle = `rgba(${strokeRgb}, ${drop.opacity})`;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.length * 0.14, drop.y + drop.length);
        ctx.stroke();

        drop.x -= drop.speed * 0.14;
        drop.y += drop.speed;

        if (drop.y > height + drop.length || drop.x < -20) {
          drop.y = -drop.length - Math.random() * 40;
          drop.x = Math.random() * (width + 60);
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    const handleVisibility = () => {
      isVisible = !document.hidden;
      if (isVisible) {
        window.cancelAnimationFrame(rafId);
        rafId = window.requestAnimationFrame(draw);
      } else {
        window.cancelAnimationFrame(rafId);
      }
    };

    resize();
    if (isVisible) draw();
    window.addEventListener('resize', resize, {passive: true});
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, density, tintRgb, lightSurface]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-75 transition-opacity duration-700"
    />
  );
}
