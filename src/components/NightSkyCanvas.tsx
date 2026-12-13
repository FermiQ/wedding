import { useEffect, useRef } from 'react';

interface NightSkyCanvasProps {
  dense?: boolean;
  className?: string;
}

interface Star {
  x: number;
  y: number;
  r: number;
  p: number;
  s: number;
}

interface Firefly {
  x: number;
  y: number;
  a: number;
  v: number;
  p: number;
}

export function NightSkyCanvas({ dense = false, className = '' }: NightSkyCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobile = window.innerWidth < 761;
    const dpr = 1;

    let W = 0;
    let H = 0;
    let stars: Star[] = [];
    let flies: Firefly[] = [];
    let shoot: { x: number; y: number; l: number } | null = null;
    let timerId: number | null = null;
    let running = false;

    const glow = document.createElement('canvas');
    glow.width = 32;
    glow.height = 32;
    const gCtx = glow.getContext('2d');
    if (gCtx) {
      const gr = gCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      gr.addColorStop(0, 'rgba(255,245,170,1)');
      gr.addColorStop(0.28, 'rgba(230,240,120,0.6)');
      gr.addColorStop(1, 'rgba(200,230,100,0)');
      gCtx.fillStyle = gr;
      gCtx.fillRect(0, 0, 32, 32);
    }

    const resize = () => {
      const r = cv.getBoundingClientRect();
      W = Math.max(1, Math.floor(r.width));
      H = Math.max(1, Math.floor(r.height));
      cv.width = W * dpr;
      cv.height = H * dpr;

      const starCount = Math.floor((mobile ? 45 : 85) * (dense ? 1.25 : 1));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * W,
        y: Math.random() * H * (dense ? 1 : 0.78),
        r: Math.random() * 1.4 + 0.7,
        p: Math.random() * Math.PI * 2,
        s: 0.5 + Math.random() * 1.4,
      }));

      const flyCount = dense ? (mobile ? 10 : 18) : mobile ? 8 : 14;
      flies = Array.from({ length: flyCount }, () => ({
        x: Math.random() * W,
        y: (dense ? 0 : H * 0.42) + Math.random() * H * (dense ? 1 : 0.52),
        a: Math.random() * Math.PI * 2,
        v: 0.45 + Math.random() * 0.55,
        p: Math.random() * Math.PI * 2,
      }));
    };

    const drawFrame = (t: number) => {
      ctx.clearRect(0, 0, W, H);
      const tt = t / 1000;

      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(tt * s.s + s.p));
        ctx.fillStyle = `rgba(255,248,225,${a.toFixed(2)})`;
        ctx.fillRect(s.x, s.y, s.r, s.r);
      }

      if (!reduced && Math.random() < 0.008 && !shoot) {
        shoot = { x: Math.random() * W * 0.65, y: Math.random() * H * 0.28, l: 1 };
      }
      if (shoot) {
        ctx.strokeStyle = `rgba(255,240,200,${shoot.l.toFixed(2)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(shoot.x - 56, shoot.y - 22);
        ctx.stroke();
        shoot.x += 14;
        shoot.y += 5.5;
        shoot.l -= 0.06;
        if (shoot.l <= 0) shoot = null;
      }

      const lo = dense ? 0 : H * 0.35;
      for (const f of flies) {
        if (!reduced) {
          f.a += (Math.random() - 0.5) * 0.3;
          f.x += Math.cos(f.a) * f.v;
          f.y += Math.sin(f.a) * f.v * 0.6;
          if (f.x < 0) f.x = W;
          if (f.x > W) f.x = 0;
          if (f.y < lo) f.y = lo;
          if (f.y > H) f.y = dense ? 0 : H * 0.45;
        }
        const alpha = 0.28 + 0.72 * Math.max(0, Math.sin(tt * 1.5 + f.p));
        ctx.globalAlpha = alpha;
        ctx.drawImage(glow, f.x - 12, f.y - 12, 24, 24);
        ctx.globalAlpha = 1;
      }
    };

    const scheduleNext = () => {
      if (!running) return;
      timerId = window.setTimeout(() => {
        if (!running) return;
        if (!document.hidden) {
          drawFrame(performance.now());
        }
        scheduleNext();
      }, 50);
    };

    resize();
    drawFrame(performance.now());
    window.addEventListener('resize', resize);

    let observer: IntersectionObserver | null = null;
    if (!reduced) {
      observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) {
          if (!running) {
            running = true;
            resize();
            drawFrame(performance.now());
            scheduleNext();
          }
        } else {
          running = false;
          if (timerId !== null) window.clearTimeout(timerId);
        }
      });
      observer.observe(cv);
    }

    return () => {
      running = false;
      if (timerId !== null) window.clearTimeout(timerId);
      window.removeEventListener('resize', resize);
      observer?.disconnect();
    };
  }, [dense]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
      aria-hidden="true"
    />
  );
}
