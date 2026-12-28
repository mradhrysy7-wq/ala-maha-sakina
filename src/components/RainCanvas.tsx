import {useEffect, useRef} from 'react';

interface RainDrop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
}

export function RainCanvas({active}: {active: boolean}) {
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

    const createDrops = () => {
      const count = Math.min(115, Math.max(48, Math.floor((width * height) / 14500)));
      drops = Array.from({length: count}, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        length: 14 + Math.random() * 24,
        speed: 4.5 + Math.random() * 5.2,
        opacity: 0.08 + Math.random() * 0.22,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createDrops();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.lineWidth = 1;
      ctx.lineCap = 'round';

      for (const drop of drops) {
        ctx.strokeStyle = `rgba(244, 248, 242, ${drop.opacity})`;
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

    resize();
    draw();
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-70 transition-opacity duration-700"
    />
  );
}
