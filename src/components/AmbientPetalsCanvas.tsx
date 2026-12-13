import { useEffect, useRef } from 'react';

interface Particle {
  type: 'petal' | 'spark' | 'leaf';
  x: number;
  y: number;
  vy: number;
  vx: number;
  rot: number;
  vr: number;
  s: number;
  ph: number;
  c: string | null;
  life: number;
  trail: boolean;
}

const PETAL_COLORS = ['#F2B8C4', '#EFA6B6', '#F7D46B', '#FFB020', '#FBEFE3', '#E77D9A'];
const LEAF_COLORS = ['#7C9A6A', '#8FAE7C', '#5C7A4E'];

export function AmbientPetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const cv = canvasRef.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const mobile = window.innerWidth < 761;

    let W = window.innerWidth;
    let H = window.innerHeight;
    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = W;
      cv.height = H;
    };
    resize();

    const spark = document.createElement('canvas');
    spark.width = 28;
    spark.height = 28;
    const sCtx = spark.getContext('2d');
    if (sCtx) {
      const gr = sCtx.createRadialGradient(14, 14, 0, 14, 14, 14);
      gr.addColorStop(0, 'rgba(255,246,210,1)');
      gr.addColorStop(0.22, 'rgba(240,200,110,0.8)');
      gr.addColorStop(1, 'rgba(220,170,80,0)');
      sCtx.fillStyle = gr;
      sCtx.fillRect(0, 0, 28, 28);
    }

    const baseCount = mobile ? 10 : 18;
    const spawn = (fromTop: boolean): Particle => {
      const r = Math.random();
      const type: Particle['type'] = r < 0.55 ? 'petal' : r < 0.85 ? 'spark' : 'leaf';
      return {
        type,
        x: Math.random() * W,
        y: fromTop ? -20 : Math.random() * H,
        vy: type === 'spark' ? -(0.3 + Math.random() * 0.4) : 0.65 + Math.random() * 0.9,
        vx: (Math.random() - 0.5) * 0.6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.06,
        s: type === 'spark' ? 6 + Math.random() * 8 : 5.5 + Math.random() * 5.5,
        ph: Math.random() * Math.PI * 2,
        c:
          type === 'spark'
            ? null
            : type === 'petal'
              ? PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0]
              : LEAF_COLORS[(Math.random() * LEAF_COLORS.length) | 0],
        life: 1,
        trail: false,
      };
    };

    const particles: Particle[] = Array.from({ length: baseCount }, () => spawn(false));
    let lastSpawn = 0;
    let mx = -200;
    let my = -200;
    let gx = W / 2;
    let gy = H / 2;

    const onPointerMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const now = performance.now();
      if (now - lastSpawn > 110 && particles.length < baseCount + 18) {
        lastSpawn = now;
        const p = spawn(false);
        p.type = Math.random() < 0.6 ? 'petal' : 'spark';
        p.c = PETAL_COLORS[(Math.random() * PETAL_COLORS.length) | 0];
        p.x = mx;
        p.y = my;
        p.vy = 0.65 + Math.random() * 0.7;
        p.vx = (Math.random() - 0.5) * 1.1;
        p.s = p.type === 'spark' ? 6 : 4 + Math.random() * 3;
        p.trail = true;
        particles.push(p);
      }
    };

    const onPointerLeave = () => {
      mx = -200;
      my = -200;
    };

    if (fine) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      document.addEventListener('pointerleave', onPointerLeave);
    }
    window.addEventListener('resize', resize);

    let active = true;
    let footerInView = false;
    let timerId: number | null = null;

    const footerEl = document.getElementById('footer');
    const footerObserver =
      footerEl && 'IntersectionObserver' in window
        ? new IntersectionObserver(
            (entries) => {
              footerInView = entries.some((entry) => entry.isIntersecting);
            },
            { threshold: 0.15 },
          )
        : null;
    if (footerEl && footerObserver) {
      footerObserver.observe(footerEl);
    }

    const drawPetal = (p: Particle, t: number) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.35 + 0.65 * Math.abs(Math.sin(t * 1.4 + p.ph)));
      ctx.globalAlpha = 0.8 * p.life;
      ctx.fillStyle = p.c || '#F2B8C4';
      ctx.beginPath();
      const s = p.s;
      if (p.type === 'leaf') {
        ctx.moveTo(0, -s);
        ctx.quadraticCurveTo(s * 0.7, 0, 0, s);
        ctx.quadraticCurveTo(-s * 0.7, 0, 0, -s);
      } else {
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.9, -s * 0.6, s * 0.7, s * 0.6, 0, s);
        ctx.bezierCurveTo(-s * 0.7, s * 0.6, -s * 0.9, -s * 0.6, 0, -s);
      }
      ctx.fill();
      ctx.restore();
    };

    const tick = () => {
      if (!active) return;
      if (!document.hidden) {
        const t = performance.now() / 1000;
        ctx.clearRect(0, 0, W, H);

        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.x += p.vx + Math.sin(t * 0.8 + p.ph) * 0.45;
          p.y += p.vy;
          p.rot += p.vr;

          if (p.trail) {
            p.life -= 0.035;
            if (p.life <= 0) {
              particles.splice(i, 1);
              continue;
            }
          } else if (p.y > H + 20 || p.y < -30 || p.x < -30 || p.x > W + 30) {
            particles[i] = spawn(p.vy > 0);
            if (p.vy < 0) particles[i].y = H + 10;
          }

          if (p.type === 'spark') {
            const alpha = (0.4 + 0.6 * Math.abs(Math.sin(t * 2 + p.ph))) * p.life;
            ctx.globalAlpha = alpha;
            ctx.drawImage(spark, p.x - p.s, p.y - p.s, p.s * 2, p.s * 2);
            ctx.globalAlpha = 1;
          } else if (!footerInView) {
            drawPetal(p, t);
          }
        }

        if (fine && glowRef.current) {
          gx += (mx - gx) * 0.2;
          gy += (my - gy) * 0.2;
          glowRef.current.style.transform = `translate3d(${gx}px, ${gy}px, 0)`;
        }
      }
      timerId = window.setTimeout(tick, 50);
    };

    tick();

    return () => {
      active = false;
      if (timerId !== null) window.clearTimeout(timerId);
      footerObserver?.disconnect();
      window.removeEventListener('resize', resize);
      if (fine) {
        window.removeEventListener('pointermove', onPointerMove);
        document.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-[70]"
        aria-hidden="true"
      />
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hidden md:block fixed left-0 top-0 w-[260px] h-[260px] -ml-[130px] -mt-[130px] rounded-full pointer-events-none z-[69] mix-blend-soft-light"
        style={{
          background: 'radial-gradient(circle, rgba(255,214,140,0.22), transparent 62%)',
        }}
      />
    </>
  );
}
