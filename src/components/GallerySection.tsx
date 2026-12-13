import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_PHOTOS, type Lang } from '../data/weddingData';
import { translate, wrapGalleryIndex } from '../utils/weddingLogic';

interface GallerySectionProps {
  lang: Lang;
  lightboxIndex: number | null;
  onOpenLightbox: (index: number) => void;
  onCloseLightbox: () => void;
  onChangeLightboxIndex: (index: number) => void;
}

export function GallerySection({
  lang,
  lightboxIndex,
  onOpenLightbox,
  onCloseLightbox,
  onChangeLightboxIndex,
}: GallerySectionProps) {
  const touchStartX = useRef<number | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 40);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseLightbox();
      if (e.key === 'ArrowRight') {
        onChangeLightboxIndex(wrapGalleryIndex(lightboxIndex, 1, GALLERY_PHOTOS.length));
      }
      if (e.key === 'ArrowLeft') {
        onChangeLightboxIndex(wrapGalleryIndex(lightboxIndex, -1, GALLERY_PHOTOS.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [lightboxIndex, onCloseLightbox, onChangeLightboxIndex]);

  const activePhoto = lightboxIndex !== null ? GALLERY_PHOTOS[lightboxIndex] : null;

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || lightboxIndex === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 50) {
      onChangeLightboxIndex(
        wrapGalleryIndex(lightboxIndex, dx < 0 ? 1 : -1, GALLERY_PHOTOS.length)
      );
    }
  };

  return (
    <>
      <section
        id="gallery"
        aria-labelledby="galTitle"
        className="relative overflow-hidden py-[clamp(96px,13vw,160px)]"
        style={{
          background:
            'radial-gradient(ellipse at 15% 10%, rgba(232,170,180,0.25), transparent 45%), radial-gradient(ellipse at 90% 80%, rgba(28,90,74,0.12), transparent 50%), linear-gradient(180deg, #F7EFE2, #F2E6D2)',
        }}
      >
        <div className="relative z-10 w-[min(1140px,90vw)] mx-auto">
          <div className="text-center mb-[clamp(48px,7vw,86px)]">
            <h2 id="galTitle" className="h-lg-royal text-[var(--ink)] m-0">
              {translate('The Gallery', lang)}
            </h2>
            <p className="mt-2 font-serif-royal italic text-[25.52px] text-[var(--muted)]">
              {translate('Moments, moods & muses', lang)}
            </p>
          </div>

          {/* Responsive Editorial Masonry Grid */}
          <div className="columns-2 lg:columns-3 gap-4 md:gap-6">
            {GALLERY_PHOTOS.map((photo, index) => (
              <figure key={photo.id} className="break-inside-avoid mb-4 md:mb-6">
                <button
                  type="button"
                  onClick={() => onOpenLightbox(index)}
                  aria-label={`Open image: ${translate(photo.title, lang)}`}
                  className="group relative block w-full p-0 border-0 rounded-[14px] overflow-hidden bg-[var(--champ)] shadow-[0_28px_48px_-28px_rgba(70,40,10,0.45)] cursor-pointer text-left transition-transform duration-500 hover:-translate-y-1"
                >
                  <div className={`w-full overflow-hidden ${photo.aspectClass}`}>
                    <img
                      src={photo.src}
                      alt={translate(photo.title, lang)}
                      loading="lazy"
                      draggable={false}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{ objectPosition: photo.objectPosition }}
                    />
                  </div>
                  <span
                    className="absolute inset-x-0 bottom-0 px-4 pt-10 pb-3.5 text-white font-serif-royal italic text-[1.15rem] opacity-90 md:opacity-0 md:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-400"
                    style={{
                      background: 'linear-gradient(0deg, rgba(25,14,6,0.78), transparent)',
                    }}
                  >
                    <small className="block font-caps-royal not-italic text-[0.58rem] tracking-[0.3em] text-[var(--gold-l)]">
                      {translate(photo.kicker, lang)}
                    </small>
                    {translate(photo.title, lang)}
                  </span>
                </button>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Fullscreen Lightbox Dialog */}
      {activePhoto && lightboxIndex !== null && (
        <div
          id="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="fixed inset-0 z-[160] grid place-items-center p-4"
        >
          <div
            onClick={onCloseLightbox}
            aria-hidden="true"
            className="absolute inset-0 bg-[#0E0904]/92 backdrop-blur-sm"
          />

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onCloseLightbox}
            aria-label="Close"
            className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full border border-[#E2C07A]/50 bg-black/25 text-[var(--gold-l)] flex items-center justify-center hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() =>
              onChangeLightboxIndex(wrapGalleryIndex(lightboxIndex, -1, GALLERY_PHOTOS.length))
            }
            aria-label="Previous image"
            className="absolute left-3 md:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#E2C07A]/50 bg-white/5 text-[var(--gold-l)] flex items-center justify-center hover:bg-white/15 cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>

          <figure className="relative z-10 m-0 max-w-[90vw] max-h-[86svh] flex flex-col items-center gap-3.5">
            <div className="relative">
              <img
                src={activePhoto.src}
                alt={translate(activePhoto.title, lang)}
                draggable={false}
                referrerPolicy="no-referrer"
                className="max-w-[90vw] max-h-[76svh] w-auto h-auto rounded-[10px] shadow-[0_40px_90px_rgba(0,0,0,0.65)]"
              />
              <div aria-hidden="true" className="absolute inset-0 z-10" />
            </div>
            <figcaption className="font-serif-royal italic text-[1.22rem] text-[var(--champ)] text-center">
              {translate(activePhoto.title, lang)}
              <span className="ml-3 font-caps-royal not-italic text-[0.65rem] tracking-[0.26em] text-[var(--gold-l)]/80 tabular-nums">
                {lightboxIndex + 1} / {GALLERY_PHOTOS.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={() =>
              onChangeLightboxIndex(wrapGalleryIndex(lightboxIndex, 1, GALLERY_PHOTOS.length))
            }
            aria-label="Next image"
            className="absolute right-3 md:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#E2C07A]/50 bg-white/5 text-[var(--gold-l)] flex items-center justify-center hover:bg-white/15 cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        </div>
      )}
    </>
  );
}
