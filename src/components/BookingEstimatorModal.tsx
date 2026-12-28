'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { X, MapPin, ArrowUpRight } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { withBasePath } from '@/lib/assets';
import { TripCostEstimator } from './TripCostEstimator';

export function BookingEstimatorModal() {
  const { lang, t, bookingModalPkg, closeBookingModal } = useApp();

  useEffect(() => {
    if (!bookingModalPkg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [bookingModalPkg, closeBookingModal]);

  if (!bookingModalPkg) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${t.calculator.title} — ${bookingModalPkg.title[lang]}`}
      onClick={closeBookingModal}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-ink-900/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[92vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-sand-200 bg-[#FAF8F4] shadow-float dark:border-teal-800/80 dark:bg-[#132023] sm:rounded-3xl"
      >
        {/* Sticky Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-sand-200 bg-white px-5 py-4 dark:border-teal-900/70 dark:bg-[#152326]">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src={withBasePath(bookingModalPkg.image)}
              alt={`${bookingModalPkg.title[lang]} — ${bookingModalPkg.location[lang]}`}
              loading="lazy"
              className="h-12 w-12 shrink-0 rounded-2xl object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-serif text-base font-bold text-ink-900 dark:text-sand-50">
                {bookingModalPkg.title[lang]}
              </p>
              <p className="flex items-center gap-1 truncate text-[11px] text-ink-500 dark:text-sand-300/75">
                <MapPin className="h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" />
                <span className="truncate">{bookingModalPkg.location[lang]}</span>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={closeBookingModal}
            aria-label={lang === 'id' ? 'Tutup kalkulator' : 'Close calculator'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-sand-200 bg-sand-50 text-ink-700 transition hover:bg-sand-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:bg-[#22393E]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Estimator Body */}
        <div className="overflow-y-auto p-4 sm:p-5">
          <TripCostEstimator mode="detail" pkg={bookingModalPkg} inModal />

          <div className="mt-4 text-center">
            <Link
              href={`/packages/${bookingModalPkg.slug}`}
              onClick={closeBookingModal}
              className="inline-flex items-center gap-1 text-xs font-bold text-teal-700 hover:underline dark:text-teal-300"
            >
              <span>
                {lang === 'id'
                  ? 'Lihat Itinerary Lengkap & Ulasan Paket Ini'
                  : 'View Full Itinerary & Reviews for This Package'}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
