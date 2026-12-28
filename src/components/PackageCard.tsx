'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, Clock, Star, Calculator } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import type { TourPackage } from '@/data/packages';
import { withBasePath } from '@/lib/assets';

interface PackageCardProps {
  pkg: TourPackage;
  compact?: boolean;
}

export function PackageCard({ pkg, compact = false }: PackageCardProps) {
  const { lang, t, formatPrice, isSaved, toggleSaved, openBookingModal } = useApp();
  const saved = isSaved(pkg.slug);
  const primaryTripType = pkg.tripTypes[0];

  if (compact) {
    // Scannable Home Carousel Card: Photo, Title, Price (IDR/USD), Duration/Type + Booking Modal Trigger
    return (
      <div className="group relative flex flex-col overflow-hidden rounded-[22px] border border-white/90 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-teal-900/60 dark:bg-[#1B2C30]">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Link
            href={`/packages/${pkg.slug}`}
            className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
          >
            <img
              src={withBasePath(pkg.image)}
              alt={`${pkg.title[lang]} — ${pkg.location[lang]}`}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
          </Link>
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-ink-900/65 px-2.5 py-1 text-[10.5px] font-semibold text-white backdrop-blur-sm">
            {pkg.durationLabel[lang]} · {t.explorePage.tripTypes[primaryTripType]}
          </span>
          <button
            type="button"
            onClick={() => toggleSaved(pkg.slug)}
            aria-label={saved ? t.explorePage.savedButton : t.explorePage.saveButton}
            aria-pressed={saved}
            className={`absolute right-2.5 top-2.5 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              saved
                ? 'bg-rose-500 text-white shadow-sm'
                : 'bg-ink-900/35 text-white hover:bg-white hover:text-rose-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
          </button>
        </div>

        <div className="flex flex-1 flex-col justify-between gap-2 p-3.5">
          <Link
            href={`/packages/${pkg.slug}`}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded"
          >
            <h3 className="line-clamp-1 font-sans text-sm font-bold text-ink-900 transition group-hover:text-teal-700 dark:text-sand-50 dark:group-hover:text-teal-300">
              {pkg.title[lang]}
            </h3>
          </Link>
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-ink-500 dark:text-sand-300/80">
              <span className="text-sm font-bold text-teal-700 dark:text-teal-300">
                {formatPrice(pkg.priceIdr)}
              </span>
            </p>
            <button
              type="button"
              onClick={() => openBookingModal(pkg)}
              className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-700 transition hover:bg-teal-600 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-teal-900/60 dark:text-teal-200 dark:hover:bg-teal-500 dark:hover:text-white"
            >
              <Calculator className="h-3 w-3" />
              <span>{lang === 'id' ? 'Cek Biaya' : 'Book'}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Scannable Catalog Card (Explore): Photo, Key Differentiator, Name, Price + Detail & Booking Modal Trigger
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-white/90 bg-[#FAF8F4] shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-teal-900/60 dark:bg-[#152326]">
      <div className="relative aspect-[16/10] w-full overflow-hidden">
        <Link
          href={`/packages/${pkg.slug}`}
          className="block h-full w-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
        >
          <img
            src={withBasePath(pkg.image)}
            alt={`${pkg.title[lang]} — ${pkg.location[lang]}`}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-ink-900/60 to-transparent" />

        <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF8F4]/92 px-3 py-1 text-[11px] font-bold text-teal-800 shadow-sm backdrop-blur-sm dark:bg-[#152326]/92 dark:text-teal-300">
          {t.explorePage.categories[pkg.category]}
        </span>

        <button
          type="button"
          onClick={() => toggleSaved(pkg.slug)}
          aria-label={saved ? t.explorePage.savedButton : t.explorePage.saveButton}
          aria-pressed={saved}
          className={`absolute right-3.5 top-3.5 flex h-10 w-10 items-center justify-center rounded-full backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
            saved
              ? 'bg-rose-500 text-white shadow-sm'
              : 'bg-ink-900/35 text-white hover:bg-white hover:text-rose-500'
          }`}
        >
          <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
        </button>

        <span className="absolute bottom-3 right-3.5 inline-flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-0.5 text-[11px] font-bold text-white backdrop-blur-sm">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {pkg.rating.toFixed(1)}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-semibold">
          <span className="inline-flex items-center gap-1 text-ink-600 dark:text-sand-300">
            <Clock className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            {pkg.durationLabel[lang]}
          </span>
          <span aria-hidden="true" className="text-ink-400/50">
            •
          </span>
          <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-700 dark:bg-teal-900/55 dark:text-teal-300">
            {t.explorePage.tripTypes[primaryTripType]}
          </span>
        </div>

        <Link href={`/packages/${pkg.slug}`} className="mt-2">
          <h3 className="font-serif text-xl font-bold leading-snug text-ink-900 transition group-hover:text-teal-700 dark:text-sand-50 dark:group-hover:text-teal-300">
            {pkg.title[lang]}
          </h3>
        </Link>
        <p className="mt-1 text-xs text-ink-500 dark:text-sand-300/75">{pkg.location[lang]}</p>

        <div className="mt-auto mt-4 flex items-end justify-between gap-2 border-t border-sand-200/80 pt-4 dark:border-teal-900/60">
          <div>
            <p className="text-[11px] font-medium text-ink-400 dark:text-sand-300/65">
              {t.popular.from}
            </p>
            <p className="font-serif text-xl font-bold text-teal-700 dark:text-teal-300">
              {formatPrice(pkg.priceIdr)}{' '}
              <span className="font-sans text-[11px] font-medium text-ink-400 dark:text-sand-300/65">
                {pkg.priceUnit[lang]}
              </span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/packages/${pkg.slug}`}
              className="sand-pill-btn !px-3.5 !py-2.5 text-xs"
            >
              {t.explorePage.viewDetail}
            </Link>
            <button
              type="button"
              onClick={() => openBookingModal(pkg)}
              className="teal-pill-btn !px-3.5 !py-2.5 text-xs"
              title={lang === 'id' ? 'Cek Jadwal & Biaya' : 'Check Dates & Cost'}
            >
              <Calculator className="h-3.5 w-3.5" />
              <span>{lang === 'id' ? 'Cek Biaya' : 'Book'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
