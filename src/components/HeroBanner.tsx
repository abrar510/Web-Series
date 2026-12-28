import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, Info, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { TvShow } from '../types';
import { SmartImage } from './SmartImage';

interface HeroBannerProps {
  shows: TvShow[];
  onSelect: (slug: string) => void;
  onPlayTrailer?: (youtubeId: string) => void;
  autoPlayIntervalMs?: number;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  shows,
  onSelect,
  onPlayTrailer,
  autoPlayIntervalMs = 5000,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = shows.length;

  useEffect(() => {
    if (activeIndex >= count && count > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, count]);

  const goToNext = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  const goToPrev = useCallback(() => {
    if (count <= 1) return;
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  useEffect(() => {
    if (count <= 1 || isPaused) return;
    const timer = window.setInterval(goToNext, autoPlayIntervalMs);
    return () => window.clearInterval(timer);
  }, [count, isPaused, activeIndex, autoPlayIntervalMs, goToNext]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || count <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goToNext();
      else goToPrev();
    }
  };

  if (count === 0) return null;

  const currentShow = shows[activeIndex] || shows[0];

  return (
    <section
      className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3 sm:pt-5"
      aria-label="Featured series thumbnail slider"
    >
      {/* Main 16:9 Responsive Thumbnail Slider */}
      <div
        className="relative aspect-video w-full rounded-xl sm:rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800/80 shadow-2xl group/hero"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Crossfading 16:9 Slides */}
        {shows.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              onClick={() => onSelect(slide.slug)}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out cursor-pointer ${
                isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
              }`}
            >
              <SmartImage
                src={slide.backdrop_url}
                fallbackSrc={slide.poster_url}
                alt={slide.title}
                eager={idx === 0}
                className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                  isActive ? 'scale-[1.03]' : 'scale-100'
                }`}
                fallback={
                  <div className="w-full h-full bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900" />
                }
              />
            </div>
          );
        })}

        {/* Responsive Gradient Scrims */}
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/95 via-neutral-950/40 to-transparent pointer-events-none z-[1]" />
        <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-neutral-950/90 via-neutral-950/45 to-transparent w-3/4 pointer-events-none z-[1]" />

        {/* Slide Content Overlay */}
        <div className="relative h-full flex flex-col justify-end p-3.5 sm:p-6 md:p-8 lg:p-10 z-10 pointer-events-none">
          <div key={currentShow.id} className="max-w-xl lg:max-w-2xl space-y-1.5 sm:space-y-3 pointer-events-auto">
            {/* Metadata Bar */}
            <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs md:text-sm font-medium text-neutral-300 overflow-hidden">
              {currentShow.imdb_rating > 0 && (
                <>
                  <span className="flex items-center gap-1 font-mono font-semibold text-amber-400 shrink-0 whitespace-nowrap">
                    <Star className="w-3 h-3 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
                    <span>{currentShow.imdb_rating.toFixed(1)}</span>
                    <span className="hidden sm:inline">IMDb</span>
                  </span>
                  <span aria-hidden="true" className="text-neutral-500 shrink-0">·</span>
                </>
              )}
              <span className="shrink-0 whitespace-nowrap">{currentShow.release_year}</span>
              <span aria-hidden="true" className="text-neutral-500 shrink-0">·</span>
              <span className="shrink-0 whitespace-nowrap">
                {currentShow.seasons_count}{' '}
                {currentShow.seasons_count === 1 ? 'Season' : 'Seasons'}
              </span>
              {currentShow.status && (
                <>
                  <span aria-hidden="true" className="text-neutral-500 shrink-0">·</span>
                  <span className="text-rose-400 truncate whitespace-nowrap">{currentShow.status}</span>
                </>
              )}
            </div>

            {/* Title */}
            <h1 className="text-base sm:text-2xl md:text-4xl lg:text-5xl font-black tracking-tight text-white uppercase drop-shadow-md leading-tight line-clamp-1 sm:line-clamp-2">
              {currentShow.title}
            </h1>

            {/* Overview (hidden on compact mobile to preserve 16:9 thumbnail visibility) */}
            {currentShow.overview && (
              <p className="hidden sm:block text-xs md:text-sm lg:text-base text-neutral-300 line-clamp-2 lg:line-clamp-3 leading-relaxed drop-shadow">
                {currentShow.overview}
              </p>
            )}

            {/* Genres (tablet/desktop) */}
            {currentShow.genres && currentShow.genres.length > 0 && (
              <div className="hidden md:flex items-center gap-2 text-xs text-neutral-400">
                <span className="text-neutral-500">Genres:</span>
                <span className="truncate">{currentShow.genres.map((g) => g.name).join(' · ')}</span>
              </div>
            )}

            {/* Call to Actions */}
            <div className="flex items-center gap-2 sm:gap-3 pt-1 sm:pt-2">
              {currentShow.youtube_trailer_id && onPlayTrailer && (
                <button
                  type="button"
                  onClick={() => onPlayTrailer(currentShow.youtube_trailer_id!)}
                  className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-[11px] sm:text-sm transition-colors shadow-lg shadow-rose-900/30 cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3 h-3 sm:w-4 sm:h-4 fill-current" />
                  <span className="sm:hidden">Trailer</span>
                  <span className="hidden sm:inline">Watch Official Trailer</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => onSelect(currentShow.slug)}
                className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-1.5 sm:py-2.5 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700 font-semibold text-[11px] sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Info className="w-3 h-3 sm:w-4 sm:h-4" />
                <span className="sm:hidden">Details</span>
                <span className="hidden sm:inline">Series Details &amp; Episodes</span>
              </button>
            </div>
          </div>
        </div>

        {/* Previous / Next Controls */}
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous slide"
              className="hidden sm:flex absolute left-3 md:left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-white items-center justify-center opacity-0 group-hover/hero:opacity-100 focus:opacity-100 transition-all cursor-pointer backdrop-blur-sm"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next slide"
              className="hidden sm:flex absolute right-3 md:right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 md:w-10 md:h-10 rounded-full bg-black/50 hover:bg-black/80 border border-white/15 text-white items-center justify-center opacity-0 group-hover/hero:opacity-100 focus:opacity-100 transition-all cursor-pointer backdrop-blur-sm"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Subtle Slide Indicator Dots inside bottom right on desktop / bottom center on narrow mobile */}
            <div
              className="absolute bottom-2.5 sm:bottom-4 right-3 sm:right-6 z-20 flex items-center gap-1.5"
              role="tablist"
              aria-label="Featured series slides"
            >
              {shows.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}: ${slide.title}`}
                    onClick={() => setActiveIndex(idx)}
                    className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                      isActive
                        ? 'w-5 sm:w-7 bg-rose-600'
                        : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>

      {/* Responsive 16:9 Thumbnail Strip */}
      {count > 1 && (
        <div
          className="mt-2.5 sm:mt-3.5 flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar pb-1"
          aria-label="Slide thumbnails"
        >
          {shows.map((slide, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`thumb-${slide.id}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Preview ${slide.title}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative w-20 sm:w-28 md:w-32 lg:w-36 aspect-video rounded-lg overflow-hidden shrink-0 border transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 ${
                  isActive
                    ? 'border-rose-500 ring-1 ring-rose-500/70 opacity-100 scale-[1.02]'
                    : 'border-neutral-800 opacity-55 hover:opacity-90 hover:border-neutral-600'
                }`}
              >
                <SmartImage
                  src={slide.backdrop_url}
                  fallbackSrc={slide.poster_url}
                  alt={slide.title}
                  className="w-full h-full object-cover"
                  fallback={
                    <div className="w-full h-full bg-neutral-900 flex items-center justify-center text-[9px] text-neutral-400 px-1 truncate">
                      {slide.title}
                    </div>
                  }
                />
                {isActive && (
                  <div className="absolute inset-x-0 bottom-0 h-0.5 bg-rose-500" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
};
