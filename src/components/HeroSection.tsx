import React from 'react';
import { IMAGES, WEDDING_CONFIG, type Lang } from '../data/weddingData';
import { translate } from '../utils/weddingLogic';
import { BabaMohanRamMedallion, GaneshaMedallion, RoyalMonogram } from './SacredSvgs';

interface HeroSectionProps {
  lang: Lang;
  onScrollToWelcome: () => void;
}

export function HeroSection({ lang, onScrollToWelcome }: HeroSectionProps) {
  return (
    <section
      id="home"
      aria-label="Bhupesh and Seema are getting married"
      className="relative h-[100svh] min-h-[640px] w-full grid place-items-center text-center overflow-hidden isolate bg-[#FBF7EE]"
    >
      {/* Full-bleed Painted Temple Garden Background */}
      <div className="absolute inset-0 -z-20 overflow-hidden">
        <img
          src={IMAGES.heroTemple}
          alt="Painting of a royal temple garden with a white pavilion and blooming pink lotuses"
          draggable={false}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
          style={{ animation: 'kenburns 28s ease-in-out infinite alternate' }}
        />
      </div>

      {/* Soft Ivory Luminous Veil for crisp dark typography legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 76% 52% at 50% 34%, rgba(251,247,238,0.92) 0%, rgba(251,247,238,0.58) 55%, rgba(251,247,238,0.14) 100%), linear-gradient(180deg, rgba(251,247,238,0.42) 0%, rgba(251,247,238,0) 62%, var(--ivory) 100%)',
        }}
      />

      {/* Conic golden sunbeams */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 mix-blend-screen pointer-events-none"
        style={{
          background:
            'conic-gradient(from 200deg at 50% -10%, transparent 0 40%, rgba(255,226,160,0.28) 46%, transparent 52%, rgba(255,226,160,0.18) 56%, transparent 62%)',
          animation: 'sunRays 16s ease-in-out infinite alternate',
        }}
      />

      {/* Delicate silk side curtains (desktop) */}
      <div className="silk-curtain left hidden md:block" aria-hidden="true" />
      <div className="silk-curtain right hidden md:block" aria-hidden="true" />

      {/* Swaying Marigold Garlands (desktop) */}
      <span
        className="garland hidden lg:block"
        style={{ left: '3.5%', '--h': '28vh', '--d': '6s' } as React.CSSProperties}
        aria-hidden="true"
      />
      <span
        className="garland hidden lg:block"
        style={{ left: '6.5%', '--h': '18vh', '--d': '7s' } as React.CSSProperties}
        aria-hidden="true"
      />
      <span
        className="garland hidden lg:block"
        style={{ right: '3.5%', '--h': '28vh', '--d': '6.5s' } as React.CSSProperties}
        aria-hidden="true"
      />
      <span
        className="garland hidden lg:block"
        style={{ right: '6.5%', '--h': '18vh', '--d': '5.8s' } as React.CSSProperties}
        aria-hidden="true"
      />

      {/* Centered Hero Typography & Sacred Blessings */}
      <div className="relative z-10 w-[min(860px,92vw)] -mt-28 sm:-mt-24 md:-mt-20 flex flex-col items-center px-4">
        <div className="flex items-center justify-center gap-5 mb-4 md:mb-5">
          <GaneshaMedallion className="w-16 h-16 md:w-[74px] md:h-[74px]" />
          <BabaMohanRamMedallion className="w-16 h-16 md:w-[74px] md:h-[74px]" />
        </div>

        <div className="font-deva-royal text-[1rem] md:text-[1.15rem] text-[var(--burg-l)] tracking-[0.06em] leading-relaxed">
          <div className="text-[29.4px]">॥ श्री गणेशाय नमः ॥</div>
          <div className="text-[26.4px]">॥ श्री जम्भेश्वराय नमः ॥</div>
        </div>

        <h1
          className={`mt-2 mb-1 font-normal text-[clamp(2.8rem,7.2vw,5.4rem)] leading-[1.06] text-[var(--ink)] flex flex-wrap items-center justify-center gap-x-3 ${
            lang === 'hi' ? 'font-deva-royal' : 'font-serif-royal'
          }`}
        >
          <RoyalMonogram
            decorative
            className="w-[1.05em] h-[1.05em] inline-block shrink-0 drop-shadow-[0_2px_4px_rgba(90,30,40,0.22)]"
          />
          <span className="text-[45.94px]">{translate(WEDDING_CONFIG.groom, lang)}</span>
          <span className="font-script-royal text-[47.6108px] text-[var(--gold)] leading-none mx-0.5">
            &amp;
          </span>
          <span className="text-[45.94px]">{translate(WEDDING_CONFIG.bride, lang)}</span>
        </h1>

        <p className="mt-1.5 font-serif-royal italic text-[25.4px] text-[#3B2A1E] max-w-xl">
          {translate('request the honour of your gracious presence', lang)}
        </p>

        <div className="mt-2 font-caps-royal text-[17.84px] font-medium tracking-[0.28em] text-[#7D571D]">
          {translate('Monday, 28th December, 2026', lang)}
        </div>
      </div>

      {/* Scroll Cue Button */}
      <button
        type="button"
        onClick={onScrollToWelcome}
        aria-label="Scroll to begin"
        className="absolute bottom-5 md:bottom-7 left-1/2 -translate-x-1/2 md:left-auto md:right-8 md:translate-x-0 z-20 flex flex-row md:flex-col items-center gap-2.5 px-5 py-2.5 rounded-full bg-[#FBF7EE]/92 border border-[#B8893B]/35 shadow-[0_8px_24px_-10px_rgba(70,40,10,0.4)] font-caps-royal text-[0.64rem] tracking-[0.38em] text-[var(--gold-d)] hover:bg-[#FFFDF8] transition-colors cursor-pointer whitespace-nowrap"
      >
        <span
          aria-hidden="true"
          className="w-[18px] h-[28px] md:w-[22px] md:h-[34px] rounded-full border border-[var(--gold)] relative block shrink-0"
        >
          <span
            className="absolute left-1/2 top-[5px] w-[3px] h-[7px] -ml-[1.5px] rounded-full bg-[var(--gold)]"
            style={{ animation: 'wheelDrop 2s var(--ease) infinite' }}
          />
        </span>
        <span>{translate('SCROLL TO BEGIN', lang)}</span>
      </button>
    </section>
  );
}
