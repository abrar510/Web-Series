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
    <div
      className="relative w-full h-[520px] sm:h-[600px] lg:h-[680px] overflow-hidden bg-neutral-950 group/hero"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Crossfading Background Backdrop Slides */}
      {shows.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'opacity-100 z-0' : 'opacity-0 pointer-events-none'
            }`}
          >
            <SmartImage
              src={slide.backdrop_url}
              fallbackSrc={slide.poster_url}
              alt={slide.title}
              eager={idx === 0}
              className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
              fallback={
                <div className="w-full h-full bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900" />
              }
            />
          </div>
        );
      })}

      {/* Cinematic Gradient Scrims */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/60 to-transparent z-[1]" />
      <div className="absolute inset-0 bg-gradient-to-r from-neutral-950 via-neutral-950/80 to-transparent w-full md:w-3/4 z-[1]" />

      {/* Content Container */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-end pb-16 sm:pb-20 z-10">
        <div key={currentShow.id} className="max-w-2xl space-y-4">
          {/* Metadata Bar */}
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-medium text-neutral-300">
            {currentShow.imdb_rating > 0 && (
              <>
                <span className="flex items-center gap-1 font-mono font-semibold text-amber-400">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span>{currentShow.imdb_rating.toFixed(1)} IMDb</span>
                </span>
                <span aria-hidden="true" className="text-neutral-500">·</span>
              </>
            )}
            <span>{currentShow.release_year}</span>
            <span aria-hidden="true" className="text-neutral-500">·</span>
            <span>
              {currentShow.seasons_count}{' '}
              {currentShow.seasons_count === 1 ? 'Season' : 'Seasons'}
            </span>
            {currentShow.status && (
              <>
                <span aria-hidden="true" className="text-neutral-500">·</span>
                <span className="text-rose-400">{currentShow.status}</span>
              </>
            )}
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white uppercase drop-shadow-md text-balance">
            {currentShow.title}
          </h1>

          {/* Overview text */}
          <p className="text-sm sm:text-base text-neutral-300 line-clamp-3 leading-relaxed drop-shadow">
            {currentShow.overview}
          </p>

          {/* Genres as clean editorial text */}
          {currentShow.genres && currentShow.genres.length > 0 && (
            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <span className="text-neutral-500">Genres:</span>
              <span>{currentShow.genres.map((g) => g.name).join(' · ')}</span>
            </div>
          )}

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-3 pt-3">
            {currentShow.youtube_trailer_id && onPlayTrailer && (
              <button
                type="button"
                onClick={() => onPlayTrailer(currentShow.youtube_trailer_id!)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm transition-colors shadow-lg shadow-rose-900/30 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Watch Official Trailer</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => onSelect(currentShow.slug)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900/90 hover:bg-neutral-800 text-white border border-neutral-700 font-semibold text-sm transition-colors cursor-pointer"
            >
              <Info className="w-4 h-4" />
              <span>Series Details &amp; Episodes</span>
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
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/75 border border-white/15 text-white items-center justify-center opacity-0 group-hover/hero:opacity-100 focus:opacity-100 transition-all cursor-pointer backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={goToNext}
            aria-label="Next slide"
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/45 hover:bg-black/75 border border-white/15 text-white items-center justify-center opacity-0 group-hover/hero:opacity-100 focus:opacity-100 transition-all cursor-pointer backdrop-blur-sm"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Bottom Slide Indicators */}
          <div
            className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2"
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
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-7 bg-rose-600'
                      : 'w-2 bg-white/35 hover:bg-white/60'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
