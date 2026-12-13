import React, { useEffect, useMemo, useState } from 'react';
import { WEDDING_CONFIG, type Lang } from '../data/weddingData';
import { getCountdownParts, translate } from '../utils/weddingLogic';

interface CountdownSectionProps {
  lang: Lang;
}

const CIRCUMFERENCE = 2 * Math.PI * 56;

const STRING_BULBS = Array.from({ length: 2 }, (_, k) => {
  const y0 = 10 + k * 22;
  const sag = 40 + k * 14;
  const bulbs = Array.from({ length: 34 }, (_, i) => {
    const t = (i + 1) / 35;
    const x = t * 1200;
    const tt = (t % 0.5) * 2;
    const y = y0 + sag * 2 * tt * (1 - tt);
    const dur = 1.4 + ((i * 37 + k * 13) % 18) / 10;
    const delay = -(((i * 19 + k * 7) % 20) / 10);
    return { x, y: y + 3, dur, delay };
  });
  return { y0, sag, bulbs };
});

const CD_LANTERNS = [
  { left: '12%', dur: '22s', delay: '-5s', dx: '32px', scale: 0.7 },
  { left: '28%', dur: '26s', delay: '-14s', dx: '-25px', scale: 0.85 },
  { left: '54%', dur: '19s', delay: '-9s', dx: '40px', scale: 0.6 },
  { left: '74%', dur: '24s', delay: '-2s', dx: '-34px', scale: 0.8 },
  { left: '89%', dur: '28s', delay: '-17s', dx: '22px', scale: 0.72 },
];

export function CountdownSection({ lang }: CountdownSectionProps) {
  const [parts, setParts] = useState(() => getCountdownParts(WEDDING_CONFIG.weddingISO, Date.now()));

  useEffect(() => {
    const tick = () => setParts(getCountdownParts(WEDDING_CONFIG.weddingISO, Date.now()));
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  const units = useMemo(
    () => [
      { key: 'd', value: parts.days, label: 'DAYS', fraction: parts.progress.d, hasOrb: true },
      { key: 'h', value: parts.hours, label: 'HOURS', fraction: parts.progress.h, hasOrb: false },
      { key: 'm', value: parts.minutes, label: 'MINUTES', fraction: parts.progress.m, hasOrb: false },
      { key: 's', value: parts.seconds, label: 'SECONDS', fraction: parts.progress.s, hasOrb: false },
    ],
    [parts]
  );

  return (
    <section
      id="countdown"
      aria-labelledby="cdTitle"
      className="relative overflow-hidden py-[clamp(96px,13vw,160px)] text-center text-[var(--ink)]"
      style={{
        background:
          'radial-gradient(circle at 18% 30%, rgba(255,236,190,0.9) 0 2px, transparent 3px) 0 0/90px 70px, radial-gradient(circle at 70% 60%, rgba(255,226,160,0.7) 0 1.5px, transparent 2.5px) 0 0/120px 90px, radial-gradient(ellipse at 50% 42%, #FFF6E0 0%, #F9E3BA 38%, #EFC98E 72%, #DDA868 100%)',
      }}
    >
      {/* Jaali Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          backgroundImage: 'var(--jaali)',
          backgroundSize: '84px',
          filter: 'sepia(1) saturate(2) brightness(0.7)',
        }}
      />

      {/* Twinkling String Lights */}
      <div className="absolute top-0 inset-x-0 h-[120px] pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
          {STRING_BULBS.map((strand, sIdx) => (
            <g key={sIdx}>
              <path
                d={`M0,${strand.y0} Q300,${strand.y0 + strand.sag} 600,${strand.y0} T1200,${strand.y0}`}
                fill="none"
                stroke="rgba(184,137,59,0.35)"
                strokeWidth="1"
              />
              {strand.bulbs.map((b, bIdx) => (
                <circle
                  key={bIdx}
                  cx={b.x}
                  cy={b.y}
                  r="3.2"
                  fill="#FFE7A8"
                  style={{
                    animation: `twinkle ${b.dur}s ${b.delay}s ease-in-out infinite alternate`,
                    filter: 'drop-shadow(0 0 4px #FFE7A8)',
                  }}
                />
              ))}
            </g>
          ))}
        </svg>
      </div>

      {/* Rotating Mandala */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(900px,130vw)] aspect-square opacity-[0.26] pointer-events-none"
      >
        <svg className="w-full h-full" style={{ animation: 'slowSpin 140s linear infinite reverse' }}>
          <use href="#mandalaSym" />
        </svg>
      </div>

      {/* Rising Lanterns */}
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        {CD_LANTERNS.map((l, i) => (
          <span
            key={i}
            className="sky-lantern"
            style={
              {
                left: l.left,
                animationDuration: l.dur,
                animationDelay: l.delay,
                '--dx': l.dx,
                transform: `scale(${l.scale})`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      <div className="relative z-10 w-[min(1140px,90vw)] mx-auto">
        <h2 id="cdTitle" className="h-lg-royal text-[#3A2414] m-0">
          {translate('Counting the moments', lang)}
        </h2>
        <p className="mt-2 font-serif-royal italic text-[25.52px] text-[#5A3E1E]">
          {translate('until the wedding · Monday, 28th December 2026 · 7 PM', lang)}
        </p>

        {/* Circular SVG Ring Timers */}
        <div
          id="cd"
          role="timer"
          aria-live="off"
          className="flex justify-center flex-wrap gap-4 sm:gap-7 md:gap-10 mt-10"
        >
          {units.map((u) => {
            const dashOffset = CIRCUMFERENCE * (1 - u.fraction);
            return (
              <div
                key={u.key}
                className="relative w-[142px] sm:w-[158px] md:w-[176px] aspect-square grid place-items-center rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(255,252,243,0.72) 55%, rgba(255,252,243,0) 72%)',
                }}
              >
                <svg
                  viewBox="0 0 120 120"
                  className="absolute inset-0 w-full h-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="none"
                    stroke="rgba(126,90,28,0.22)"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="56"
                    fill="none"
                    stroke="#9A6E22"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    strokeDashoffset={dashOffset}
                    style={{
                      transition: 'stroke-dashoffset 0.9s var(--ease)',
                      filter: 'drop-shadow(0 0 6px rgba(240,200,120,0.6))',
                    }}
                  />
                  {u.hasOrb && (
                    <g
                      style={{
                        transformOrigin: '60px 60px',
                        animation: 'slowSpin 30s linear infinite',
                      }}
                    >
                      <circle cx="60" cy="4" r="2.4" fill="#F7E6AE" />
                    </g>
                  )}
                </svg>

                <div className="relative z-10 text-center">
                  <span
                    className="block font-serif-royal font-light text-[clamp(2.5rem,4.6vw,3.7rem)] leading-none tabular-nums bg-clip-text text-transparent"
                    style={{
                      backgroundImage:
                        'linear-gradient(110deg, #5A3A10, #9A6E22 40%, #C99A45 55%, #6E4A12)',
                    }}
                  >
                    {u.value}
                  </span>
                  <span className="block mt-1 font-caps-royal text-[0.6rem] tracking-[0.36em] text-[#5A3E1E]">
                    {translate(u.label, lang)}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-9 font-serif-royal italic text-[22.52px] text-[#5A3E1E]">
          {translate(
            parts.isComplete
              ? 'The celebrations have begun — thank you for being part of our story.'
              : 'Every second brings us closer to forever.',
            lang
          )}
        </p>
      </div>
    </section>
  );
}
