'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calculator,
  MessageCircle,
  Minus,
  Plus,
  Users,
  Compass,
  Camera,
  Check,
  CalendarDays,
  Heart,
  Info,
  ArrowUpRight,
  ShieldCheck,
  ChevronDown,
  MapPin,
  Car,
  Sparkles,
  Utensils,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { tourPackages, type TourPackage } from '@/data/packages';
import { policySections } from '@/data/content';
import { getTripAvailabilityStatus } from '@/lib/availability';
import {
  addDays,
  diffDaysInclusive,
  formatReadableDate,
  formatTripDuration,
  getTodayLocal,
  parseIsoDate,
  toIsoDate,
} from '@/lib/date';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { DateRangePicker } from './DateRangePicker';

const ADDON_GUIDE_PER_DAY_IDR = 550000;
const ADDON_PHOTO_PER_DAY_IDR = 1450000;
const ADDON_4X4_PER_TRIP_IDR = 750000;
const ADDON_ATTIRE_PER_PAX_IDR = 250000;
const ADDON_SEAFOOD_PER_PAX_IDR = 300000;
const CHILD_RATE_MULTIPLIER = 0.7;
const CUSTOM_TRIP_PER_PAX_PER_DAY_IDR = 750000;

const PICKUP_LOCATIONS = [
  { id: 'Bandara Tambolaka (TMC)', en: 'Tambolaka Airport (TMC)' },
  { id: 'Bandara Waingapu (WGP)', en: 'Waingapu Airport (WGP)' },
  { id: 'Hotel / Penginapan di Sumba', en: 'Hotel / Resort in Sumba' },
] as const;

const DETAIL_SERVICE_CHOICES = [
  'open-trip',
  'private-tour',
  'group',
  'per-person',
  'local-guide',
  'photographer',
] as const;

const WIDGET_TRIP_STYLES = ['open-trip', 'private-tour', 'group'] as const;

export interface EstimateSnapshot {
  totalIdr: number;
  durationText: string;
  guests: number;
  startDate: string;
  endDate: string;
  waUrl: string;
}

interface TripCostEstimatorProps {
  mode: 'detail' | 'widget';
  pkg?: TourPackage;
  inModal?: boolean;
  onEstimateChange?: (snapshot: EstimateSnapshot) => void;
}

