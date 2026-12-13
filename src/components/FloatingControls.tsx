import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { type Lang } from '../data/weddingData';
import { translate } from '../utils/weddingLogic';

interface FloatingControlsProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  hideLangSwitch: boolean;
  musicPlaying: boolean;
  musicMuted: boolean;
  onToggleMusic: () => void;
  onToggleMute: () => void;
  showMusicPlayer: boolean;
}

export function FloatingControls({
  lang,
  onChangeLang,
  hideLangSwitch,
  musicPlaying,
  musicMuted,
  onToggleMusic,
  onToggleMute,
  showMusicPlayer,
}: FloatingControlsProps) {
  return (
    <>
      {/* Top-Right Bilingual Language Switch (EN / हिं) */}
      <div
        data-lang-switch
        role="group"
        aria-label="Language / भाषा"
        className={`fixed top-3 right-3 z-[260] flex p-[3px] rounded-full bg-[#FBF7EE]/88 backdrop-blur-md border border-[#B8893B]/50 shadow-[0_8px_22px_-10px_rgba(60,30,10,0.45)] transition-opacity duration-300 ${
          hideLangSwitch ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
      >
        <button
          type="button"
          lang="en"
          aria-pressed={lang === 'en'}
          onClick={() => onChangeLang('en')}
          className={`min-w-[40px] h-[30px] px-2.5 rounded-full border-0 font-caps-royal text-[0.72rem] tracking-[0.08em] cursor-pointer transition-all ${
            lang === 'en'
              ? 'foil-bg text-[#2E1D07] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
              : 'bg-transparent text-[var(--gold-d)] hover:bg-[#E2C07A]/20'
          }`}
        >
          EN
        </button>
        <button
          type="button"
          lang="hi"
          aria-pressed={lang === 'hi'}
          onClick={() => onChangeLang('hi')}
          className={`min-w-[40px] h-[30px] px-2.5 rounded-full border-0 font-deva-royal text-[0.86rem] cursor-pointer transition-all ${
            lang === 'hi'
              ? 'foil-bg text-[#2E1D07] font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]'
              : 'bg-transparent text-[var(--gold-d)] hover:bg-[#E2C07A]/20'
          }`}
        >
          हिं
        </button>
      </div>

      {/* Ambient Raag Bhupali Synthesizer Toggle — top-left on mobile to keep bottom scroll cue clear, bottom-left on desktop */}
      {showMusicPlayer && !hideLangSwitch && (
        <div
          aria-label="Ambient music controls"
          className={`fixed top-3 left-3 md:top-auto md:left-6 md:bottom-6 z-[260] flex items-center gap-1.5 p-[3px] md:p-1.5 rounded-full bg-[#FFFCF3]/88 backdrop-blur-md border border-[#B8893B]/45 shadow-[0_10px_28px_-12px_rgba(70,40,10,0.48)] ${
            musicPlaying && !musicMuted ? 'eq-playing' : ''
          }`}
        >
          <button
            type="button"
            onClick={onToggleMusic}
            aria-pressed={musicPlaying}
            aria-label={musicPlaying ? 'Pause music' : 'Play music'}
            className="w-[30px] h-[30px] md:w-10 md:h-10 rounded-full border-0 foil-bg text-[#2E1D07] flex items-center justify-center cursor-pointer shrink-0"
          >
            {musicPlaying ? (
              <Pause className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current" aria-hidden="true" />
            ) : (
              <Play className="w-3.5 h-3.5 md:w-4 md:h-4 fill-current ml-0.5" aria-hidden="true" />
            )}
          </button>

          {musicPlaying && (
            <button
              type="button"
              onClick={onToggleMute}
              aria-pressed={musicMuted}
              aria-label={musicMuted ? 'Unmute music' : 'Mute music'}
              className="w-[30px] h-[30px] md:w-9 md:h-9 rounded-full border-0 bg-transparent text-[var(--gold-d)] hover:bg-[#E2C07A]/20 flex items-center justify-center cursor-pointer shrink-0"
            >
              {musicMuted ? (
                <VolumeX className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 md:w-4 md:h-4" aria-hidden="true" />
              )}
            </button>
          )}

          <div className="flex items-end gap-[2px] h-4 px-1" aria-hidden="true">
            <i className="eq-bar" />
            <i className="eq-bar" />
            <i className="eq-bar" />
            <i className="eq-bar" />
          </div>

          <span className="hidden sm:inline font-caps-royal text-[0.58rem] tracking-[0.26em] text-[var(--gold-d)] pr-3 whitespace-nowrap">
            {translate('Raag Bhupali', lang)}
          </span>
        </div>
      )}
    </>
  );
}
