import { HI_TRANSLATIONS, type Lang } from '../data/weddingData';

export interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  progress: {
    d: number;
    h: number;
    m: number;
    s: number;
  };
  isComplete: boolean;
}

export function getCountdownParts(targetISO: string, nowMs: number): CountdownParts {
  const targetMs = new Date(targetISO).getTime();
  const diff = Math.max(0, targetMs - nowMs);
  const d = Math.floor(diff / 86_400_000);
  const h = Math.floor(diff / 3_600_000) % 24;
  const m = Math.floor(diff / 60_000) % 60;
  const s = Math.floor(diff / 1_000) % 60;

  return {
    days: String(d).padStart(2, '0'),
    hours: String(h).padStart(2, '0'),
    minutes: String(m).padStart(2, '0'),
    seconds: String(s).padStart(2, '0'),
    progress: {
      d: Math.min(d / 100, 1),
      h: h / 24,
      m: m / 60,
      s: s / 60,
    },
    isComplete: diff === 0,
  };
}

export function wrapGalleryIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export function resolveInitialLang(
  stored: string | null | undefined,
  browserLangs: readonly string[] = []
): Lang {
  if (stored === 'hi' || stored === 'en') {
    return stored;
  }
  const primary = (browserLangs[0] || '').toLowerCase();
  return primary.startsWith('hi') ? 'hi' : 'en';
}

const HI_TRANSLATIONS_LOWER: Record<string, string> = Object.fromEntries(
  Object.entries(HI_TRANSLATIONS).map(([key, value]) => [key.trim().toLowerCase(), value])
);

export function translate(text: string, lang: Lang): string {
  if (lang === 'en') return text;
  return HI_TRANSLATIONS[text] ?? HI_TRANSLATIONS_LOWER[text.trim().toLowerCase()] ?? text;
}
