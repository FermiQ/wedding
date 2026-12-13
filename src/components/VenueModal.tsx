import { useEffect, useRef } from 'react';
import { MapPin, Route, X } from 'lucide-react';
import { CELEBRATION_EVENT, type Lang } from '../data/weddingData';
import { sanitizeExternalUrl } from '../utils/contentProtection';
import { translate } from '../utils/weddingLogic';

interface VenueModalProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
}

export function VenueModal({ open, onClose, lang }: VenueModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      id="venueModal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="vmTitle"
      className="fixed inset-0 z-[150] grid place-items-center p-3 md:p-8"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className="absolute inset-0 bg-[#180E06]/65 backdrop-blur-md"
      />

      {/* Panel */}
      <div
        className="relative z-10 w-[min(1040px,100%)] max-h-[calc(100svh-24px)] overflow-auto rounded-[26px] border border-[#B8893B]/50 shadow-[0_60px_120px_-40px_rgba(0,0,0,0.65)] grid grid-cols-1 md:grid-cols-[1.02fr_1fr]"
        style={{
          background: 'var(--marble), linear-gradient(180deg, #FFFDF8, #F6EEDD)',
          backgroundSize: '900px, auto',
        }}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close venue details"
          className="absolute top-3.5 right-3.5 z-20 w-11 h-11 rounded-full border border-[#B8893B]/55 bg-[#FFFCF3]/90 backdrop-blur-sm flex items-center justify-center text-[var(--gold-d)] hover:bg-white cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>

        {/* Left Hero Artwork */}
        <div className="relative min-h-[240px] md:min-h-[420px] overflow-hidden">
          <img
            src={CELEBRATION_EVENT.image}
            alt={CELEBRATION_EVENT.venueName}
            draggable={false}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[50%_26%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, transparent 52%, rgba(20,12,6,0.62) 100%)',
            }}
          />
          <span className="absolute left-6 bottom-5 z-10 text-white font-caps-royal text-[0.66rem] tracking-[0.3em]">
            {translate(CELEBRATION_EVENT.venueName.toUpperCase(), lang)}
          </span>
        </div>

        {/* Right Body Content */}
        <div className="p-6 md:p-10 text-left">
          <span className="eyebrow-royal block">
            {translate(CELEBRATION_EVENT.modalEyebrow, lang)}
          </span>
          <h3
            id="vmTitle"
            className="mt-1.5 mb-1 font-serif-royal font-light text-[clamp(2rem,3.5vw,2.9rem)] leading-[1.08] text-[var(--ink)]"
          >
            {translate(CELEBRATION_EVENT.modalTitle, lang)}
          </h3>
          <div className="font-serif-royal italic text-[1.18rem] text-[var(--gold-d)]">
            {translate(CELEBRATION_EVENT.modalWhen, lang)}
          </div>
          <p className="mt-4 text-[#4A3828] leading-relaxed">
            {translate(CELEBRATION_EVENT.about, lang)}
          </p>

          <div className="mt-5">
            <a
              href={sanitizeExternalUrl(CELEBRATION_EVENT.mapUrl, ['https:'])}
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="btn-gold-royal"
            >
              {translate('OPEN IN GOOGLE MAPS ↗', lang)}
            </a>
          </div>

          <div className="grid gap-4 mt-6">
            <div className="grid grid-cols-[32px_1fr] gap-3 pt-4 border-t border-[#B8893B]/25">
              <MapPin className="w-5 h-5 text-[var(--gold)] mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="m-0 font-caps-royal text-[0.66rem] tracking-[0.3em] font-normal text-[var(--gold-d)]">
                  {translate('VENUE', lang)}
                </h4>
                <div className="mt-1 text-[0.98rem] text-[var(--ink)] leading-relaxed">
                  {translate(CELEBRATION_EVENT.address, lang)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-[32px_1fr] gap-3 pt-4 border-t border-[#B8893B]/25">
              <Route className="w-5 h-5 text-[var(--gold)] mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="m-0 font-caps-royal text-[0.66rem] tracking-[0.3em] font-normal text-[var(--gold-d)]">
                  {translate('DIRECTIONS', lang)}
                </h4>
                <div className="mt-1 text-[0.98rem] text-[var(--ink)] leading-relaxed">
                  {translate(CELEBRATION_EVENT.directions, lang)}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
