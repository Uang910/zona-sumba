'use client';

import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import {
  MapPin,
  Clock,
  Star,
  Heart,
  CheckCircle2,
  XCircle,
  Flag,
  Car,
  BedDouble,
  Utensils,
  ShieldCheck,
  ChevronRight,
  ChevronDown,
  FileText,
  Compass,
  MessageCircle,
  Ticket,
  Plane,
  Sun,
  Users,
  Calculator,
  Sparkles,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { tourPackages, type TourPackage } from '@/data/packages';
import { guideProfiles, policySections, testimonials } from '@/data/content';
import { withBasePath } from '@/lib/assets';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { PackageCard } from '@/components/PackageCard';
import { TripCostEstimator, type EstimateSnapshot } from '@/components/TripCostEstimator';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export function PackageDetailClient({ pkg }: { pkg: TourPackage }) {
  const { lang, t, formatPrice, isSaved, toggleSaved } = useApp();
  const [activeImage, setActiveImage] = useState(pkg.image);

  // Accordion states: Day 1 open by default for concise mobile scanning
  const [openItinerarySteps, setOpenItinerarySteps] = useState<number[]>([0]);
  const [openExtraKey, setOpenExtraKey] = useState<string | null>(null);

  // Live synced estimate for Mobile Sticky Bottom CTA Bar
  const [estimate, setEstimate] = useState<EstimateSnapshot>(() => ({
    totalIdr: pkg.priceIdr * 2,
    durationText: pkg.durationLabel[lang],
    guests: 2,
    startDate: '',
    endDate: '',
    waUrl: buildPackageBookingUrl({
      lang,
      packageName: pkg.title[lang],
      duration: pkg.durationLabel[lang],
      guests: 2,
      priceIdr: pkg.priceIdr * 2,
    }),
  }));

  const handleEstimateChange = useCallback((snapshot: EstimateSnapshot) => {
    setEstimate(snapshot);
  }, []);

  const saved = isSaved(pkg.slug);

  const toggleItineraryStep = (index: number) => {
    setOpenItinerarySteps((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const allItineraryOpen = openItinerarySteps.length === pkg.itinerary.length;
  const toggleAllItinerary = () => {
    if (allItineraryOpen) {
      setOpenItinerarySteps([]);
    } else {
      setOpenItinerarySteps(pkg.itinerary.map((_, i) => i));
    }
  };

  const related = tourPackages
    .filter((p) => p.slug !== pkg.slug)
    .sort((a, b) => (a.category === pkg.category ? -1 : b.category === pkg.category ? 1 : 0))
    .slice(0, 3);

  const assignedCrew = guideProfiles.slice(0, 3);
  const packageReviews = testimonials.slice(0, 3);

  const extraTravelNotes =
    pkg.travelTips && pkg.travelTips.length > 0
      ? pkg.travelTips.map((tip) => tip[lang])
      : lang === 'id'
        ? [
            'Bawa sandal gunung / alas kaki anti-slip untuk area air terjun dan jalur tebing pantai.',
            'Siapkan sunblock SPF 50+, topi, dan jaket tipis untuk angin sore di bukit savana.',
            'Disarankan menarik uang tunai secukupnya di Waingapu atau Tambolaka untuk belanja tenun ikat dan jajan lokal.',
          ]
        : [
            'Pack grippy hiking sandals or reef shoes for waterfall trails and coastal cliff paths.',
            'Bring SPF 50+ sunscreen, a sun hat, and a light layer for breezy savanna sunsets.',
            'Withdraw sufficient IDR cash in Waingapu or Tambolaka for village ikat textiles and local stalls.',
          ];

  const hasVisitFacts =
    pkg.entryFeeIdr !== undefined ||
    Boolean(pkg.distanceFromAirport) ||
    Boolean(pkg.bestTimeToVisit) ||
    Boolean(pkg.activityNotes) ||
    Boolean(pkg.targetQuota);

  const breakdownTotalIdr = pkg.costBreakdown
    ? pkg.costBreakdown.reduce((sum, row) => sum + row.costPerPersonIdr, 0)
    : 0;

  return (
    <>
      <div className="space-y-8 pb-24 animate-fade-up lg:pb-0">
        {/* Breadcrumbs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Breadcrumbs
          items={[
            { label: t.nav.explore, href: '/explore' },
            { label: pkg.title[lang] },
          ]}
        />

        <span className="rounded-full bg-teal-50 px-3.5 py-1.5 text-xs font-bold text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
          {t.explorePage.categories[pkg.category]} · {pkg.region}
        </span>
      </div>

      {/* =================================================================== */}
      {/* LAPIS 1 (PRIMER) + STICKY CALCULATOR                                */}
      {/* =================================================================== */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Primary + Secondary + Tertiary Content */}
        <div className="min-w-0 space-y-7 lg:col-span-8">
          {/* Primary Gallery & Title Card */}
          <div className="surface-card overflow-hidden p-4 sm:p-6 space-y-5">
            <div>
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl">
                <img
                  src={withBasePath(activeImage)}
                  alt={`${pkg.title[lang]} — ${pkg.location[lang]}`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => toggleSaved(pkg.slug)}
                  aria-pressed={saved}
                  className={`absolute right-4 top-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold backdrop-blur-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                    saved
                      ? 'bg-rose-500 text-white shadow-md'
                      : 'bg-ink-900/45 text-white hover:bg-white hover:text-rose-500'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
                  <span>{saved ? t.explorePage.savedButton : t.explorePage.saveButton}</span>
                </button>
              </div>

              {pkg.gallery.length > 1 && (
                <div className="no-scrollbar mt-3 flex gap-2.5 overflow-x-auto pb-1">
                  {pkg.gallery.map((imgUrl, idx) => (
                    <button
                      key={`${imgUrl}-${idx}`}
                      type="button"
                      onClick={() => setActiveImage(imgUrl)}
                      aria-label={`${pkg.title[lang]} photo ${idx + 1}`}
                      className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border-2 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                        activeImage === imgUrl
                          ? 'border-teal-600 ring-2 ring-teal-500/30 dark:border-teal-400'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={withBasePath(imgUrl)}
                        alt={`${pkg.title[lang]} — preview ${idx + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Primary Meta & Headline */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500 dark:text-sand-300/80">
                <span className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-teal-300">
                  <MapPin className="h-4 w-4" />
                  {pkg.location[lang]}
                </span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  {pkg.durationLabel[lang]}
                </span>
                <span aria-hidden="true">•</span>
                <span className="inline-flex items-center gap-1 font-bold text-amber-600 dark:text-amber-400">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  {pkg.rating.toFixed(1)} ({pkg.reviewCount})
                </span>
              </div>

              <h1 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
                {pkg.title[lang]}
              </h1>
              <p className="text-sm leading-relaxed text-ink-600 dark:text-sand-200">
                {pkg.description[lang]}
              </p>

              {/* Key Highlights */}
              <ul className="grid gap-2 pt-1 sm:grid-cols-1">
                {pkg.highlights.map((hl, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-xs font-medium text-ink-700 dark:text-sand-200 sm:text-sm"
                  >
                    <Flag className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{hl[lang]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* =============================================================== */}
          {/* LAPIS 2 (SEKUNDER): LOGISTIK, ITINERARY ACCORDION, INCLUDE, REVIEWS */}
          {/* =============================================================== */}
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-sand-300/80 dark:bg-teal-900/70" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
                {t.v12.ux.layerSecondary}
              </span>
              <span className="h-px flex-1 bg-sand-300/80 dark:bg-teal-900/70" />
            </div>

            {/* 6 Transparent Trip Logistics Facts */}
            <section className="surface-card grid gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
              <div className="rounded-2xl bg-sand-100/75 p-3.5 dark:bg-[#1B2C30]">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                  {t.detailPage.meetingPoint}
                </p>
                <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                  {pkg.meetingPoint[lang]}
                </p>
              </div>
              <div className="rounded-2xl bg-sand-100/75 p-3.5 dark:bg-[#1B2C30]">
                <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                  <Car className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                  {t.v12.itineraryMeta.transport}
                </p>
                <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                  {pkg.transportSummary[lang]}
                </p>
              </div>
              <div className="rounded-2xl bg-sand-100/75 p-3.5 dark:bg-[#1B2C30]">
                <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                  <BedDouble className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                  {t.v12.itineraryMeta.accommodation}
                </p>
                <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                  {pkg.accommodationSummary[lang]}
                </p>
              </div>
              <div className="rounded-2xl bg-sand-100/75 p-3.5 dark:bg-[#1B2C30] sm:col-span-2 lg:col-span-3">
                <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                  <Utensils className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                  {t.v12.itineraryMeta.meals}
                </p>
                <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                  {pkg.mealsSummary[lang]}
                </p>
              </div>
            </section>

            {/* Detailed Visit & Field Info (from zona-sumba.zip destination metadata) */}
            {hasVisitFacts && (
              <section className="surface-card space-y-3 p-5">
                <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  <Sparkles className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  <span>
                    {lang === 'id'
                      ? 'Informasi Kunjungan & Medan Lapangan'
                      : 'Visitor Info & Field Notes'}
                  </span>
                </h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {pkg.entryFeeIdr !== undefined && (
                    <div className="rounded-2xl border border-sand-200/80 bg-white p-3.5 dark:border-teal-900/70 dark:bg-[#1B2C30]">
                      <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                        <Ticket className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                        {lang === 'id' ? 'HTM / Tiket Masuk' : 'Entry Fee (HTM)'}
                      </p>
                      <p className="mt-1 text-xs font-bold text-teal-700 dark:text-teal-300">
                        {pkg.entryFeeIdr === 0
                          ? lang === 'id'
                            ? 'Gratis / Donasi Sukarela'
                            : 'Free / Voluntary Donation'
                          : `${formatPrice(pkg.entryFeeIdr)} ${lang === 'id' ? '/ orang' : '/ person'}`}
                      </p>
                    </div>
                  )}

                  {pkg.distanceFromAirport && (
                    <div className="rounded-2xl border border-sand-200/80 bg-white p-3.5 dark:border-teal-900/70 dark:bg-[#1B2C30]">
                      <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                        <Plane className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                        {lang === 'id' ? 'Jarak dari Bandara' : 'Airport Distance'}
                      </p>
                      <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                        {pkg.distanceFromAirport[lang]}
                      </p>
                    </div>
                  )}

                  {pkg.bestTimeToVisit && (
                    <div className="rounded-2xl border border-sand-200/80 bg-white p-3.5 dark:border-teal-900/70 dark:bg-[#1B2C30]">
                      <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                        <Sun className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                        {lang === 'id' ? 'Waktu Terbaik' : 'Best Time to Visit'}
                      </p>
                      <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                        {pkg.bestTimeToVisit[lang]}
                      </p>
                    </div>
                  )}

                  {pkg.targetQuota && (
                    <div className="rounded-2xl border border-sand-200/80 bg-white p-3.5 dark:border-teal-900/70 dark:bg-[#1B2C30]">
                      <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                        <Users className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                        {lang === 'id' ? 'Target Kuota Grup' : 'Target Group Size'}
                      </p>
                      <p className="mt-1 text-xs font-bold text-ink-900 dark:text-sand-50">
                        {pkg.targetQuota} {lang === 'id' ? 'Orang / Grup' : 'Travelers / Group'}
                      </p>
                    </div>
                  )}

                  {pkg.activityNotes && (
                    <div className="rounded-2xl border border-sand-200/80 bg-white p-3.5 dark:border-teal-900/70 dark:bg-[#1B2C30] sm:col-span-2 lg:col-span-3">
                      <p className="flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                        <Compass className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                        {lang === 'id' ? 'Aktivitas & Fokus Utama' : 'Key Activities'}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-ink-800 dark:text-sand-100">
                        {pkg.activityNotes[lang]}
                      </p>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* Collapsible Accordion Daily Itinerary (Thumb-friendly mobile UX!) */}
            <section className="surface-card p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
                  {t.detailPage.itinerary}
                </h2>
                <button
                  type="button"
                  onClick={toggleAllItinerary}
                  className="rounded-full bg-sand-100 px-3.5 py-1.5 text-xs font-bold text-teal-700 transition hover:bg-teal-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#1B2C30] dark:text-teal-300 dark:hover:bg-teal-900/50"
                >
                  {allItineraryOpen ? t.v12.ux.collapseAll : t.v12.ux.expandAll}
                </button>
              </div>

              <div className="mt-4 space-y-3">
                {pkg.itinerary.map((step, idx) => {
                  const isOpen = openItinerarySteps.includes(idx);
                  const panelId = `itinerary-panel-${idx}`;
                  return (
                    <div
                      key={idx}
                      className="overflow-hidden rounded-2xl border border-sand-200/90 bg-white transition dark:border-teal-900/70 dark:bg-[#1B2C30]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleItineraryStep(idx)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-sand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 dark:hover:bg-[#22363B]"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-600 text-xs font-bold text-white dark:bg-teal-500">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className="block text-[10.5px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                              {step.time[lang]}
                            </span>
                            <span className="block truncate font-sans text-sm font-bold text-ink-900 dark:text-sand-50">
                              {step.title[lang]}
                            </span>
                          </div>
                        </div>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-teal-600 transition-transform duration-200 dark:text-teal-400 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isOpen && (
                        <div
                          id={panelId}
                          className="space-y-3 border-t border-sand-100 px-4 py-4 dark:border-teal-900/60"
                        >
                          <p className="text-xs leading-relaxed text-ink-600 dark:text-sand-200">
                            {step.description[lang]}
                          </p>

                          {step.activityNotes && (
                            <p className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold text-teal-800 dark:bg-teal-900/55 dark:text-teal-200">
                              <Sparkles className="h-3 w-3 shrink-0" />
                              <span>{step.activityNotes[lang]}</span>
                            </p>
                          )}

                          {step.spots && step.spots.length > 0 && (
                            <div className="space-y-1.5">
                              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                                {lang === 'id' ? 'Spot yang Dikunjungi' : 'Featured Stops'}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {step.spots.map((spot, sIdx) => (
                                  <span
                                    key={sIdx}
                                    className="inline-flex items-center gap-1 rounded-full border border-sand-200 bg-sand-50 px-2.5 py-1 text-[11px] font-medium text-ink-700 dark:border-teal-800/70 dark:bg-[#132023] dark:text-sand-200"
                                  >
                                    <MapPin className="h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" />
                                    <span>{spot}</span>
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="grid gap-2 rounded-xl bg-sand-50 p-3 text-[11px] dark:bg-[#132023] sm:grid-cols-2">
                            <p className="flex items-start gap-1.5 text-ink-700 dark:text-sand-200">
                              <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                              <span>
                                <strong className="text-ink-900 dark:text-sand-50">
                                  {t.v12.itineraryMeta.location}:
                                </strong>{' '}
                                {step.location[lang]}
                              </span>
                            </p>
                            <p className="flex items-start gap-1.5 text-ink-700 dark:text-sand-200">
                              <Car className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                              <span>
                                <strong className="text-ink-900 dark:text-sand-50">
                                  {t.v12.itineraryMeta.transport}:
                                </strong>{' '}
                                {step.transport[lang]}
                              </span>
                            </p>
                            <p className="flex items-start gap-1.5 text-ink-700 dark:text-sand-200">
                              <BedDouble className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                              <span>
                                <strong className="text-ink-900 dark:text-sand-50">
                                  {t.v12.itineraryMeta.accommodation}:
                                </strong>{' '}
                                {step.accommodation[lang]}
                              </span>
                            </p>
                            <p className="flex items-start gap-1.5 text-ink-700 dark:text-sand-200">
                              <Utensils className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                              <span>
                                <strong className="text-ink-900 dark:text-sand-50">
                                  {t.v12.itineraryMeta.meals}:
                                </strong>{' '}
                                {step.meals[lang]}
                              </span>
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Transparent Itemized Cost Breakdown Table (for multi-day packages) */}
            {pkg.costBreakdown && pkg.costBreakdown.length > 0 && (
              <section className="surface-card space-y-4 p-5 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
                      <Calculator className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                      <span>
                        {lang === 'id'
                          ? 'Rincian Anggaran & Biaya Pokok'
                          : 'Transparent Itemized Cost Breakdown'}
                      </span>
                    </h2>
                    <p className="mt-1 text-xs text-ink-500 dark:text-sand-300/80">
                      {lang === 'id'
                        ? 'Transparansi alokasi dana operasional per peserta (otomatis terkonversi IDR / USD).'
                        : 'Transparent operational cost allocation per traveler (auto-converted IDR / USD).'}
                    </p>
                  </div>
                  {pkg.targetQuota && (
                    <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
                      {lang === 'id'
                        ? `Basis Kuota: ${pkg.targetQuota} Orang`
                        : `Base Quota: ${pkg.targetQuota} Pax`}
                    </span>
                  )}
                </div>

                <div className="overflow-x-auto rounded-2xl border border-sand-200/90 dark:border-teal-900/70">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-sand-200 bg-sand-100/80 text-[11px] font-bold uppercase tracking-wider text-ink-600 dark:border-teal-900/70 dark:bg-[#1B2C30] dark:text-sand-200">
                        <th className="px-4 py-3">
                          {lang === 'id' ? 'Pos Biaya' : 'Cost Item'}
                        </th>
                        <th className="px-3 py-3">
                          {lang === 'id' ? 'Rumus / Alokasi' : 'Allocation'}
                        </th>
                        <th className="px-3 py-3">
                          {lang === 'id' ? 'Kuantitas' : 'Qty'}
                        </th>
                        <th className="px-3 py-3 text-right">
                          {lang === 'id' ? 'Biaya / Orang' : 'Per Person'}
                        </th>
                        <th className="px-4 py-3">
                          {lang === 'id' ? 'Catatan' : 'Notes'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-sand-200/70 bg-white dark:divide-teal-900/60 dark:bg-[#142225]">
                      {pkg.costBreakdown.map((row, rIdx) => (
                        <tr
                          key={rIdx}
                          className="transition hover:bg-sand-50/80 dark:hover:bg-[#1B2C30]/70"
                        >
                          <td className="px-4 py-3 font-bold text-ink-900 dark:text-sand-50">
                            {row.item[lang]}
                          </td>
                          <td className="px-3 py-3 text-ink-600 dark:text-sand-200">
                            {row.formula[lang]}
                          </td>
                          <td className="px-3 py-3 text-ink-600 dark:text-sand-200">
                            {row.quantity[lang]}
                          </td>
                          <td className="whitespace-nowrap px-3 py-3 text-right font-bold text-teal-700 dark:text-teal-300">
                            {formatPrice(row.costPerPersonIdr)}
                          </td>
                          <td className="px-4 py-3 text-[11px] text-ink-500 dark:text-sand-300/75">
                            {row.notes[lang]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t-2 border-teal-200/80 bg-teal-50/75 dark:border-teal-800/80 dark:bg-teal-950/50">
                        <td
                          colSpan={3}
                          className="px-4 py-3.5 text-xs font-bold text-teal-900 dark:text-teal-100"
                        >
                          {lang === 'id'
                            ? 'Total Estimasi Biaya Pokok per Orang'
                            : 'Total Base Cost Estimate per Person'}
                        </td>
                        <td className="whitespace-nowrap px-3 py-3.5 text-right font-serif text-base font-bold text-teal-700 dark:text-teal-300">
                          {formatPrice(breakdownTotalIdr)}
                        </td>
                        <td className="px-4 py-3.5 text-[11px] text-teal-800/80 dark:text-teal-200/80">
                          {lang === 'id'
                            ? 'Belum termasuk tiket pesawat & pengeluaran pribadi'
                            : 'Excludes flights & personal expenses'}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </section>
            )}

            {/* Includes & Excludes */}
            <section className="grid gap-5 sm:grid-cols-2">
              <div className="surface-card p-6">
                <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {t.detailPage.includes}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {pkg.includes.map((inc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-ink-700 dark:text-sand-200"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                      <span>{inc[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface-card p-6">
                <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {t.detailPage.excludes}
                </h2>
                <ul className="mt-3.5 space-y-2.5">
                  {pkg.excludes.map((exc, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs text-ink-500 dark:text-sand-300/75"
                    >
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>{exc[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Assigned Local Guides & Photographers */}
            <section className="surface-card p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {t.v12.guidesTitle}
                </h2>
                <Link
                  href="/guides"
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-teal-700 hover:underline dark:text-teal-300"
                >
                  <span>{t.popular.viewAll}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {assignedCrew.map((person) => (
                  <Link
                    key={person.id}
                    href="/guides"
                    className="flex items-center gap-3 rounded-2xl border border-sand-200/80 bg-white p-3 transition hover:border-teal-300 dark:border-teal-900/70 dark:bg-[#1B2C30] dark:hover:border-teal-500"
                  >
                    <img
                      src={withBasePath(person.avatar)}
                      alt={`${person.name} — ${person.role[lang]}`}
                      loading="lazy"
                      className="h-11 w-11 shrink-0 rounded-full border-2 border-teal-100 object-cover dark:border-teal-800"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold text-ink-900 dark:text-sand-50">
                        {person.name}
                      </p>
                      <p className="truncate text-[10.5px] text-teal-700 dark:text-teal-300">
                        {person.role[lang]}
                      </p>
                      <p className="text-[10px] text-ink-400 dark:text-sand-300/65">
                        {person.languages.join(' · ')}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>

            {/* Traveler Reviews (Layer 2) */}
            <section className="surface-card p-6">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {t.v12.ux.travelerReviews}
                </h2>
                <Link
                  href="/testimonials"
                  className="inline-flex items-center gap-0.5 text-xs font-bold text-teal-700 hover:underline dark:text-teal-300"
                >
                  <span>{t.popular.viewAll}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {packageReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl border border-sand-200/80 bg-white p-4 dark:border-teal-900/70 dark:bg-[#1B2C30]"
                  >
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="h-3 w-3 fill-current" />
                      ))}
                    </div>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-ink-600 dark:text-sand-200">
                      &ldquo;{rev.quote[lang]}&rdquo;
                    </p>
                    <div className="mt-3 flex items-center gap-2 border-t border-sand-100 pt-2.5 dark:border-teal-900/60">
                      <img
                        src={withBasePath(rev.avatar)}
                        alt={`Foto profil ${rev.name}`}
                        loading="lazy"
                        className="h-7 w-7 rounded-full object-cover"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11px] font-bold text-ink-900 dark:text-sand-50">
                          {rev.name}
                        </p>
                        <p className="truncate text-[10px] text-ink-400 dark:text-sand-300/65">
                          {rev.origin[lang]}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* =============================================================== */}
          {/* LAPIS 3 (TAMBAHAN): KEBIJAKAN & CATATAN EKSTRA (ACCORDION)      */}
          {/* =============================================================== */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="h-px flex-1 bg-sand-300/80 dark:bg-teal-900/70" />
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-400 dark:text-sand-300/70">
                {t.v12.ux.layerTertiary}
              </span>
              <span className="h-px flex-1 bg-sand-300/80 dark:bg-teal-900/70" />
            </div>

            <section className="surface-card space-y-2.5 p-5 sm:p-6">
              {policySections.map((policy, idx) => {
                const isOpen = openExtraKey === policy.id;
                const Icon = idx === 0 ? ShieldCheck : FileText;
                return (
                  <div
                    key={policy.id}
                    className="overflow-hidden rounded-2xl border border-sand-200/90 bg-white dark:border-teal-900/70 dark:bg-[#1B2C30]"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenExtraKey(isOpen ? null : policy.id)}
                      aria-expanded={isOpen}
                      className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-sand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 dark:hover:bg-[#22363B]"
                    >
                      <span className="flex items-center gap-2 font-sans text-xs font-bold text-ink-900 dark:text-sand-50 sm:text-sm">
                        <Icon className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                        {policy.title[lang]}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-teal-600 transition-transform dark:text-teal-400 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <ul className="space-y-2 border-t border-sand-100 px-4 py-3.5 text-xs leading-relaxed text-ink-600 dark:border-teal-900/60 dark:text-sand-200">
                        {policy.points.map((pt, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                            <span>{pt[lang]}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}

              {/* Extra Travel Notes Accordion */}
              <div className="overflow-hidden rounded-2xl border border-sand-200/90 bg-white dark:border-teal-900/70 dark:bg-[#1B2C30]">
                <button
                  type="button"
                  onClick={() => setOpenExtraKey(openExtraKey === 'notes' ? null : 'notes')}
                  aria-expanded={openExtraKey === 'notes'}
                  className="flex min-h-[52px] w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-sand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 dark:hover:bg-[#22363B]"
                >
                  <span className="flex items-center gap-2 font-sans text-xs font-bold text-ink-900 dark:text-sand-50 sm:text-sm">
                    <Compass className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                    {t.v12.ux.extraNotesTitle}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-teal-600 transition-transform dark:text-teal-400 ${
                      openExtraKey === 'notes' ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openExtraKey === 'notes' && (
                  <ul className="space-y-2 border-t border-sand-100 px-4 py-3.5 text-xs leading-relaxed text-ink-600 dark:border-teal-900/60 dark:text-sand-200">
                    {extraTravelNotes.map((note, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* Right Sticky Booking & Cost Estimator Card (Layer 1 Primary Action) */}
        <aside id="booking-calculator" className="min-w-0 lg:sticky lg:top-6 lg:col-span-4">
          <TripCostEstimator mode="detail" pkg={pkg} onEstimateChange={handleEstimateChange} />
        </aside>
      </div>

      {/* Related Packages */}
      <section className="space-y-4 pt-2">
        <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
          {t.detailPage.relatedTitle}
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <PackageCard key={item.id} pkg={item} />
          ))}
        </div>
      </section>
      </div>

      {/* MOBILE STICKY BOTTOM CTA BAR (Outside animate-fade-up transform so position:fixed truly pins to viewport!) */}
      <div
        role="region"
        aria-label={t.calculator.estimatedTotal}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-sand-200/90 bg-[#FAF8F4]/95 px-4 py-3 shadow-float backdrop-blur-md dark:border-teal-800/80 dark:bg-[#111E21]/95 lg:hidden"
      >
        <div className="flex w-full items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[10.5px] font-semibold text-ink-500 dark:text-sand-300/75">
              {estimate.durationText} · {estimate.guests} pax
            </p>
            <p className="whitespace-nowrap font-serif text-lg font-bold text-teal-700 dark:text-teal-300 sm:text-xl">
              {formatPrice(estimate.totalIdr)}
            </p>
          </div>
          <a
            href={estimate.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="teal-pill-btn min-h-[46px] shrink-0 whitespace-nowrap px-4 py-2.5 text-xs sm:px-5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4 shrink-0" />
            <span>{lang === 'id' ? 'Book WhatsApp' : 'Book WhatsApp'}</span>
          </a>
        </div>
      </div>
    </>
  );
}
