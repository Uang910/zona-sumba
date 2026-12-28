'use client';

import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  SlidersHorizontal,
  RotateCcw,
  Search,
  Compass,
  X,
  History,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { tourPackages, type PackageCategory, type TripType } from '@/data/packages';
import { PackageCard } from '@/components/PackageCard';
import { Breadcrumbs } from '@/components/Breadcrumbs';

type PriceRangeKey = 'all' | 'under700k' | 'mid' | 'above2m';
type DurationKey = 'all' | 'half' | '1' | '3' | '4' | '5' | '7' | 'one' | 'multi';
type RegionKey = 'all' | 'Sumba Timur' | 'Sumba Barat' | 'Sumba Barat Daya' | 'Seluruh Sumba';

const REGIONS: RegionKey[] = [
  'all',
  'Sumba Timur',
  'Sumba Barat',
  'Sumba Barat Daya',
  'Seluruh Sumba',
];

const DURATIONS: DurationKey[] = ['all', 'half', '1', '3', '4', '5', '7', 'one', 'multi'];

const CATEGORIES: ('all' | PackageCategory)[] = [
  'all',
  'waterfall',
  'savanna',
  'beach',
  'culture',
  'service',
];

const TRIP_TYPES: ('all' | TripType)[] = [
  'all',
  'open-trip',
  'private-tour',
  'group',
  'per-person',
  'local-guide',
  'photographer',
];

