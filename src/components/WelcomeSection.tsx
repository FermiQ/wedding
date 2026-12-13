import { useEffect, useRef, useState } from 'react';
import { IMAGES, WEDDING_CONFIG, type Lang } from '../data/weddingData';
import { translate } from '../utils/weddingLogic';
import { BotanicalBloomSvg } from './SacredSvgs';

interface WelcomeSectionProps {
  lang: Lang;
}

export function WelcomeSection({ lang }: WelcomeSectionProps) {
  const [drawn, setDrawn] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="welcome"
      ref={sectionRef}
      aria-labelledby="welcomeTitle"
      className="relative overflow-hidden py-[clamp(96px,13vw,160px)] text-center"
      style={{
        background:
          'radial-gradient(ellipse at 50% 0%, rgba(255,255,255,0.9), transparent 60%), radial-gradient(ellipse at 50% 100%, rgba(226,192,122,0.25), transparent 60%), linear-gradient(180deg, var(--ivory), #F5EBD6 50%, #F2E5CB)',
      }}
    >
      {/* Subtle Palace Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center opacity-[0.14] pointer-events-none"
        style={{
          backgroundImage: `url(${IMAGES.heroTemple})`,
          filter: 'sepia(0.3) saturate(0.75)',
        }}
      />

      {/* Jaali Lattice Mask */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage: 'var(--jaali)',
          backgroundSize: '90px',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 50%, transparent 30%, #000 82%)',
          maskImage: 'radial-gradient(ellipse at 50% 50%, transparent 30%, #000 82%)',
        }}
      />

      {/* Rotating Background Mandala */}
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(960px,135vw)] aspect-square opacity-[0.2] pointer-events-none"
      >
        <svg className="w-full h-full" style={{ animation: 'slowSpin 140s linear infinite' }}>
          <use href="#mandalaSym" />
        </svg>
      </div>

      {/* Four Corner Botanical Blooms */}
      <BotanicalBloomSvg className="absolute -left-7 top-10 w-[clamp(110px,16vw,230px)] opacity-75 md:opacity-90 pointer-events-none z-[1]" />
      <BotanicalBloomSvg className="absolute -right-7 top-24 w-[clamp(110px,16vw,230px)] -scale-x-100 opacity-75 md:opacity-90 pointer-events-none z-[1]" />
      <BotanicalBloomSvg className="absolute left-[3vw] bottom-8 w-[clamp(110px,15vw,220px)] opacity-70 md:opacity-85 pointer-events-none z-[1]" />
      <BotanicalBloomSvg className="absolute right-[3vw] bottom-14 w-[clamp(110px,15vw,220px)] -scale-x-100 opacity-70 md:opacity-85 pointer-events-none z-[1]" />

      {/* Foreground Content */}
      <div className="relative z-10 w-[min(1140px,90vw)] mx-auto">
        <div className="eyebrow-royal">{translate('Swagatam', lang)}</div>
        <h2 id="welcomeTitle" className="sr-only">
          {translate('Welcome', lang)}
        </h2>

        {/* Animated Calligraphic Welcome */}
        <svg
          className={`callig-svg w-[min(580px,88vw)] h-auto mx-auto mt-1 block overflow-visible ${
            drawn ? 'drawn' : ''
          }`}
          viewBox="0 0 700 210"
          aria-hidden="true"
        >
          <text x="350" y="158" textAnchor="middle">
            {translate('Welcome', lang)}
          </text>
        </svg>

        <div className="divider-royal" aria-hidden="true">
          ✦
        </div>

        {/* Divine Blessings Lead Copy */}
        <p className="font-serif-royal text-[clamp(1.2rem,2.1vw,1.58rem)] font-normal leading-[1.6] text-[#4A3828] max-w-[780px] mx-auto">
          {lang === 'hi' ? (
            <>
              <em>भगवान श्री गणेश</em> के दिव्य आशीर्वाद और <em>शिव-शक्ति</em> की अनंत कृपा से,
              हमारे परिवार आपको इस शुभ उत्सव में सहर्ष आमंत्रित करते हैं, जहाँ दो हृदय, दो परिवार और
              दो जीवन-यात्राएँ एक हो रही हैं।
            </>
          ) : (
            <>
              With the divine blessings of <em>Lord Ganesha</em> and the eternal grace of{' '}
              <em>Shiv &amp; Shakti</em>, our families joyfully invite you to share in the
              celebrations as two hearts, two families and two journeys become one.
            </>
          )}
        </p>

        {/* Frosted Parchment Family Invitation Card */}
        <div
          className="relative mx-auto mt-10 max-w-[840px] px-[clamp(20px,4vw,52px)] py-9 rounded-[26px] border border-[#B8893B]/35 shadow-[0_30px_60px_-40px_rgba(90,50,10,0.45)] backdrop-blur-sm"
          style={{
            background:
              'linear-gradient(160deg, rgba(255,253,247,0.82), rgba(250,241,222,0.62))',
          }}
        >
          <div
            aria-hidden="true"
            className="absolute inset-[8px] rounded-[20px] border border-[#B8893B]/20 pointer-events-none"
          />

          <div className="font-serif-royal font-medium text-[clamp(1.35rem,2.5vw,1.8rem)] text-[var(--ink)] leading-snug">
            {translate(WEDDING_CONFIG.hostName, lang)}
          </div>

          <p className="mt-3 mb-4 mx-auto max-w-[620px] font-serif-royal italic text-[1.12rem] text-[var(--muted)] leading-relaxed">
            {translate(
              'Would be honoured to have your blessings and gracious presence on the auspicious occasion of the wedding ceremonies of',
              lang
            )}
          </p>

          <div
            className={`text-[clamp(2.2rem,4.8vw,3.3rem)] leading-[1.15] text-[var(--gold-d)] ${
              lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
            }`}
          >
            {translate(WEDDING_CONFIG.brideFullName, lang)}
          </div>
          {WEDDING_CONFIG.brideParents && (
            <div className="mt-1 font-serif-royal italic text-[clamp(0.98rem,1.6vw,1.15rem)] text-[var(--muted)]">
              {translate(WEDDING_CONFIG.brideParents, lang)}
            </div>
          )}

          <div className="divider-royal my-3.5 text-lg" aria-hidden="true">
            ✦
          </div>

          <div
            className={`text-[clamp(2.2rem,4.8vw,3.3rem)] leading-[1.15] text-[var(--gold-d)] ${
              lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
            }`}
          >
            {translate(WEDDING_CONFIG.groomFullName, lang)}
          </div>
          {WEDDING_CONFIG.groomParents && (
            <div className="mt-1 font-serif-royal italic text-[clamp(0.98rem,1.6vw,1.15rem)] text-[var(--muted)]">
              {translate(WEDDING_CONFIG.groomParents, lang)}
            </div>
          )}

          <p className="mt-5 mb-0 font-serif-royal italic text-[clamp(1.12rem,1.9vw,1.32rem)] text-[var(--muted)]">
            {translate('request the pleasure of your company at their wedding', lang)}
          </p>
        </div>

        {/* Mughal Scalloped Arch Couple Portrait */}
        <div className="relative w-[min(390px,78vw)] aspect-[3/4] mx-auto mt-14">
          <div className="absolute inset-0 mughal-arch overflow-hidden bg-[var(--champ)]">
            <img
              src={IMAGES.coupleGarden}
              alt="Seema and Bhupesh laughing together in a garden"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-[50%_20%]"
            />
          </div>
          <svg
            className="absolute -inset-[14px] w-[calc(100%+28px)] h-[calc(100%+28px)] overflow-visible pointer-events-none"
            viewBox="0 0 100 133"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M2,131 V57 C2,31 25,20 38,15 C45,12 48,8 50,2 C52,8 55,12 62,15 C75,20 98,31 98,57 V131 Z"
              fill="none"
              stroke="url(#goldGrad)"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
