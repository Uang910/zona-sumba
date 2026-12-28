'use client';

import React, { useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { PackageCategory, TourPackage } from '@/data/packages';
import { PackageCard } from './PackageCard';

const HOME_CATEGORIES: ('all' | PackageCategory)[] = [
  'all',
  'waterfall',
  'savanna',
  'beach',
  'culture',
  'service',
];

export function PopularCarousel({ packages }: { packages: TourPackage[] }) {
  const { lang, t } = useApp();
  const trackRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<'all' | PackageCategory>('all');

  const visiblePackages = useMemo(() => {
    if (selectedCategory === 'all') {
      const popular = packages.filter((p) => p.isPopular);
      return popular.length > 0 ? popular : packages;
    }
    return packages.filter((p) => p.category === selectedCategory);
  }, [packages, selectedCategory]);

  const handleSelectCategory = (cat: 'all' | PackageCategory) => {
    setSelectedCategory(cat);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollByCard = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section className="surface-card p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50 sm:text-2xl">
            {t.popular.title}
          </h2>
          <p className="mt-0.5 text-xs text-ink-500 dark:text-sand-300/75">
            {lang === 'id'
              ? 'Pilih kategori atau geser kartu untuk menemukan destinasi Sumba impian Anda'
              : 'Filter by category or swipe cards to discover your ideal Sumba destination'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Desktop Prev / Next Carousel Buttons */}
          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => scrollByCard('prev')}
              aria-label={lang === 'id' ? 'Geser kiri' : 'Previous slide'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-200 bg-white text-ink-700 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard('next')}
              aria-label={lang === 'id' ? 'Geser kanan' : 'Next slide'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-200 bg-white text-ink-700 shadow-sm transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500 dark:hover:text-teal-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <Link
            href="/explore"
            className="inline-flex items-center gap-1 rounded-full bg-sand-100 px-4 py-2 text-xs font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white dark:bg-[#1B2C30] dark:text-teal-300 dark:hover:bg-teal-500 dark:hover:text-white"
          >
            <span>{t.popular.viewAll}</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Quick Category Filter Pills + Easy 1-Click Reset */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {HOME_CATEGORIES.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleSelectCategory(cat)}
              aria-pressed={active}
              className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                active
                  ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                  : 'border border-sand-200 bg-white text-ink-700 hover:border-teal-300 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500 dark:hover:text-teal-300'
              }`}
            >
              {t.explorePage.categories[cat]}
            </button>
          );
        })}

        {selectedCategory !== 'all' && (
          <button
            type="button"
            onClick={() => handleSelectCategory('all')}
            className="inline-flex min-h-[36px] items-center gap-1 rounded-full bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-900/70"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t.explorePage.resetFilters}</span>
          </button>
        )}
      </div>

      {/* Horizontal Touch Snap Carousel */}
      <div
        ref={trackRef}
        className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 scroll-smooth"
        aria-label={t.popular.title}
      >
        {visiblePackages.map((pkg) => (
          <div
            key={pkg.id}
            className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[32%] lg:w-[24.2%]"
          >
            <PackageCard pkg={pkg} compact />
          </div>
        ))}
      </div>
    </section>
  );
}
