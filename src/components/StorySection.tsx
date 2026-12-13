import { useState } from 'react';
import { STORY_CHAPTERS, type Lang } from '../data/weddingData';
import { translate } from '../utils/weddingLogic';
import { NightSkyCanvas } from './NightSkyCanvas';

interface StorySectionProps {
  lang: Lang;
}

export function StorySection({ lang }: StorySectionProps) {
  const [flippedMap, setFlippedMap] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="story"
      aria-labelledby="storyTitle"
      className="relative overflow-hidden py-[clamp(96px,13vw,160px)] text-[var(--champ)]"
      style={{
        background: 'radial-gradient(ellipse at 75% 8%, #28385E 0%, #121A33 42%, #070B18 100%)',
      }}
    >
      <NightSkyCanvas dense />

      {/* Subtle Jaali Overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.12] pointer-events-none"
        style={{ backgroundImage: 'var(--jaali)', backgroundSize: '72px' }}
      />

      {/* Luminous Midnight Mist */}
      <div
        aria-hidden="true"
        className="absolute -left-[20%] -right-[20%] top-[6%] h-[58%] pointer-events-none blur-[10px]"
        style={{
          background:
            'radial-gradient(ellipse at 30% 50%, rgba(255,245,225,0.10), transparent 60%), radial-gradient(ellipse at 75% 60%, rgba(255,245,225,0.08), transparent 55%)',
          animation: 'fogDrift 26s linear infinite alternate',
        }}
      />

      <div className="relative z-10 w-[min(1140px,90vw)] mx-auto">
        <div className="text-center mb-[clamp(48px,7vw,86px)]">
          <h2 id="storyTitle" className="h-lg-royal text-[#F7EBD0] m-0">
            {translate('Our Story', lang)}
          </h2>
          <p className="mt-2 font-serif-royal italic text-[1.22rem] text-[#F1E3C6]/75">
            {translate('Written in the stars, told in four chapters', lang)}
          </p>
        </div>

        <div className="relative max-w-[1040px] mx-auto">
          {/* Golden Center Spine (desktop) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2"
            style={{
              background:
                'linear-gradient(180deg, transparent, rgba(226,192,122,0.7) 8%, rgba(226,192,122,0.7) 92%, transparent)',
            }}
          />

          <div className="flex flex-col gap-[clamp(56px,8vw,110px)]">
            {STORY_CHAPTERS.map((chapter, idx) => {
              const isFlipped = !!flippedMap[chapter.id];
              const isOdd = idx % 2 === 0; // Matches :nth-child(odd) visual alternation

              return (
                <article
                  key={chapter.id}
                  className="relative grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-[clamp(40px,7vw,110px)] items-center"
                >
                  {/* Diamond Node on Spine */}
                  <span
                    aria-hidden="true"
                    className="hidden md:block absolute left-1/2 top-1/2 w-[14px] h-[14px] -translate-x-1/2 -translate-y-1/2 rotate-45 border border-[var(--gold-l)] bg-[#101833]"
                    style={{
                      boxShadow:
                        '0 0 0 6px rgba(16,24,51,0.9), 0 0 22px rgba(226,192,122,0.55)',
                    }}
                  />

                  {/* Frosted Glass Narrative Card */}
                  <div
                    className={`relative p-[clamp(24px,3.4vw,42px)] rounded-[22px] border border-[#E2C07A]/28 backdrop-blur-md shadow-[0_30px_60px_-30px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.15)] ${
                      isOdd ? 'md:order-2' : 'md:order-1'
                    }`}
                    style={{
                      background:
                        'linear-gradient(140deg, rgba(160,180,255,0.13), rgba(255,255,255,0.03))',
                    }}
                  >
                    <span className="font-caps-royal text-[0.72rem] tracking-[0.38em] text-[var(--gold-l)]">
                      {translate(chapter.num, lang)}
                    </span>
                    <h3 className="mt-2 mb-3 font-serif-royal font-normal text-[clamp(1.75rem,3vw,2.45rem)] leading-[1.15] text-[#FBF1DA]">
                      {translate(chapter.title, lang)}
                    </h3>
                    <p className="m-0 text-[#F1E3C6]/85 leading-relaxed">
                      {translate(chapter.description, lang)}
                    </p>
                  </div>

                  {/* Interactive 3D Arched Photo Flip Card */}
                  <div className={isOdd ? 'md:order-1' : 'md:order-2'}>
                    <button
                      type="button"
                      onClick={() => toggleFlip(chapter.id)}
                      aria-pressed={isFlipped}
                      aria-label={`Photo card for ${chapter.title}, flip for a quote`}
                      className={`flip-card block w-full max-w-[380px] aspect-[4/5] mx-auto bg-transparent border-0 p-0 cursor-pointer text-left ${
                        isFlipped ? 'flipped' : ''
                      }`}
                    >
                      <div className="flip-inner">
                        {/* Front Photo Face */}
                        <div className="flip-face">
                          <img
                            src={chapter.image}
                            alt={chapter.imageAlt}
                            loading="lazy"
                            draggable={false}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                            style={{ objectPosition: chapter.objectPosition }}
                          />
                          <span
                            aria-hidden="true"
                            className="md:hidden absolute left-1/2 bottom-4 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#140C06]/55 backdrop-blur-sm border border-[#FFECBE]/45 text-white font-caps-royal text-[0.58rem] tracking-[0.26em] whitespace-nowrap"
                          >
                            ↻ {translate('TAP TO FLIP', lang)}
                          </span>
                        </div>

                        {/* Back Burgundy Quote Face */}
                        <div className="flip-face back grid place-items-center text-center p-8 text-[var(--champ)]">
                          <div className="relative z-10 px-3">
                            <blockquote className="m-0 font-serif-royal italic text-[1.42rem] leading-[1.45]">
                              &ldquo;{translate(chapter.quote, lang)}&rdquo;
                            </blockquote>
                            <span
                              className={`block mt-3 text-[2.2rem] text-[var(--gold-l)] leading-tight ${
                                lang === 'hi' ? 'font-deva-royal' : 'font-script-royal'
                              }`}
                            >
                              {translate(chapter.scriptWord, lang)}
                            </span>
                          </div>
                          <span
                            aria-hidden="true"
                            className="md:hidden absolute left-1/2 bottom-5 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-sm border border-[#FFECBE]/40 text-white font-caps-royal text-[0.58rem] tracking-[0.26em] whitespace-nowrap"
                          >
                            ↻ {translate('TAP TO FLIP BACK', lang)}
                          </span>
                        </div>
                      </div>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