export function ExploreClient() {
  const searchParams = useSearchParams();
  const { lang, t, recentSearches, addRecentSearch } = useApp();

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'all' | PackageCategory>('all');
  const [tripType, setTripType] = useState<'all' | TripType>('all');
  const [region, setRegion] = useState<RegionKey>('all');
  const [priceRange, setPriceRange] = useState<PriceRangeKey>('all');
  const [duration, setDuration] = useState<DurationKey>('all');

  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('category');
    const typeParam = searchParams.get('type') as TripType | null;
    const destParam = (searchParams.get('destination') ?? searchParams.get('region')) as RegionKey | null;
    const durParam = searchParams.get('duration') as DurationKey | null;

    if (qParam !== null) {
      setQuery(qParam);
      if (qParam.trim()) addRecentSearch(qParam.trim());
    }
    if (catParam && CATEGORIES.includes(catParam as PackageCategory)) {
      setCategory(catParam as PackageCategory);
    } else if (catParam && TRIP_TYPES.includes(catParam as TripType)) {
      setTripType(catParam as TripType);
    }
    if (typeParam && TRIP_TYPES.includes(typeParam)) setTripType(typeParam);
    if (destParam && REGIONS.includes(destParam)) setRegion(destParam);
    if (durParam && DURATIONS.includes(durParam)) setDuration(durParam);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const filteredPackages = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return tourPackages.filter((pkg) => {
      if (category !== 'all' && pkg.category !== category) return false;
      if (tripType !== 'all' && !pkg.tripTypes.includes(tripType)) return false;
      if (region !== 'all' && pkg.region !== region) return false;

      if (priceRange === 'under700k' && pkg.priceIdr >= 700000) return false;
      if (priceRange === 'mid' && (pkg.priceIdr < 700000 || pkg.priceIdr > 2000000)) return false;
      if (priceRange === 'above2m' && pkg.priceIdr <= 2000000) return false;

      const isHalfDay = pkg.durationLabel.id.toLowerCase().includes('half');
      if (duration === 'half' && !isHalfDay) return false;
      if ((duration === 'one' || duration === '1') && (pkg.durationDays !== 1 || isHalfDay))
        return false;
      if (duration === '3' && pkg.durationDays !== 3) return false;
      if (duration === '4' && pkg.durationDays !== 4) return false;
      if (duration === '5' && pkg.durationDays !== 5) return false;
      if (duration === '7' && pkg.durationDays !== 7) return false;
      if (duration === 'multi' && pkg.durationDays < 2) return false;

      if (normalizedQuery) {
        const haystack = [
          pkg.title.id,
          pkg.title.en,
          pkg.subtitle.id,
          pkg.subtitle.en,
          pkg.location.id,
          pkg.location.en,
          pkg.region,
          pkg.category,
          ...pkg.tripTypes,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }

      return true;
    });
  }, [query, category, tripType, region, priceRange, duration]);

  const getRegionLabel = (r: RegionKey) => {
    if (r === 'all') return lang === 'id' ? 'Semua Wilayah' : 'All Destinations';
    if (r === 'Seluruh Sumba') return 'Sumba Overland';
    return r;
  };

  const getDurationLabel = (d: DurationKey) => {
    if (d === 'all') return t.explorePage.duration.all;
    if (d === 'half') return lang === 'id' ? 'Half Day (4–5 Jam)' : 'Half Day (4–5 Hours)';
    if (d === '1' || d === 'one') return lang === 'id' ? '1 Hari' : '1 Day';
    if (d === '3') return lang === 'id' ? '3 Hari 2 Malam' : '3 Days 2 Nights';
    if (d === '4') return lang === 'id' ? '4 Hari 3 Malam' : '4 Days 3 Nights';
    if (d === '5') return lang === 'id' ? '5 Hari 4 Malam' : '5 Days 4 Nights';
    if (d === '7') return lang === 'id' ? '7 Hari 6 Malam' : '7 Days 6 Nights';
    return t.explorePage.duration.multi;
  };

  // Build Active Filter Chips dynamically
  const activeFilterChips = useMemo(() => {
    const chips: { key: string; label: string; onRemove: () => void }[] = [];
    if (query.trim()) {
      chips.push({
        key: 'query',
        label: `"${query.trim()}"`,
        onRemove: () => setQuery(''),
      });
    }
    if (category !== 'all') {
      chips.push({
        key: 'category',
        label: t.explorePage.categories[category],
        onRemove: () => setCategory('all'),
      });
    }
    if (tripType !== 'all') {
      chips.push({
        key: 'tripType',
        label: t.explorePage.tripTypes[tripType],
        onRemove: () => setTripType('all'),
      });
    }
    if (region !== 'all') {
      chips.push({
        key: 'region',
        label: getRegionLabel(region),
        onRemove: () => setRegion('all'),
      });
    }
    if (priceRange !== 'all') {
      chips.push({
        key: 'priceRange',
        label: t.explorePage.priceRange[priceRange],
        onRemove: () => setPriceRange('all'),
      });
    }
    if (duration !== 'all') {
      chips.push({
        key: 'duration',
        label: getDurationLabel(duration),
        onRemove: () => setDuration('all'),
      });
    }
    return chips;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, category, tripType, region, priceRange, duration, t, lang]);

  const resetFilters = () => {
    setQuery('');
    setCategory('all');
    setTripType('all');
    setRegion('all');
    setPriceRange('all');
    setDuration('all');
  };

  const suggestedAlternatives = useMemo(
    () => tourPackages.filter((p) => p.isPopular).slice(0, 3),
    []
  );

  return (
    <div className="space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.explore }]} />

      {/* Header & Filters Banner */}
      <section className="surface-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
              <Compass className="h-3.5 w-3.5" />
              Sumba Catalog
            </span>
            <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
              {t.explorePage.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
              {t.explorePage.subtitle}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (query.trim()) addRecentSearch(query.trim());
            }}
            className="w-full space-y-2 lg:w-80"
          >
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400 dark:text-sand-300/60" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full rounded-full border border-sand-200 bg-white py-2.5 pl-10 pr-4 text-xs text-ink-900 shadow-sm placeholder:text-ink-400 focus:border-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500/20 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100 dark:placeholder:text-sand-300/60"
              />
            </div>

            {recentSearches.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <History className="h-3 w-3 shrink-0 text-ink-400 dark:text-sand-300/60" />
                {recentSearches.slice(0, 4).map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-full bg-sand-100 px-2.5 py-0.5 text-[10.5px] font-semibold text-ink-600 transition hover:bg-teal-50 hover:text-teal-700 dark:bg-[#1B2C30] dark:text-sand-300 dark:hover:bg-teal-900/50 dark:hover:text-teal-200"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </form>
        </div>

        {/* Category Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                aria-pressed={active}
                className={`min-h-[38px] rounded-full px-4 py-2 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                  active
                    ? 'bg-teal-600 text-white shadow-teal dark:bg-teal-500'
                    : 'border border-sand-200 bg-white text-ink-700 hover:border-teal-300 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500 dark:hover:text-teal-300'
                }`}
              >
                {t.explorePage.categories[cat]}
              </button>
            );
          })}
        </div>

        {/* Secondary Filters Row: Trip Type, Region/Destination, Price Range, Duration */}
        <div className="mt-5 grid gap-3 border-t border-sand-200/80 pt-5 dark:border-teal-900/60 sm:grid-cols-2 lg:grid-cols-5">
          {/* Trip Style */}
          <div>
            <label
              htmlFor="filter-trip-type"
              className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70"
            >
              <SlidersHorizontal className="h-3 w-3 text-teal-600 dark:text-teal-400" />
              {lang === 'id' ? 'Kategori Trip' : 'Trip Category'}
            </label>
            <select
              id="filter-trip-type"
              value={tripType}
              onChange={(e) => setTripType(e.target.value as 'all' | TripType)}
              className="w-full rounded-2xl border border-sand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-900 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100"
            >
              {TRIP_TYPES.map((tt) => (
                <option key={tt} value={tt}>
                  {t.explorePage.tripTypes[tt]}
                </option>
              ))}
            </select>
          </div>

          {/* Region / Destination */}
          <div>
            <label
              htmlFor="filter-region"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70"
            >
              {lang === 'id' ? 'Wilayah / Destinasi' : 'Region / Destination'}
            </label>
            <select
              id="filter-region"
              value={region}
              onChange={(e) => setRegion(e.target.value as RegionKey)}
              className="w-full rounded-2xl border border-sand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-900 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100"
            >
              {REGIONS.map((r) => (
                <option key={r} value={r}>
                  {getRegionLabel(r)}
                </option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div>
            <label
              htmlFor="filter-price"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70"
            >
              {t.explorePage.priceRange.label}
            </label>
            <select
              id="filter-price"
              value={priceRange}
              onChange={(e) => setPriceRange(e.target.value as PriceRangeKey)}
              className="w-full rounded-2xl border border-sand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-900 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100"
            >
              <option value="all">{t.explorePage.priceRange.all}</option>
              <option value="under700k">{t.explorePage.priceRange.under700k}</option>
              <option value="mid">{t.explorePage.priceRange.mid}</option>
              <option value="above2m">{t.explorePage.priceRange.above2m}</option>
            </select>
          </div>

          {/* Duration */}
          <div>
            <label
              htmlFor="filter-duration"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70"
            >
              {t.explorePage.duration.label}
            </label>
            <select
              id="filter-duration"
              value={duration}
              onChange={(e) => setDuration(e.target.value as DurationKey)}
              className="w-full rounded-2xl border border-sand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-900 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100"
            >
              <option value="all">{t.explorePage.duration.all}</option>
              <option value="half">{getDurationLabel('half')}</option>
              <option value="1">{getDurationLabel('1')}</option>
              <option value="3">{getDurationLabel('3')}</option>
              <option value="4">{getDurationLabel('4')}</option>
              <option value="5">{getDurationLabel('5')}</option>
              <option value="7">{getDurationLabel('7')}</option>
              <option value="multi">{t.explorePage.duration.multi}</option>
            </select>
          </div>

          {/* Count */}
          <div className="flex items-end justify-between gap-2">
            <div className="text-xs text-ink-500 dark:text-sand-300/80">
              {t.explorePage.showing}{' '}
              <strong className="text-ink-900 dark:text-sand-50">{filteredPackages.length}</strong>{' '}
              {t.explorePage.results}
            </div>
          </div>
        </div>

        {/* ACTIVE FILTER CHIPS BAR (Removable 1-by-1 + Reset All) */}
        {activeFilterChips.length > 0 && (
          <div
            aria-label={t.v12.ux.activeFilters}
            className="mt-4 flex flex-wrap items-center gap-2 border-t border-sand-200/70 pt-4 dark:border-teal-900/60"
          >
            <span className="text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
              {t.v12.ux.activeFilters}:
            </span>
            {activeFilterChips.map((chip) => (
              <span
                key={chip.key}
                className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-teal-50 pl-3 pr-1.5 py-1 text-xs font-bold text-teal-800 dark:border-teal-700/70 dark:bg-teal-900/55 dark:text-teal-200"
              >
                <span>{chip.label}</span>
                <button
                  type="button"
                  onClick={chip.onRemove}
                  aria-label={`Remove filter ${chip.label}`}
                  className="flex h-5 w-5 items-center justify-center rounded-full text-teal-700 transition hover:bg-teal-200/80 dark:text-teal-200 dark:hover:bg-teal-800"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3.5 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/70"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.v12.ux.resetAllFilters}</span>
            </button>
          </div>
        )}
      </section>

      {/* Catalog Grid OR Friendly Empty State with Popular Alternatives */}
      {filteredPackages.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {filteredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="surface-card flex flex-col items-center justify-center p-10 text-center sm:p-12">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/60 dark:text-teal-300">
              <Compass className="h-7 w-7" />
            </div>
            <h2 className="mt-4 font-serif text-xl font-bold text-ink-900 dark:text-sand-50 sm:text-2xl">
              {t.explorePage.noResults}
            </h2>
            <p className="mt-1.5 max-w-md text-sm text-ink-500 dark:text-sand-300/80">
              {t.explorePage.noResultsHint}
            </p>
            <button type="button" onClick={resetFilters} className="teal-pill-btn mt-5 text-xs">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t.v12.ux.resetAllFilters}</span>
            </button>
          </div>

          {/* Popular Alternative Packages */}
          <section className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
              {t.v12.ux.suggestedAlternatives}
            </h3>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {suggestedAlternatives.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
