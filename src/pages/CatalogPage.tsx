import React, { useState, useEffect, useRef } from 'react';
import { TvShow, Genre } from '../types';
import { publicApi } from '../services/api';
import { ShowCard } from '../components/ShowCard';
import { OTT_PLATFORMS, normalizeOttPlatformId } from '../components/OttPlatformsBar';
import { Search, ChevronLeft, ChevronRight, X, AlertCircle } from 'lucide-react';

interface CatalogPageProps {
  onNavigate: (path: string) => void;
  initialSearch?: string;
  initialGenre?: string;
  initialPlatform?: string;
  initialSort?: string;
  initialTrending?: boolean;
}

export const CatalogPage: React.FC<CatalogPageProps> = ({
  onNavigate,
  initialSearch = '',
  initialGenre = '',
  initialPlatform = '',
  initialSort = 'newest',
  initialTrending = false,
}) => {
  const [shows, setShows] = useState<TvShow[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const normalizedInitialPlatform = normalizeOttPlatformId(initialPlatform);
  const [search, setSearch] = useState(initialSearch);
  const [selectedGenre, setSelectedGenre] = useState(initialGenre);
  const [selectedPlatform, setSelectedPlatform] = useState(normalizedInitialPlatform);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [selectedSort, setSelectedSort] = useState(initialSort);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);
  const prevInitialSearchRef = useRef(initialSearch);
  const prevInitialPlatformRef = useRef(normalizedInitialPlatform);

  const syncUrlParams = (next: {
    search?: string;
    genre?: string;
    platform?: string;
    sort?: string;
    trending?: boolean;
  }) => {
    const sp = new URLSearchParams();
    if (next.search?.trim()) sp.set('search', next.search.trim());
    if (next.genre) sp.set('genre', next.genre);
    if (next.platform) sp.set('platform', next.platform);
    if (next.sort && next.sort !== 'newest') sp.set('sort', next.sort);
    if (next.trending) sp.set('trending', 'true');
    const qs = sp.toString();
    window.history.replaceState({}, '', qs ? `/shows?${qs}` : '/shows');
  };

  useEffect(() => {
    publicApi.getGenres().then(setGenres).catch(console.error);
  }, []);

  useEffect(() => {
    setSelectedGenre(initialGenre);
  }, [initialGenre]);

  useEffect(() => {
    setSelectedSort(initialSort);
  }, [initialSort]);

  const fetchShows = async (searchOverride?: string, platformOverride?: string) => {
    setLoading(true);
    setError(null);
    const activeSearch = searchOverride !== undefined ? searchOverride : search;
    const activePlatform = platformOverride !== undefined ? platformOverride : selectedPlatform;
    try {
      const res = await publicApi.getShows({
        page,
        limit: 18,
        search: activeSearch.trim() || undefined,
        genre: selectedGenre || undefined,
        platform: activePlatform || undefined,
        status: selectedStatus || undefined,
        sort: selectedSort,
        trending: initialTrending || undefined,
      });
      setShows(res?.shows || []);
      setTotal(res?.total || 0);
      setTotalPages(res?.totalPages || 1);
    } catch (err: any) {
      setError(err?.message || 'Failed to load catalog');
      setShows([]);
      setTotal(0);
      setTotalPages(1);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const initialSearchChanged = prevInitialSearchRef.current !== initialSearch;
    const initialPlatformChanged = prevInitialPlatformRef.current !== normalizedInitialPlatform;
    if (initialSearchChanged || initialPlatformChanged) {
      prevInitialSearchRef.current = initialSearch;
      prevInitialPlatformRef.current = normalizedInitialPlatform;
      if (initialSearchChanged) setSearch(initialSearch);
      if (initialPlatformChanged) setSelectedPlatform(normalizedInitialPlatform);
      setPage(1);
      fetchShows(
        initialSearchChanged ? initialSearch : undefined,
        initialPlatformChanged ? normalizedInitialPlatform : undefined
      );
      return;
    }
    fetchShows();
  }, [page, selectedGenre, selectedPlatform, selectedStatus, selectedSort, initialTrending, initialSearch, normalizedInitialPlatform]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    syncUrlParams({
      search,
      genre: selectedGenre,
      platform: selectedPlatform,
      sort: selectedSort,
      trending: initialTrending,
    });
    fetchShows();
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedGenre('');
    setSelectedPlatform('');
    setSelectedStatus('');
    setSelectedSort('newest');
    setPage(1);
    window.history.replaceState({}, '', '/shows');
  };

  const hasActiveFilters = Boolean(search || selectedGenre || selectedPlatform || selectedStatus || selectedSort !== 'newest');
  const activePlatformObj = selectedPlatform
    ? OTT_PLATFORMS.find((p) => p.id === selectedPlatform)
    : undefined;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-2">
          {activePlatformObj ? `${activePlatformObj.name} TV Shows` : 'TV Shows Catalog'}
        </h1>
        <p className="text-sm text-neutral-400">
          {activePlatformObj
            ? `Showing published series available on ${activePlatformObj.name}.`
            : 'Browse complete television series, multi-season guides, and verified episode details.'}
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-neutral-900/60 border border-neutral-800 rounded-xl p-4 mb-8 space-y-4">
        <form onSubmit={handleSearchSubmit} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by series title, cast member, or synopsis..."
              className="w-full bg-neutral-950 border border-neutral-800 rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none focus:border-rose-500 transition-colors"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-neutral-800/80">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-500 font-medium">Genre:</span>
              <select
                value={selectedGenre}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedGenre(val);
                  setPage(1);
                  syncUrlParams({
                    search,
                    genre: val,
                    platform: selectedPlatform,
                    sort: selectedSort,
                    trending: initialTrending,
                  });
                }}
                className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="">All Genres</option>
                {genres.map((g) => (
                  <option key={g.id} value={g.slug}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-500 font-medium">Platform:</span>
              <select
                value={selectedPlatform}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedPlatform(val);
                  setPage(1);
                  syncUrlParams({
                    search,
                    genre: selectedGenre,
                    platform: val,
                    sort: selectedSort,
                    trending: initialTrending,
                  });
                }}
                className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="">All Platforms</option>
                {OTT_PLATFORMS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-500 font-medium">Status:</span>
              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  setPage(1);
                }}
                className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="">All Statuses</option>
                <option value="Ongoing">Ongoing</option>
                <option value="Completed">Completed</option>
                <option value="Upcoming">Upcoming</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-500 font-medium">Sort:</span>
              <select
                value={selectedSort}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedSort(val);
                  setPage(1);
                  syncUrlParams({
                    search,
                    genre: selectedGenre,
                    platform: selectedPlatform,
                    sort: val,
                    trending: initialTrending,
                  });
                }}
                className="bg-neutral-950 border border-neutral-800 text-neutral-200 text-xs rounded-md px-3 py-1.5 focus:outline-none focus:border-rose-500 cursor-pointer"
              >
                <option value="newest">Newest Added</option>
                <option value="rating">Highest IMDb Rating</option>
                <option value="popular">Most Popular</option>
                <option value="year">Release Year</option>
                <option value="title">Title (A-Z)</option>
              </select>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>Clear filters</span>
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-6 p-4 rounded-xl bg-rose-950/60 border border-rose-800 text-xs text-rose-200 flex items-center gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-400 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-neutral-400 mb-6">
        <span>
          Showing <strong className="text-neutral-200 font-mono">{shows.length}</strong> of{' '}
          <strong className="text-neutral-200 font-mono">{total}</strong> series
        </span>
        {totalPages > 1 && (
          <span>
            Page <strong className="text-neutral-200 font-mono">{page}</strong> of{' '}
            <strong className="text-neutral-200 font-mono">{totalPages}</strong>
          </span>
        )}
      </div>

      {loading ? (
        <div className="min-h-[40vh] flex flex-col items-center justify-center space-y-3">
          <div className="w-7 h-7 border-2 border-rose-600 border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-neutral-500">Searching database...</p>
        </div>
      ) : shows.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 sm:gap-6">
          {shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              onSelect={(slug) => onNavigate(`/tv-show/${slug}`)}
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center rounded-xl bg-neutral-900/30 border border-neutral-800">
          <p className="text-sm text-neutral-400 mb-3">
            {activePlatformObj
              ? `No published TV shows are assigned to ${activePlatformObj.name} yet.`
              : 'No published TV shows match your current query.'}
          </p>
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-xs font-semibold text-rose-500 hover:text-rose-400 bg-neutral-900 rounded-lg border border-neutral-800 cursor-pointer"
            >
              Reset All Filters
            </button>
          )}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-12 flex items-center justify-center gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed text-neutral-300 border border-neutral-800 cursor-pointer"
            aria-label="Previous page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
            .map((p, idx, arr) => {
              const prev = arr[idx - 1];
              return (
                <React.Fragment key={p}>
                  {prev && p - prev > 1 && (
                    <span className="px-2 text-neutral-600 text-xs font-mono">...</span>
                  )}
                  <button
                    onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold transition-colors cursor-pointer ${
                      page === p
                        ? 'bg-rose-600 text-white'
                        : 'bg-neutral-900 text-neutral-400 hover:bg-neutral-800 hover:text-white border border-neutral-800'
                    }`}
                  >
                    {p}
                  </button>
                </React.Fragment>
              );
            })}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 disabled:opacity-30 disabled:cursor-not-allowed text-neutral-300 border border-neutral-800 cursor-pointer"
            aria-label="Next page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
