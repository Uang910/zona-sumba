'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Images, MapPin, X, MessageCircle, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { galleryItems, type GalleryItem } from '@/data/content';
import type { PackageCategory } from '@/data/packages';
import { withBasePath } from '@/lib/assets';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const GALLERY_FILTERS: ('all' | PackageCategory)[] = [
  'all',
  'waterfall',
  'savanna',
  'beach',
  'culture',
  'service',
];

export default function GalleryPage() {
  const { lang, t } = useApp();
  const [activeCategory, setActiveCategory] = useState<'all' | PackageCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  const filtered =
    activeCategory === 'all'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <div className="space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.gallery }]} />

      {/* Header */}
      <section className="surface-card p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
          <Images className="h-3.5 w-3.5" />
          Sumba Moments
        </span>
        <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
          {t.galleryPage.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
          {t.galleryPage.subtitle}
        </p>

        {/* Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {GALLERY_FILTERS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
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
      </section>

      {/* Gallery Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedItem(item)}
            className="group relative overflow-hidden rounded-3xl border border-white/90 bg-white text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card dark:border-teal-900/60 dark:bg-[#152326]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden">
              <img
                src={withBasePath(item.image)}
                alt={`${item.title[lang]} — ${item.location[lang]}`}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink-900/85 via-ink-900/40 to-transparent" />
            <div className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF8F4]/90 px-3 py-1 text-[10.5px] font-bold text-teal-800 backdrop-blur-sm dark:bg-[#152326]/90 dark:text-teal-300">
              {t.explorePage.categories[item.category]}
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <h2 className="font-serif text-lg font-bold leading-snug">{item.title[lang]}</h2>
              <p className="mt-1 flex items-center gap-1 text-xs text-teal-100">
                <MapPin className="h-3.5 w-3.5" />
                <span>{item.location[lang]}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-900/80 p-4 backdrop-blur-sm animate-fade-up"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-white/20 bg-[#FAF8F4] shadow-float dark:border-teal-800/70 dark:bg-[#152326]"
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-ink-900/60 text-white backdrop-blur-md transition hover:bg-ink-900"
              aria-label="Close preview"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-ink-900">
              <img
                src={withBasePath(selectedItem.image)}
                alt={`${selectedItem.title[lang]} — ${selectedItem.location[lang]}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                  {selectedItem.location[lang]}
                </p>
                <h3 className="mt-0.5 font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
                  {selectedItem.title[lang]}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/packages/${selectedItem.packageSlug}`}
                  className="sand-pill-btn text-xs"
                >
                  <span>{t.explorePage.viewDetail}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
                <a
                  href={buildPackageBookingUrl({
                    lang,
                    packageName: selectedItem.title[lang],
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="teal-pill-btn text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t.galleryPage.bookPhotoTrip}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
