import { useEffect, useRef, useState } from 'react';
import { IMAGES, WEDDING_CONFIG, type Lang } from '../data/weddingData';
import { sanitizeExternalUrl } from '../utils/contentProtection';
import { translate } from '../utils/weddingLogic';
import { NightSkyCanvas } from './NightSkyCanvas';
import { LotusSvg } from './SacredSvgs';

interface FooterSectionProps {
  lang: Lang;
}

export function FooterSection({ lang }: FooterSectionProps) {
  const footerRef = useRef<HTMLElement | null>(null);
  const [bloomed, setBloomed] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBloomed(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <footer
      id="footer"
      ref={footerRef}
      className="relative overflow-hidden min-h-[100svh] pt-[clamp(100px,14vw,170px)] pb-10 text-center text-[var(--champ)] flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 70% 12%, #28385E 0%, #121A33 40%, #070B18 100%)',
      }}
    >
      <NightSkyCanvas />
      <div className="royal-moon" aria-hidden="true" />

      {/* Main Gratitude Content */}
      <div className="relative z-10 w-[min(1140px,90vw)] mx-auto">
        <div className="eyebrow-royal text-[var(--gold-l)]">
          {translate('With gratitude', lang)}
        </div>

        <h2
          className={`mt-4 mb-4 font-normal text-[clamp(3.6rem,9.5vw,7.4rem)] leading-[1.15] foil-text ${
            lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
          }`}
        >
          {translate('Dhanyavaad', lang)}
        </h2>

        <p className="font-serif-royal text-[clamp(1.18rem,2vw,1.52rem)] leading-relaxed text-[#F1E3C6]/85 max-w-[680px] mx-auto">
          {translate(
            "Your presence is the most precious gift. We can't wait to celebrate under the stars with you - see you in December.",
            lang
          )}
        </p>

        <div className="divider-royal" aria-hidden="true">
          ✦
        </div>

        {/* Arch-Clipped Couple Portrait */}
        <div className="w-[min(176px,42vw)] aspect-[3/4] mx-auto mt-2 mb-5 mughal-arch drop-shadow-[0_0_28px_rgba(255,230,170,0.32)]">
          <img
            src={IMAGES.couplePalace}
            alt="Bhupesh and Seema"
            loading="lazy"
            draggable={false}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-[50%_38%]"
          />
        </div>

        <div
          className={`text-[2.35rem] text-[var(--gold-l)] leading-tight ${
            lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
          }`}
        >
          {translate(WEDDING_CONFIG.groom, lang)} &amp; {translate(WEDDING_CONFIG.bride, lang)}
        </div>

        <div className="mt-6 font-caps-royal text-[clamp(0.8rem,1.5vw,0.98rem)] tracking-[0.32em] text-[#F1E3C6] uppercase leading-loose">
          <span
            className={`block normal-case tracking-normal text-[clamp(2rem,5vw,3rem)] foil-text leading-snug ${
              lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
            }`}
          >
            {translate('With warm regards,', lang)}
          </span>
          {translate(WEDDING_CONFIG.familyRegards, lang)}
        </div>
      </div>

      {/* Moonlit Lotus Pond */}
      <div
        className="relative h-[clamp(190px,24vw,270px)] mt-10 z-[2] pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute -left-[10%] -right-[10%] bottom-0 h-[70%] rounded-t-[50%_22%]"
          style={{
            background:
              'radial-gradient(ellipse at 50% 0%, rgba(130,160,220,0.25), transparent 60%), linear-gradient(180deg, rgba(20,34,66,0), rgba(16,30,58,0.85) 55%, #070B18)',
          }}
        />
        {[0, 1.6, 3.2].map((delay) => (
          <span
            key={delay}
            className="absolute left-1/2 bottom-[22%] w-[260px] h-[40px] -ml-[130px] rounded-full border border-[#E2C07A]/35 opacity-0"
            style={{ animation: `pondRipple 5s ease-out ${delay}s infinite` }}
          />
        ))}

        <div className="absolute left-1/2 bottom-[18%] -translate-x-1/2 w-[clamp(130px,15vw,185px)] drop-shadow-[0_0_22px_rgba(255,170,200,0.35)]">
          <LotusSvg idSuffix="main" bloomed={bloomed} />
        </div>
        <div className="absolute left-[23%] bottom-[10%] -translate-x-1/2 w-[clamp(68px,8.5vw,106px)] drop-shadow-[0_0_18px_rgba(255,170,200,0.3)]">
          <LotusSvg idSuffix="left" bloomed={bloomed} />
        </div>
        <div className="absolute left-[77%] bottom-[12%] -translate-x-1/2 w-[clamp(76px,9.5vw,116px)] drop-shadow-[0_0_18px_rgba(255,170,200,0.3)]">
          <LotusSvg idSuffix="right" bloomed={bloomed} />
        </div>
      </div>

      {/* Coordination Contact Numbers */}
      <p className="relative z-10 mt-3 mb-2 px-4 font-serif-royal text-[clamp(1.05rem,1.7vw,1.22rem)] text-[#F1E3C6]">
        {translate('For coordination · Mobile No.:', lang)}{' '}
        <a
          href={sanitizeExternalUrl(WEDDING_CONFIG.coordinationPhones[0].href, ['tel:'])}
          className="text-[var(--gold-l)] font-semibold no-underline border-b border-[#B8893B]/55 whitespace-nowrap"
        >
          {WEDDING_CONFIG.coordinationPhones[0].display}
        </a>{' '}
        {translate('or', lang)}{' '}
        <a
          href={sanitizeExternalUrl(WEDDING_CONFIG.coordinationPhones[1].href, ['tel:'])}
          className="text-[var(--gold-l)] font-semibold no-underline border-b border-[#B8893B]/55 whitespace-nowrap"
        >
          {WEDDING_CONFIG.coordinationPhones[1].display}
        </a>
      </p>
    </footer>
  );
}
