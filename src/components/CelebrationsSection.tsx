import React, { useMemo, useRef } from 'react';
import { MapPin } from 'lucide-react';
import { CELEBRATION_EVENT, type Lang } from '../data/weddingData';
import { sanitizeExternalUrl } from '../utils/contentProtection';
import { translate } from '../utils/weddingLogic';
import { CrownMarkerIcon } from './SacredSvgs';

interface CelebrationsSectionProps {
  lang: Lang;
  onOpenVenue: () => void;
}

const LANTERN_SEEDS = [
  { left: '8%', dur: '20s', delay: '-4s', dx: '34px', scale: 0.72 },
  { left: '19%', dur: '25s', delay: '-11s', dx: '-28px', scale: 0.9 },
  { left: '34%', dur: '18s', delay: '-7s', dx: '42px', scale: 0.65 },
  { left: '62%', dur: '23s', delay: '-15s', dx: '-35px', scale: 0.85 },
  { left: '78%', dur: '21s', delay: '-3s', dx: '26px', scale: 0.78 },
  { left: '91%', dur: '27s', delay: '-18s', dx: '-40px', scale: 0.95 },
];

export function CelebrationsSection({ lang, onOpenVenue }: CelebrationsSectionProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);

  const lanterns = useMemo(() => LANTERN_SEEDS, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1200px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 10}deg)`;
    el.style.setProperty('--gx', `${x * 100}%`);
    el.style.setProperty('--gy', `${y * 100}%`);
  };

  const handlePointerLeave = () => {
    if (cardRef.current) {
      cardRef.current.style.transform = '';
    }
  };

  return (
    <section
      id="celebrations"
      aria-labelledby="evTitle"
      className="relative overflow-hidden py-[clamp(96px,13vw,160px)]"
      style={{
        background:
          'var(--marble), radial-gradient(ellipse at 50% 0%, #FFFFFF, transparent 60%), linear-gradient(180deg, #F8F2E6, #F1E7D4)',
        backgroundSize: '900px, auto, auto',
      }}
    >
      {/* Softly Rising Sky Lanterns */}
      <div className="absolute inset-0 pointer-events-none z-[1]" aria-hidden="true">
        {lanterns.map((l, i) => (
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
        <div className="text-center mb-[clamp(48px,7vw,86px)]">
          <h2 id="evTitle" className="h-lg-royal text-[var(--ink)] m-0">
            {translate('The Celebrations', lang)}
          </h2>
          <p className="mt-2 font-serif-royal italic text-[24.52px] text-[var(--muted)]">
            {translate('Tap the card to explore the venue', lang)}
          </p>
        </div>

        <div className="relative max-w-[1080px] mx-auto">
          {/* Center Golden Rail (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgba(184,137,59,0.6) 10%, rgba(184,137,59,0.6) 90%, transparent)',
            }}
          />

          <article className="relative grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-[clamp(40px,8vw,120px)] items-center">
            {/* Circular Crown Marker (desktop) */}
            <span
              aria-hidden="true"
              className="hidden md:grid place-items-center absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[66px] h-[66px] rounded-full border border-[var(--gold)] z-20"
              style={{
                background: 'radial-gradient(circle at 35% 30%, #FFF8E6, #F1E3C6)',
                boxShadow:
                  '0 0 0 8px rgba(248,242,230,0.95), 0 0 0 9px rgba(184,137,59,0.3), 0 14px 30px -10px rgba(120,80,20,0.45)',
              }}
            >
              <CrownMarkerIcon className="w-[30px] h-[30px]" />
            </span>

            {/* Interactive Arched Artwork Card */}
            <button
              ref={cardRef}
              type="button"
              onClick={onOpenVenue}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              aria-label="Open venue details for the Wedding Ceremony"
              className="group relative w-full max-w-[440px] aspect-[4/5] mx-auto rounded-t-[220px] rounded-b-[26px] border-0 p-0 cursor-pointer bg-[#2a1408] shadow-[0_48px_76px_-38px_rgba(70,40,10,0.6),0_0_0_1px_rgba(184,137,59,0.45)] transition-transform duration-300 text-left overflow-hidden"
            >
              <img
                src={CELEBRATION_EVENT.image}
                alt={CELEBRATION_EVENT.imageAlt}
                loading="lazy"
                draggable={false}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-[50%_28%] transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(180deg, transparent 58%, rgba(30,12,4,0.62) 100%)',
                }}
              />
              {/* Inner Fine Gold Frame */}
              <span
                aria-hidden="true"
                className="absolute inset-3 rounded-t-[210px] rounded-b-[18px] border border-[#FFECBE]/55 pointer-events-none"
              />
              {/* Specular Glare */}
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none mix-blend-soft-light"
                style={{
                  background:
                    'radial-gradient(circle at var(--gx, 50%) var(--gy, 20%), rgba(255,255,255,0.4), transparent 48%)',
                }}
              />
              {/* Bottom CTA Chip */}
              <span className="absolute bottom-6 left-1/2 -translate-x-1/2 font-caps-royal text-[0.62rem] tracking-[0.34em] text-white px-5 py-2.5 rounded-full bg-[#140C06]/50 backdrop-blur-md border border-[#FFECBE]/45 whitespace-nowrap">
                {translate('VIEW VENUE ✦', lang)}
              </span>
            </button>

            {/* Event Information Column */}
            <div className="py-2 text-left">
              <span className="eyebrow-royal block mb-2">
                {translate(CELEBRATION_EVENT.eyebrow, lang)}
              </span>

              <h3 className="font-serif-royal font-light text-[clamp(2.4rem,4.4vw,3.75rem)] leading-[1.02] text-[var(--ink)] m-0">
                {translate(CELEBRATION_EVENT.titleFirst, lang)}
                <br />
                <span
                  className={`foil-text inline-block mt-1 ${
                    lang === 'hi' ? 'font-deva-royal text-[0.88em]' : 'font-script-royal text-[0.95em]'
                  }`}
                >
                  {translate(CELEBRATION_EVENT.titleSecond, lang)}
                </span>
              </h3>

              <div className="mt-5 font-serif-royal font-medium text-[clamp(1.22rem,2vw,1.48rem)] text-[var(--ink)]">
                {translate(CELEBRATION_EVENT.dateLabel, lang)}
              </div>

              <ul className="list-none m-0 mt-3 py-3.5 border-y border-[#B8893B]/30 grid gap-2.5">
                {CELEBRATION_EVENT.schedule.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <span className="font-serif-royal text-[1.2rem] text-[#3A2A1C]">
                      {translate(item.label, lang)}
                    </span>
                    <b className="font-caps-royal font-normal text-[0.76rem] tracking-[0.14em] text-[var(--gold-d)] whitespace-nowrap">
                      {translate(item.time, lang)}
                    </b>
                  </li>
                ))}
              </ul>

              <div className="mt-4">
                <small className="block font-caps-royal text-[0.64rem] tracking-[0.32em] text-[var(--gold-d)]">
                  {translate('VENUE', lang)}
                </small>
                <span className="block font-serif-royal font-medium text-[1.32rem] text-[var(--ink)] leading-snug mt-0.5">
                  {translate(CELEBRATION_EVENT.venueName, lang)}
                </span>
                <em className="block text-[0.96rem] text-[var(--muted)] mt-0.5">
                  {translate(CELEBRATION_EVENT.venueLandmark, lang)}
                </em>
              </div>

              <div className="flex flex-wrap items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={onOpenVenue}
                  className="btn-gold-royal cursor-pointer"
                >
                  <span>{translate('VENUE DETAILS', lang)}</span>
                  <span aria-hidden="true">→</span>
                </button>
                <a
                  href={sanitizeExternalUrl(CELEBRATION_EVENT.mapUrl, ['https:'])}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="btn-gold-royal"
                >
                  <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{translate('LOCATION', lang)}</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