export function TripCostEstimator({
  mode,
  pkg,
  inModal = false,
  onEstimateChange,
}: TripCostEstimatorProps) {
  const { lang, t, formatPrice, isSaved, toggleSaved, openChatWithContext } = useApp();

  // Compute local today cleanly on mount to stay hydration-safe for static export
  const [todayIso, setTodayIso] = useState<string>('2026-12-27');
  const [startDate, setStartDate] = useState<string>('2026-12-28');
  const [endDate, setEndDate] = useState<string>('2026-12-28');

  // Widget package selection ('custom' or a package slug)
  const [selectedSlug, setSelectedSlug] = useState<string>(pkg?.slug ?? 'open-trip-sumba-4d3n');

  const activePkg: TourPackage | undefined =
    mode === 'detail'
      ? pkg
      : selectedSlug === 'custom'
        ? undefined
        : tourPackages.find((p) => p.slug === selectedSlug);

  const [tripStyle, setTripStyle] = useState<string>(
    pkg?.tripTypes[0] ?? (mode === 'widget' ? 'open-trip' : 'private-tour')
  );
  const [guests, setGuests] = useState<number>(2);
  const [childrenCount, setChildrenCount] = useState<number>(0);
  const [pickupIdx, setPickupIdx] = useState<number>(0);
  const [addGuide, setAddGuide] = useState<boolean>(false);
  const [addPhotographer, setAddPhotographer] = useState<boolean>(false);
  const [add4x4, setAdd4x4] = useState<boolean>(false);
  const [addAttire, setAddAttire] = useState<boolean>(false);
  const [addSeafood, setAddSeafood] = useState<boolean>(false);
  const [prefilledFromHome, setPrefilledFromHome] = useState<string | null>(null);
  const [policyOpen, setPolicyOpen] = useState<boolean>(false);

  // Sync local "today" and default start/end range on mount (respecting ?date=YYYY-MM-DD from Home Planner)
  useEffect(() => {
    const today = getTodayLocal();
    const tIso = toIsoDate(today);
    const defaultDays = activePkg ? Math.max(1, Math.round(activePkg.durationDays)) : 3;

    let defaultStart = addDays(today, 1);
    if (mode === 'detail' && !inModal && typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const queryDate = params.get('date') ?? '';
      const parsed = parseIsoDate(queryDate);
      if (parsed && queryDate >= tIso) {
        defaultStart = parsed;
        setPrefilledFromHome(queryDate);
      }
    }

    const defaultEnd = addDays(defaultStart, defaultDays - 1);

    setTodayIso(tIso);
    setStartDate(toIsoDate(defaultStart));
    setEndDate(toIsoDate(defaultEnd));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When user switches package in widget mode, adjust default duration nicely
  const handlePackageChange = (nextSlug: string) => {
    setSelectedSlug(nextSlug);
    const nextPkg = nextSlug === 'custom' ? undefined : tourPackages.find((p) => p.slug === nextSlug);
    const baseStart = startDate >= todayIso ? new Date(`${startDate}T00:00:00`) : addDays(getTodayLocal(), 1);
    const nextDays = nextPkg ? Math.max(1, Math.round(nextPkg.durationDays)) : 3;
    setStartDate(toIsoDate(baseStart));
    setEndDate(toIsoDate(addDays(baseStart, nextDays - 1)));
    if (nextPkg?.slug === 'jasa-guide-lokal-sumba') setAddGuide(false);
    if (nextPkg?.slug === 'jasa-fotografer-trip-sumba') setAddPhotographer(false);
  };

  const handleDateChange = (nextStart: string, nextEnd: string) => {
    const safeStart = nextStart < todayIso ? todayIso : nextStart;
    const safeEnd = nextEnd < safeStart ? safeStart : nextEnd;
    setStartDate(safeStart);
    setEndDate(safeEnd);
  };

  const { days, nights } = useMemo(
    () => diffDaysInclusive(startDate, endDate),
    [startDate, endDate]
  );

  const isDailyFlatService =
    activePkg?.slug === 'jasa-guide-lokal-sumba' ||
    activePkg?.slug === 'jasa-fotografer-trip-sumba';

  const showGuideAddon = activePkg?.slug !== 'jasa-guide-lokal-sumba';
  const showPhotoAddon = activePkg?.slug !== 'jasa-fotografer-trip-sumba';

  const totalTravelers = isDailyFlatService ? guests : guests + childrenCount;
  const pickupLabel = PICKUP_LOCATIONS[pickupIdx][lang];

  // Transparent automatic cost estimation
  const pricing = useMemo(() => {
    const refDays = activePkg ? Math.max(1, Math.round(activePkg.durationDays)) : 1;
    const unitPerDayIdr = !activePkg
      ? CUSTOM_TRIP_PER_PAX_PER_DAY_IDR
      : isDailyFlatService
        ? activePkg.priceIdr
        : Math.round(activePkg.priceIdr / refDays);

    const singleAdultTripIdr = !activePkg
      ? CUSTOM_TRIP_PER_PAX_PER_DAY_IDR * days
      : isDailyFlatService
        ? activePkg.priceIdr * days
        : days === refDays
          ? activePkg.priceIdr
          : Math.round((activePkg.priceIdr / refDays) * days);

    const adultBaseIdr = isDailyFlatService ? singleAdultTripIdr : singleAdultTripIdr * guests;

    const childBaseIdr =
      !isDailyFlatService && childrenCount > 0
        ? Math.round(singleAdultTripIdr * CHILD_RATE_MULTIPLIER) * childrenCount
        : 0;

    const baseIdr = adultBaseIdr + childBaseIdr;

    // Apply Private Tour adjustment (+20%) when user selects Private Tour on a non-flat non-private base
    const alreadyPurePrivate = activePkg?.slug === 'private-tour-sumba-5d4n';
    const privateExtraIdr =
      !isDailyFlatService && tripStyle === 'private-tour' && !alreadyPurePrivate
        ? Math.round(baseIdr * 0.2)
        : 0;

    // Group savings (-10%) for 4+ travelers on non-flat tours
    const groupDiscountIdr =
      !isDailyFlatService && totalTravelers >= 4
        ? Math.round((baseIdr + privateExtraIdr) * 0.1)
        : 0;

    const guideAddonIdr = showGuideAddon && addGuide ? ADDON_GUIDE_PER_DAY_IDR * days : 0;
    const photoAddonIdr = showPhotoAddon && addPhotographer ? ADDON_PHOTO_PER_DAY_IDR * days : 0;
    const offroadAddonIdr = !isDailyFlatService && add4x4 ? ADDON_4X4_PER_TRIP_IDR : 0;
    const attireAddonIdr =
      !isDailyFlatService && addAttire ? ADDON_ATTIRE_PER_PAX_IDR * totalTravelers : 0;
    const seafoodAddonIdr =
      !isDailyFlatService && addSeafood ? ADDON_SEAFOOD_PER_PAX_IDR * totalTravelers : 0;

    const addonsSumIdr =
      guideAddonIdr + photoAddonIdr + offroadAddonIdr + attireAddonIdr + seafoodAddonIdr;

    const totalIdr = Math.max(0, baseIdr + privateExtraIdr - groupDiscountIdr + addonsSumIdr);

    return {
      unitPerDayIdr,
      adultBaseIdr,
      childBaseIdr,
      baseIdr,
      privateExtraIdr,
      groupDiscountIdr,
      guideAddonIdr,
      photoAddonIdr,
      offroadAddonIdr,
      attireAddonIdr,
      seafoodAddonIdr,
      addonsSumIdr,
      totalIdr,
    };
  }, [
    activePkg,
    days,
    guests,
    childrenCount,
    totalTravelers,
    isDailyFlatService,
    tripStyle,
    showGuideAddon,
    addGuide,
    showPhotoAddon,
    addPhotographer,
    add4x4,
    addAttire,
    addSeafood,
  ]);

  const durationText = formatTripDuration(days, nights, lang);
  const tripStyleLabel =
    t.explorePage.tripTypes[tripStyle as keyof typeof t.explorePage.tripTypes] ?? tripStyle;

  const selectedAddons = useMemo(() => {
    const list: string[] = [];
    if (showGuideAddon && addGuide) list.push(t.calculator.addonGuide);
    if (showPhotoAddon && addPhotographer) list.push(t.calculator.addonPhotographer);
    if (!isDailyFlatService && add4x4) {
      list.push(lang === 'id' ? 'Mobil 4x4 Offroad' : '4x4 Offroad Upgrade');
    }
    if (!isDailyFlatService && addAttire) {
      list.push(lang === 'id' ? 'Sewa Baju Adat Sumba' : 'Sumba Traditional Attire');
    }
    if (!isDailyFlatService && addSeafood) {
      list.push(lang === 'id' ? 'Seafood Dinner Spesial' : 'Coastal Seafood Dinner');
    }
    return list;
  }, [
    showGuideAddon,
    addGuide,
    showPhotoAddon,
    addPhotographer,
    isDailyFlatService,
    add4x4,
    addAttire,
    addSeafood,
    t,
    lang,
  ]);

  const packageDisplayName = activePkg ? activePkg.title[lang] : t.calculator.customTripOption;

  const waUrl = buildPackageBookingUrl({
    lang,
    packageName: packageDisplayName,
    serviceType: tripStyleLabel,
    startDate,
    endDate,
    duration: durationText,
    guests,
    childrenCount: isDailyFlatService ? 0 : childrenCount,
    pickupLocation: pickupLabel,
    addons: selectedAddons,
    priceIdr: pricing.totalIdr,
  });

  // Transparent human-readable price formula displayed right from the start
  const formulaEquation = useMemo(() => {
    const parts: string[] = [];
    const refDays = activePkg ? Math.max(1, Math.round(activePkg.durationDays)) : 1;
    const basePart = isDailyFlatService
      ? `${formatPrice(pricing.unitPerDayIdr)} × ${days} ${t.calculator.daysShort}`
      : activePkg && days === refDays
        ? `${formatPrice(activePkg.priceIdr)} × ${guests} ${lang === 'id' ? 'dewasa' : 'adult'}`
        : `${formatPrice(pricing.unitPerDayIdr)} × ${days} ${t.calculator.daysShort} × ${guests} ${lang === 'id' ? 'dewasa' : 'adult'}`;
    parts.push(basePart);
    if (pricing.childBaseIdr > 0) {
      parts.push(
        `+ ${formatPrice(pricing.childBaseIdr)} (${childrenCount} ${lang === 'id' ? 'anak 70%' : 'child 70%'})`
      );
    }
    if (pricing.privateExtraIdr > 0) {
      parts.push(`+ ${formatPrice(pricing.privateExtraIdr)} (Private +20%)`);
    }
    if (pricing.groupDiscountIdr > 0) {
      parts.push(`- ${formatPrice(pricing.groupDiscountIdr)} (Grup -10%)`);
    }
    if (pricing.addonsSumIdr > 0) {
      parts.push(`+ ${formatPrice(pricing.addonsSumIdr)} (Add-on)`);
    }
    return `${parts.join(' ')} = ${formatPrice(pricing.totalIdr)}`;
  }, [
    isDailyFlatService,
    formatPrice,
    pricing,
    days,
    guests,
    childrenCount,
    lang,
    t.calculator.daysShort,
  ]);

  // Notify parent (Detail page mobile sticky CTA bar) whenever estimate updates
  useEffect(() => {
    if (!onEstimateChange) return;
    onEstimateChange({
      totalIdr: pricing.totalIdr,
      durationText,
      guests: totalTravelers,
      startDate,
      endDate,
      waUrl,
    });
  }, [onEstimateChange, pricing.totalIdr, durationText, totalTravelers, startDate, endDate, waUrl]);

  // =========================================================================
  // MODE 1: PACKAGE DETAIL SIDEBAR CARD
  // =========================================================================
  if (mode === 'detail' && pkg) {
    const saved = isSaved(pkg.slug);
    const cancellationPolicy = policySections[0];
    const dateStatus = getTripAvailabilityStatus(startDate, pkg.slug);
    const isDateReady = dateStatus === 'READY';

    return (
      <div
        className={
          inModal
            ? 'min-w-0 space-y-4'
            : 'surface-card min-w-0 space-y-5 p-4 sm:p-6'
        }
      >
        {/* Price Header + Dynamic READY/FULL Status */}
        <div className="border-b border-sand-200 pb-4 dark:border-teal-900/60">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
              <Calculator className="h-3.5 w-3.5" />
              <span>{t.calculator.eyebrow}</span>
            </p>
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10.5px] font-extrabold tracking-wider ${
                  isDateReady
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                    : 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
                }`}
              >
                {isDateReady ? (
                  <CheckCircle2 className="h-3 w-3" />
                ) : (
                  <XCircle className="h-3 w-3" />
                )}
                <span>{dateStatus}</span>
              </span>
              <span className="rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-bold text-teal-700 dark:bg-teal-900/60 dark:text-teal-200">
                {durationText}
              </span>
            </div>
          </div>
          <div className="mt-1.5 flex items-baseline gap-1.5">
            <span className="font-serif text-3xl font-bold text-teal-700 dark:text-teal-300">
              {formatPrice(pkg.priceIdr)}
            </span>
            <span className="text-xs text-ink-500 dark:text-sand-300/75">
              {pkg.priceUnit[lang]}
            </span>
          </div>
          <p className="mt-1 text-[11px] text-ink-500 dark:text-sand-300/75">
            {isDateReady
              ? lang === 'id'
                ? `Jadwal ${formatReadableDate(startDate, 'id')} tersedia untuk dipesan.`
                : `Departure ${formatReadableDate(startDate, 'en')} is ready to book.`
              : lang === 'id'
                ? `Jadwal ${formatReadableDate(startDate, 'id')} penuh — pilih tanggal lain atau konsultasi WA.`
                : `Departure ${formatReadableDate(startDate, 'en')} is full — try another date or chat via WA.`}
          </p>
        </div>

        {/* Pre-filled departure date notice when arriving from Home Trip Planner */}
        {prefilledFromHome && (
          <div className="flex items-center gap-2 rounded-2xl border border-teal-200/90 bg-teal-50/85 px-3.5 py-2 text-[11px] font-semibold text-teal-800 dark:border-teal-800/80 dark:bg-teal-900/45 dark:text-teal-200">
            <CalendarDays className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>
              {lang === 'id'
                ? `Tanggal berangkat otomatis diisi: ${formatReadableDate(prefilledFromHome, 'id')}`
                : `Departure date pre-filled: ${formatReadableDate(prefilledFromHome, 'en')}`}
            </span>
          </div>
        )}

        {/* Date Range Picker */}
        <DateRangePicker
          todayIso={todayIso}
          startDate={startDate}
          endDate={endDate}
          onChange={handleDateChange}
          compact
        />

        {/* Trip Style Selector */}
        <div>
          <label className="mb-2 block text-xs font-bold text-ink-700 dark:text-sand-200">
            {t.detailPage.serviceTypeLabel}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {DETAIL_SERVICE_CHOICES.map((choice) => {
              const active = tripStyle === choice;
              return (
                <button
                  key={choice}
                  type="button"
                  onClick={() => setTripStyle(choice)}
                  className={`rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                    active
                      ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                      : 'border border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500'
                  }`}
                >
                  {t.explorePage.tripTypes[choice]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Guests & Children Steppers (Thumb-friendly 44x44px tap targets) */}
        <div className="space-y-2">
          <div className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-2.5 dark:border-teal-800/70 dark:bg-[#1B2C30]">
            <div>
              <span className="flex items-center gap-1.5 text-xs font-bold text-ink-700 dark:text-sand-200">
                <Users className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                {isDailyFlatService
                  ? t.calculator.guests
                  : lang === 'id'
                    ? 'Dewasa (12+ thn)'
                    : 'Adults (12+ yrs)'}
              </span>
              {!isDailyFlatService && totalTravelers >= 4 && (
                <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                  {lang === 'id' ? 'Hemat grup -10% aktif' : '-10% group savings active'}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => setGuests((g) => Math.max(1, g - 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#101C1F] dark:text-sand-100 dark:hover:bg-teal-900"
                aria-label="Decrease adults"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-7 text-center text-base font-bold text-ink-900 dark:text-sand-50">
                {guests}
              </span>
              <button
                type="button"
                onClick={() => setGuests((g) => Math.min(20, g + 1))}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#101C1F] dark:text-sand-100 dark:hover:bg-teal-900"
                aria-label="Increase adults"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          {!isDailyFlatService && (
            <div className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-2.5 dark:border-teal-800/70 dark:bg-[#1B2C30]">
              <div>
                <span className="text-xs font-bold text-ink-700 dark:text-sand-200">
                  {lang === 'id' ? 'Anak-Anak (<12 thn)' : 'Children (<12 yrs)'}
                </span>
                <p className="text-[10px] text-ink-400 dark:text-sand-300/65">
                  {lang === 'id' ? 'Tarif khusus 70% dari harga dewasa' : '70% discounted child rate'}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setChildrenCount((c) => Math.max(0, c - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#101C1F] dark:text-sand-100 dark:hover:bg-teal-900"
                  aria-label="Decrease children"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-7 text-center text-base font-bold text-ink-900 dark:text-sand-50">
                  {childrenCount}
                </span>
                <button
                  type="button"
                  onClick={() => setChildrenCount((c) => Math.min(10, c + 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#101C1F] dark:text-sand-100 dark:hover:bg-teal-900"
                  aria-label="Increase children"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Pickup Location Selector */}
        <div>
          <label
            htmlFor="detail-pickup-location"
            className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-ink-700 dark:text-sand-200"
          >
            <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            <span>{lang === 'id' ? 'Titik Penjemputan' : 'Pickup Location'}</span>
          </label>
          <select
            id="detail-pickup-location"
            value={pickupIdx}
            onChange={(e) => setPickupIdx(Number(e.target.value))}
            className="w-full rounded-2xl border border-sand-200 bg-white px-3.5 py-2.5 text-xs font-semibold text-ink-900 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100"
          >
            {PICKUP_LOCATIONS.map((loc, idx) => (
              <option key={loc.id} value={idx}>
                {loc[lang]}
              </option>
            ))}
          </select>
        </div>

        {/* Optional Add-ons (Guide, Photo, 4x4, Traditional Attire, Seafood Dinner) */}
        {(showGuideAddon || showPhotoAddon || !isDailyFlatService) && (
          <div className="space-y-2">
            <p className="text-xs font-bold text-ink-700 dark:text-sand-200">
              {t.calculator.addonsLabel}
            </p>
            <div className="space-y-2">
              {showGuideAddon && (
                <button
                  type="button"
                  onClick={() => setAddGuide((v) => !v)}
                  aria-pressed={addGuide}
                  className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                    addGuide
                      ? 'border-teal-600 bg-teal-50/80 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                      : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        addGuide
                          ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                          : 'border-sand-300 dark:border-teal-700'
                      }`}
                    >
                      {addGuide && <Check className="h-3 w-3" />}
                    </span>
                    <Compass className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{t.calculator.addonGuide}</span>
                  </span>
                  <span className="shrink-0 font-bold text-teal-700 dark:text-teal-300">
                    +{formatPrice(ADDON_GUIDE_PER_DAY_IDR)}
                    <span className="font-normal opacity-75">{t.calculator.perDay}</span>
                  </span>
                </button>
              )}

              {showPhotoAddon && (
                <button
                  type="button"
                  onClick={() => setAddPhotographer((v) => !v)}
                  aria-pressed={addPhotographer}
                  className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                    addPhotographer
                      ? 'border-teal-600 bg-teal-50/80 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                      : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        addPhotographer
                          ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                          : 'border-sand-300 dark:border-teal-700'
                      }`}
                    >
                      {addPhotographer && <Check className="h-3 w-3" />}
                    </span>
                    <Camera className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{t.calculator.addonPhotographer}</span>
                  </span>
                  <span className="shrink-0 font-bold text-teal-700 dark:text-teal-300">
                    +{formatPrice(ADDON_PHOTO_PER_DAY_IDR)}
                    <span className="font-normal opacity-75">{t.calculator.perDay}</span>
                  </span>
                </button>
              )}

              {!isDailyFlatService && (
                <>
                  <button
                    type="button"
                    onClick={() => setAdd4x4((v) => !v)}
                    aria-pressed={add4x4}
                    className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                      add4x4
                        ? 'border-teal-600 bg-teal-50/80 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                        : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          add4x4
                            ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                            : 'border-sand-300 dark:border-teal-700'
                        }`}
                      >
                        {add4x4 && <Check className="h-3 w-3" />}
                      </span>
                      <Car className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      <span>
                        {lang === 'id' ? 'Upgrade Mobil 4x4 Offroad' : '4x4 Offroad Vehicle Upgrade'}
                      </span>
                    </span>
                    <span className="shrink-0 font-bold text-teal-700 dark:text-teal-300">
                      +{formatPrice(ADDON_4X4_PER_TRIP_IDR)}
                      <span className="font-normal opacity-75">/trip</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAddAttire((v) => !v)}
                    aria-pressed={addAttire}
                    className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                      addAttire
                        ? 'border-teal-600 bg-teal-50/80 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                        : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          addAttire
                            ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                            : 'border-sand-300 dark:border-teal-700'
                        }`}
                      >
                        {addAttire && <Check className="h-3 w-3" />}
                      </span>
                      <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      <span>
                        {lang === 'id' ? 'Sewa Baju Adat Sumba' : 'Sumba Traditional Attire'}
                      </span>
                    </span>
                    <span className="shrink-0 font-bold text-teal-700 dark:text-teal-300">
                      +{formatPrice(ADDON_ATTIRE_PER_PAX_IDR)}
                      <span className="font-normal opacity-75">{t.calculator.perPerson}</span>
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setAddSeafood((v) => !v)}
                    aria-pressed={addSeafood}
                    className={`flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                      addSeafood
                        ? 'border-teal-600 bg-teal-50/80 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                        : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                    }`}
                  >
                    <span className="flex items-center gap-2 font-semibold">
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                          addSeafood
                            ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                            : 'border-sand-300 dark:border-teal-700'
                        }`}
                      >
                        {addSeafood && <Check className="h-3 w-3" />}
                      </span>
                      <Utensils className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                      <span>
                        {lang === 'id' ? 'Seafood Dinner Spesial' : 'Coastal Seafood Dinner'}
                      </span>
                    </span>
                    <span className="shrink-0 font-bold text-teal-700 dark:text-teal-300">
                      +{formatPrice(ADDON_SEAFOOD_PER_PAX_IDR)}
                      <span className="font-normal opacity-75">{t.calculator.perPerson}</span>
                    </span>
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Itemized Real-time Cost Breakdown + Transparent Formula */}
        <div className="space-y-2.5 rounded-2xl border border-teal-100 bg-teal-50/85 p-4 dark:border-teal-800/80 dark:bg-teal-900/35">
          <p className="text-[11px] font-bold uppercase tracking-wider text-teal-800 dark:text-teal-300">
            {t.calculator.breakdownTitle}
          </p>

          {/* Transparent Price Formula Box */}
          <div className="break-words rounded-xl border border-teal-200/70 bg-white/90 px-3 py-2 text-[11px] leading-relaxed text-ink-700 dark:border-teal-800/70 dark:bg-[#132023] dark:text-sand-200">
            <span className="font-bold text-teal-700 dark:text-teal-300">
              {t.v12.ux.formulaLabel}:{' '}
            </span>
            <span className="font-medium">{formulaEquation}</span>
          </div>

          <div className="space-y-1.5 text-xs text-ink-700 dark:text-sand-200">
            <div className="flex items-center justify-between gap-2">
              <span>
                {t.calculator.baseTripCost} ({days} {t.calculator.daysShort}
                {!isDailyFlatService ? ` × ${guests} ${lang === 'id' ? 'dewasa' : 'adult'}` : ''})
              </span>
              <span className="font-semibold text-ink-900 dark:text-sand-50">
                {formatPrice(pricing.adultBaseIdr)}
              </span>
            </div>

            {pricing.childBaseIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  {lang === 'id'
                    ? `Anak <12th (${childrenCount} × 70%)`
                    : `Children <12 (${childrenCount} × 70%)`}
                </span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.childBaseIdr)}
                </span>
              </div>
            )}

            {pricing.privateExtraIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>{t.calculator.privateAdjustment}</span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.privateExtraIdr)}
                </span>
              </div>
            )}

            {pricing.groupDiscountIdr > 0 && (
              <div className="flex items-center justify-between gap-2 text-emerald-700 dark:text-emerald-300">
                <span>{t.calculator.groupDiscount}</span>
                <span className="font-bold">-{formatPrice(pricing.groupDiscountIdr)}</span>
              </div>
            )}

            {pricing.guideAddonIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  {t.calculator.addonGuide} ({days} {t.calculator.daysShort})
                </span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.guideAddonIdr)}
                </span>
              </div>
            )}

            {pricing.photoAddonIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  {t.calculator.addonPhotographer} ({days} {t.calculator.daysShort})
                </span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.photoAddonIdr)}
                </span>
              </div>
            )}

            {pricing.offroadAddonIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>{lang === 'id' ? 'Upgrade Mobil 4x4 Offroad' : '4x4 Offroad Upgrade'}</span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.offroadAddonIdr)}
                </span>
              </div>
            )}

            {pricing.attireAddonIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  {lang === 'id' ? 'Baju Adat Sumba' : 'Traditional Attire'} ({totalTravelers} pax)
                </span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.attireAddonIdr)}
                </span>
              </div>
            )}

            {pricing.seafoodAddonIdr > 0 && (
              <div className="flex items-center justify-between gap-2">
                <span>
                  {lang === 'id' ? 'Seafood Dinner' : 'Seafood Dinner'} ({totalTravelers} pax)
                </span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  +{formatPrice(pricing.seafoodAddonIdr)}
                </span>
              </div>
            )}
          </div>

          <div className="flex items-baseline justify-between border-t border-teal-200/80 pt-2.5 dark:border-teal-800/80">
            <span className="text-xs font-bold text-teal-900 dark:text-teal-100">
              {t.calculator.estimatedTotal}
            </span>
            <span className="font-serif text-2xl font-bold text-teal-700 dark:text-teal-300">
              {formatPrice(pricing.totalIdr)}
            </span>
          </div>

          <p className="flex items-start gap-1.5 pt-1 text-[10.5px] leading-relaxed text-ink-500 dark:text-sand-300/75">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
            <span>{t.calculator.disclaimer}</span>
          </p>
        </div>

        {/* Collapsible Cancellation & Reschedule Policy Accordion right before Booking CTA (Trust Cue) */}
        <div className="overflow-hidden rounded-2xl border border-sand-200 bg-white dark:border-teal-800/70 dark:bg-[#1B2C30]">
          <button
            type="button"
            onClick={() => setPolicyOpen((v) => !v)}
            aria-expanded={policyOpen}
            className="flex min-h-[46px] w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-bold text-ink-800 transition hover:bg-sand-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500 dark:text-sand-100 dark:hover:bg-[#22393E]"
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>{cancellationPolicy.title[lang]}</span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-teal-600 transition-transform duration-200 dark:text-teal-400 ${
                policyOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {policyOpen && (
            <ul className="space-y-1.5 border-t border-sand-100 px-3.5 py-3 text-[11px] leading-relaxed text-ink-600 dark:border-teal-900/60 dark:text-sand-200">
              {cancellationPolicy.points.slice(0, 3).map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                  <span>{pt[lang]}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-2.5">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="teal-pill-btn min-h-[46px] w-full py-3 text-xs sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.calculator.cta}</span>
          </a>

          {!inModal && (
            <button
              type="button"
              onClick={() =>
                openChatWithContext({
                  packageName: pkg.title[lang],
                  serviceType: tripStyleLabel,
                  duration: `${durationText} (${formatReadableDate(startDate, lang)} – ${formatReadableDate(endDate, lang)})`,
                  priceIdr: pricing.totalIdr,
                })
              }
              className="sand-pill-btn w-full py-2.5 text-xs"
            >
              {lang === 'id' ? 'Tanya Dulu via Live Chat' : 'Ask via Mini Live Chat'}
            </button>
          )}

          <button
            type="button"
            onClick={() => toggleSaved(pkg.slug)}
            className={`flex w-full items-center justify-center gap-2 rounded-full border px-4 py-2.5 text-xs font-semibold transition ${
              saved
                ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950/80'
                : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500'
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} />
            <span>{saved ? t.detailPage.savedCta : t.detailPage.saveCta}</span>
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // MODE 2: QUICK ESTIMATOR WIDGET (Beranda / Explore)
  // =========================================================================
  return (
    <section
      aria-label={t.calculator.title}
      className="surface-card overflow-hidden p-5 sm:p-7"
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 lg:col-span-7">
          <div>
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-teal-700 dark:text-teal-300">
              <Calculator className="h-3.5 w-3.5" />
              <span>{t.calculator.eyebrow}</span>
            </p>
            <h2 className="mt-1 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-3xl">
              {t.calculator.title}
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-500 dark:text-sand-300/80 sm:text-sm">
              {t.calculator.subtitle}
            </p>
          </div>

          {/* Package / Route Selector */}
          <div>
            <label
              htmlFor="quick-calc-package"
              className="mb-1.5 block text-xs font-bold text-ink-700 dark:text-sand-200"
            >
              {t.calculator.packageSelectLabel}
            </label>
            <select
              id="quick-calc-package"
              value={selectedSlug}
              onChange={(e) => handlePackageChange(e.target.value)}
              className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-xs font-semibold text-ink-900 shadow-sm focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100 sm:text-sm"
            >
              <option value="custom">
                {t.calculator.customTripOption} — {formatPrice(CUSTOM_TRIP_PER_PAX_PER_DAY_IDR)}
                {t.calculator.perPerson}
                {t.calculator.perDay}
              </option>
              {tourPackages.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.title[lang]} ({item.durationLabel[lang]}) — {formatPrice(item.priceIdr)}
                </option>
              ))}
            </select>
          </div>

          {/* Date Range Picker */}
          <DateRangePicker
            todayIso={todayIso}
            startDate={startDate}
            endDate={endDate}
            onChange={handleDateChange}
          />

          {/* Trip Type + Pax Grid */}
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Trip Style Pills */}
            <div className="rounded-2xl border border-sand-200 bg-white p-3.5 dark:border-teal-800/70 dark:bg-[#1B2C30]">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
                {t.calculator.tripType}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {WIDGET_TRIP_STYLES.map((styleKey) => {
                  const active = tripStyle === styleKey;
                  return (
                    <button
                      key={styleKey}
                      type="button"
                      onClick={() => setTripStyle(styleKey)}
                      className={`rounded-full px-3 py-1.5 text-[11px] font-bold transition ${
                        active
                          ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                          : 'bg-sand-100 text-ink-700 hover:bg-teal-50 hover:text-teal-700 dark:bg-[#132023] dark:text-sand-200 dark:hover:bg-teal-900/50'
                      }`}
                    >
                      {t.explorePage.tripTypes[styleKey]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guests Stepper (Thumb-friendly 44x44px tap targets) */}
            <div className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-3 dark:border-teal-800/70 dark:bg-[#1B2C30]">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
                  {t.calculator.guests}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-ink-700 dark:text-sand-200">
                  {guests >= 4 && !isDailyFlatService
                    ? lang === 'id'
                      ? 'Hemat grup -10% aktif'
                      : '-10% group savings active'
                    : lang === 'id'
                      ? 'Dewasa / Anak'
                      : 'Travelers'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.max(1, g - 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#101C1F] dark:text-sand-100 dark:hover:bg-teal-900"
                  aria-label="Decrease travelers"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-7 text-center text-base font-bold text-ink-900 dark:text-sand-50">
                  {guests}
                </span>
                <button
                  type="button"
                  onClick={() => setGuests((g) => Math.min(20, g + 1))}
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-100 text-ink-900 transition hover:bg-teal-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:bg-[#101C1F] dark:text-sand-100 dark:hover:bg-teal-900"
                  aria-label="Increase travelers"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Optional Add-ons */}
          {(showGuideAddon || showPhotoAddon) && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {showGuideAddon && (
                <button
                  type="button"
                  onClick={() => setAddGuide((v) => !v)}
                  aria-pressed={addGuide}
                  className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                    addGuide
                      ? 'border-teal-600 bg-teal-50/85 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                      : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        addGuide
                          ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                          : 'border-sand-300 dark:border-teal-700'
                      }`}
                    >
                      {addGuide && <Check className="h-3 w-3" />}
                    </span>
                    <span className="truncate">{t.calculator.addonGuide}</span>
                  </span>
                  <span className="ml-2 shrink-0 font-bold text-teal-700 dark:text-teal-300">
                    +{formatPrice(ADDON_GUIDE_PER_DAY_IDR)}
                  </span>
                </button>
              )}

              {showPhotoAddon && (
                <button
                  type="button"
                  onClick={() => setAddPhotographer((v) => !v)}
                  aria-pressed={addPhotographer}
                  className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-left text-xs transition ${
                    addPhotographer
                      ? 'border-teal-600 bg-teal-50/85 text-teal-900 dark:border-teal-400 dark:bg-teal-900/50 dark:text-teal-100'
                      : 'border-sand-200 bg-white text-ink-700 hover:border-teal-300 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                  }`}
                >
                  <span className="flex items-center gap-2 font-semibold">
                    <span
                      className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                        addPhotographer
                          ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                          : 'border-sand-300 dark:border-teal-700'
                      }`}
                    >
                      {addPhotographer && <Check className="h-3 w-3" />}
                    </span>
                    <span className="truncate">{t.calculator.addonPhotographer}</span>
                  </span>
                  <span className="ml-2 shrink-0 font-bold text-teal-700 dark:text-teal-300">
                    +{formatPrice(ADDON_PHOTO_PER_DAY_IDR)}
                  </span>
                </button>
              )}
            </div>
          )}
        </div>

        {/* Right Live Estimate Summary Panel */}
        <div className="flex flex-col justify-between rounded-3xl border border-teal-200/70 bg-gradient-to-br from-teal-50 via-[#F2F9F9] to-sand-50 p-6 shadow-soft dark:border-teal-800/80 dark:from-[#153438] dark:via-[#142A2E] dark:to-[#132225] lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-teal-200/70 pb-4 dark:border-teal-800/70">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:text-teal-300">
                  {t.calculator.breakdownTitle}
                </p>
                <h3 className="mt-1 font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {packageDisplayName}
                </h3>
              </div>
              {activePkg && (
                <Link
                  href={`/packages/${activePkg.slug}`}
                  className="inline-flex shrink-0 items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-teal-700 shadow-sm transition hover:bg-white dark:bg-[#1B2C30] dark:text-teal-300 dark:hover:bg-[#22393E]"
                >
                  <span>{lang === 'id' ? 'Detail' : 'Details'}</span>
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              )}
            </div>

            {/* Schedule Chips */}
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="rounded-2xl bg-white/85 px-3 py-2.5 dark:bg-[#101D20]/80">
                <p className="flex items-center gap-1 text-[10px] font-bold uppercase text-ink-400 dark:text-sand-300/65">
                  <CalendarDays className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                  {t.calculator.tripDuration}
                </p>
                <p className="mt-0.5 font-bold text-ink-900 dark:text-sand-50">{durationText}</p>
                <p className="text-[10.5px] text-ink-500 dark:text-sand-300/75">
                  {formatReadableDate(startDate, lang)} – {formatReadableDate(endDate, lang)}
                </p>
              </div>
              <div className="rounded-2xl bg-white/85 px-3 py-2.5 dark:bg-[#101D20]/80">
                <p className="flex items-center gap-1 text-[10px] font-bold uppercase text-ink-400 dark:text-sand-300/65">
                  <Users className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                  {t.calculator.tripType}
                </p>
                <p className="mt-0.5 font-bold text-ink-900 dark:text-sand-50">{tripStyleLabel}</p>
                <p className="text-[10.5px] text-ink-500 dark:text-sand-300/75">
                  {guests} {lang === 'id' ? 'Orang' : 'Traveler(s)'}
                </p>
              </div>
            </div>

            {/* Transparent Formula Box */}
            <div className="rounded-2xl border border-teal-200/70 bg-white/90 px-3.5 py-2.5 text-[11px] leading-relaxed text-ink-700 dark:border-teal-800/70 dark:bg-[#101D20] dark:text-sand-200">
              <span className="font-bold text-teal-700 dark:text-teal-300">
                {t.v12.ux.formulaLabel}:{' '}
              </span>
              <span className="font-medium">{formulaEquation}</span>
            </div>

            {/* Line-item breakdown */}
            <div className="space-y-2 text-xs text-ink-700 dark:text-sand-200">
              <div className="flex items-center justify-between gap-2">
                <span>
                  {t.calculator.baseTripCost} ({days} {t.calculator.daysShort}
                  {!isDailyFlatService ? ` × ${guests} pax` : ''})
                </span>
                <span className="font-semibold text-ink-900 dark:text-sand-50">
                  {formatPrice(pricing.baseIdr)}
                </span>
              </div>

              {pricing.privateExtraIdr > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <span>{t.calculator.privateAdjustment}</span>
                  <span className="font-semibold text-ink-900 dark:text-sand-50">
                    +{formatPrice(pricing.privateExtraIdr)}
                  </span>
                </div>
              )}

              {pricing.groupDiscountIdr > 0 && (
                <div className="flex items-center justify-between gap-2 text-emerald-700 dark:text-emerald-300">
                  <span>{t.calculator.groupDiscount}</span>
                  <span className="font-bold">-{formatPrice(pricing.groupDiscountIdr)}</span>
                </div>
              )}

              {pricing.guideAddonIdr > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <span>
                    {t.calculator.addonGuide} ({days} {t.calculator.daysShort})
                  </span>
                  <span className="font-semibold text-ink-900 dark:text-sand-50">
                    +{formatPrice(pricing.guideAddonIdr)}
                  </span>
                </div>
              )}

              {pricing.photoAddonIdr > 0 && (
                <div className="flex items-center justify-between gap-2">
                  <span>
                    {t.calculator.addonPhotographer} ({days} {t.calculator.daysShort})
                  </span>
                  <span className="font-semibold text-ink-900 dark:text-sand-50">
                    +{formatPrice(pricing.photoAddonIdr)}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Total & WhatsApp CTA */}
          <div className="mt-5 space-y-3 border-t border-teal-200/80 pt-4 dark:border-teal-800/70">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-bold text-teal-900 dark:text-teal-100">
                {t.calculator.estimatedTotal}
              </span>
              <span className="font-serif text-3xl font-bold text-teal-700 dark:text-teal-300">
                {formatPrice(pricing.totalIdr)}
              </span>
            </div>

            <p className="flex items-start gap-1.5 text-[11px] leading-relaxed text-ink-500 dark:text-sand-300/75">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>{t.calculator.disclaimer}</span>
            </p>

            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="teal-pill-btn w-full py-3 text-xs sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.calculator.cta}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
