import { useCallback, useEffect, useState } from 'react';
import { AmbientPetalsCanvas } from './components/AmbientPetalsCanvas';
import { CelebrationsSection } from './components/CelebrationsSection';
import { CountdownSection } from './components/CountdownSection';
import { FloatingControls } from './components/FloatingControls';
import { FooterSection } from './components/FooterSection';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { RoyalGate } from './components/RoyalGate';
import { SharedSvgDefs } from './components/SacredSvgs';
import { StorySection } from './components/StorySection';
import { VenueModal } from './components/VenueModal';
import { WelcomeSection } from './components/WelcomeSection';
import { type Lang } from './data/weddingData';
import { installContentProtection } from './utils/contentProtection';
import { raagMusic } from './utils/raagMusic';
import { resolveInitialLang, translate } from './utils/weddingLogic';

const LANG_STORAGE_KEY = 'shubh-vivah-lang';

function shouldSkipGate(): boolean {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
      return resolveInitialLang(stored, navigator.languages || [navigator.language]);
    } catch {
      return 'en';
    }
  });

  const [gateOpen, setGateOpen] = useState<boolean>(() => !shouldSkipGate());
  const [venueModalOpen, setVenueModalOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);

  // Sync document language and title
  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = translate('Bhupesh & Seema · Shubh Vivah · December 2026', lang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage restrictions
    }
  }, [lang]);

  // Enforce right-click, image-download, copy, and DevTools/inspect shortcut protections
  useEffect(() => {
    return installContentProtection();
  }, []);

  // Lock body scroll while entrance gate is covering screen
  useEffect(() => {
    if (gateOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [gateOpen]);

  const handleEnterGate = useCallback(() => {
    setGateOpen(false);
  }, []);

  const handleScrollToWelcome = useCallback(() => {
    document.getElementById('welcome')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleToggleMusic = useCallback(() => {
    const nowPlaying = raagMusic.toggle();
    setMusicPlaying(nowPlaying);
  }, []);

  const handleToggleMute = useCallback(() => {
    const nowMuted = raagMusic.toggleMute();
    setMusicMuted(nowMuted);
  }, []);

  const hasModalOpen = venueModalOpen || lightboxIndex !== null;

  return (
    <div className="min-h-screen bg-[var(--ivory)] text-[var(--ink)] relative">
      <SharedSvgDefs />

      <FloatingControls
        lang={lang}
        onChangeLang={setLang}
        hideLangSwitch={hasModalOpen}
        musicPlaying={musicPlaying}
        musicMuted={musicMuted}
        onToggleMusic={handleToggleMusic}
        onToggleMute={handleToggleMute}
        showMusicPlayer={!gateOpen}
      />

      <RoyalGate isOpen={gateOpen} onEnter={handleEnterGate} lang={lang} />

      {!gateOpen && <AmbientPetalsCanvas />}

      <main>
        <HeroSection lang={lang} onScrollToWelcome={handleScrollToWelcome} />
        <WelcomeSection lang={lang} />
        <StorySection lang={lang} />
        <CelebrationsSection lang={lang} onOpenVenue={() => setVenueModalOpen(true)} />
        <GallerySection
          lang={lang}
          lightboxIndex={lightboxIndex}
          onOpenLightbox={setLightboxIndex}
          onCloseLightbox={() => setLightboxIndex(null)}
          onChangeLightboxIndex={setLightboxIndex}
        />
        <CountdownSection lang={lang} />
      </main>

      <FooterSection lang={lang} />

      <VenueModal
        open={venueModalOpen}
        onClose={() => setVenueModalOpen(false)}
        lang={lang}
      />
    </div>
  );
}
