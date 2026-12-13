import { useEffect, useState } from 'react';
import { type Lang } from '../data/weddingData';
import { translate } from '../utils/weddingLogic';
import { NightSkyCanvas } from './NightSkyCanvas';
import { BabaMohanRamMedallion, GaneshaMedallion, RoyalMonogram } from './SacredSvgs';

interface RoyalGateProps {
  isOpen: boolean;
  onEnter: () => void;
  lang: Lang;
}

export function RoyalGate({ isOpen, onEnter, lang }: RoyalGateProps) {
  const [ready, setReady] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const t = window.setTimeout(() => setReady(true), 350);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleEnterClick = () => {
    if (exiting) return;
    setExiting(true);
    window.setTimeout(() => {
      onEnter();
    }, 550);
  };

  return (
    <div
      id="loader"
      role="dialog"
      aria-modal="true"
      aria-label="Welcome - tap to enter"
      className={`fixed inset-0 z-[200] flex items-center justify-center transition-opacity duration-700 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        background: 'radial-gradient(ellipse at 70% 12%, #28385E 0%, #121A33 40%, #070B18 100%)',
      }}
    >
      <div className="royal-moon" aria-hidden="true" />
      <NightSkyCanvas />

      <div
        className={`relative z-10 w-[min(92vw,520px)] text-center transition-all duration-700 ${
          exiting ? 'scale-110 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        <div
          aria-hidden="true"
          className="absolute -inset-12 -z-10 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse, rgba(20,6,14,0.6), transparent 68%)',
          }}
        />

        <div className="flex justify-center items-end gap-4 mb-2">
          <GaneshaMedallion className="w-[78px] h-[78px]" />
          <BabaMohanRamMedallion className="w-[78px] h-[78px]" />
        </div>

        <div className="font-deva-royal text-[1.08rem] text-[var(--gold-l)] tracking-[0.05em] leading-relaxed">
          ॥ श्री गणेशाय नमः ॥
          <br />
          ॥ श्री जम्भेश्वराय नमः ॥
        </div>

        <button
          type="button"
          onClick={handleEnterClick}
          aria-label="Enter the wedding invitation"
          className={`relative grid place-items-center w-[clamp(200px,52vw,270px)] aspect-square mx-auto my-6 rounded-full border-0 p-0 cursor-pointer foil-bg transition-all duration-500 hover:scale-[1.04] ${
            ready ? 'opacity-100' : 'opacity-80'
          }`}
          style={{
            animation: 'foilShift 7s linear infinite, sealPulse 2.6s ease-in-out infinite',
          }}
        >
          <svg
            aria-hidden="true"
            className="absolute -inset-[22px] w-[calc(100%+44px)] h-[calc(100%+44px)] opacity-80 pointer-events-none"
            style={{ animation: 'slowSpin 40s linear infinite' }}
          >
            <use href="#mandalaSym" />
          </svg>
          <span
            aria-hidden="true"
            className="absolute inset-[11px] rounded-full"
            style={{
              background: 'radial-gradient(circle at 40% 35%, #FFFDF6, #F6EBD3 70%, #E8D3A8)',
              boxShadow:
                'inset 0 0 0 1px rgba(126,90,28,0.5), inset 0 4px 14px rgba(126,90,28,0.25)',
            }}
          >
            <span className="absolute inset-[8px] rounded-full border border-dashed border-[#b8893b]/60" />
          </span>
          <RoyalMonogram className="relative z-10 w-[62%] h-[62%] drop-shadow-[0_2px_4px_rgba(80,20,30,0.28)]" />
        </button>

        <div
          className={`text-[clamp(2rem,6vw,2.8rem)] text-[var(--gold-l)] leading-tight ${
            lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
          }`}
        >
          {translate('Bhupesh & Seema', lang)}
        </div>

        <div
          className="mt-2.5 font-caps-royal text-[0.7rem] tracking-[0.42em] text-[#FBEFD6]"
          style={{ textShadow: '0 1px 8px rgba(0,0,0,0.9), 0 0 2px rgba(0,0,0,0.8)' }}
        >
          {translate(ready ? 'TAP THE SEAL TO ENTER' : 'OPENING THE GATES…', lang)}
        </div>
      </div>
    </div>
  );
}
