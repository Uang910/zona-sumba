'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Lock,
  MapPin,
  Compass,
  CheckCircle2,
  XCircle,
  ArrowRight,
  RotateCcw,
  Sparkles,
  Users,
  Clock,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { tourPackages, type TourPackage, type BilingualText } from '@/data/packages';
import { withBasePath } from '@/lib/assets';
import {
  addDays,
  formatMonthYear,
  formatReadableDate,
  getTodayLocal,
  parseIsoDate,
  toIsoDate,
} from '@/lib/date';

type RegionId = 'sumba-timur' | 'sumba-barat' | 'sumba-barat-daya' | 'sumba-overland';
type CustomerCategory = 'all' | 'private-tour' | 'open-trip' | 'group' | 'per-person';

interface PlannerDestination {
  id: string;
  name: BilingualText;
  tag: BilingualText;
  packageSlugs: string[];
}

interface PlannerRegion {
  id: RegionId;
  name: BilingualText;
  hub: BilingualText;
  destinations: PlannerDestination[];
}

const PLANNER_REGIONS: PlannerRegion[] = [
  {
    id: 'sumba-timur',
    name: { id: 'Sumba Timur', en: 'East Sumba' },
    hub: { id: 'Waingapu', en: 'Waingapu' },
    destinations: [
      {
        id: 'tanggedu',
        name: { id: 'Air Terjun Tanggedu', en: 'Tanggedu Waterfall' },
        tag: { id: 'Ngarai & Air Terjun', en: 'Canyon Waterfall' },
        packageSlugs: [
          'air-terjun-tanggedu',
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'wairinding',
        name: { id: 'Bukit Wairinding', en: 'Wairinding Hills' },
        tag: { id: 'Savana Ikonik', en: 'Iconic Savanna' },
        packageSlugs: [
          'bukit-wairinding',
          'sumba-quick-escape-3d2n',
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'tenau',
        name: { id: 'Bukit Tenau', en: 'Tenau Hills' },
        tag: { id: 'Sunrise & Tenun', en: 'Sunrise & Ikat' },
        packageSlugs: [
          'bukit-tenau-tenun-prailiu',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'puru-kambera',
        name: { id: 'Savana Puru Kambera', en: 'Puru Kambera Savanna' },
        tag: { id: 'Kuda Liar Sumba', en: 'Wild Horses' },
        packageSlugs: [
          'savana-tanarara-puru-kambera',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'walakiri',
        name: { id: 'Pantai Walakiri', en: 'Walakiri Beach' },
        tag: { id: 'Sunset Bakau Menari', en: 'Dancing Mangroves' },
        packageSlugs: [
          'pantai-walakiri-sunset',
          'sumba-quick-escape-3d2n',
          'open-trip-sumba-4d3n',
          'sumba-ultimate-7d6n',
        ],
      },
    ],
  },
  {
    id: 'sumba-barat',
    name: { id: 'Sumba Barat', en: 'West Sumba' },
    hub: { id: 'Waikabubak', en: 'Waikabubak' },
    destinations: [
      {
        id: 'lapopu',
        name: { id: 'Air Terjun Lapopu', en: 'Lapopu Waterfall' },
        tag: { id: 'Air Terjun Bertingkat', en: 'Tiered Waterfall' },
        packageSlugs: [
          'air-terjun-lapopu',
          'air-terjun-matayangu-weekacura',
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'prai-ijing',
        name: { id: 'Kampung Adat Prai Ijing', en: 'Prai Ijing Village' },
        tag: { id: 'Budaya Marapu', en: 'Marapu Heritage' },
        packageSlugs: [
          'kampung-adat-praijing',
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
    ],
  },
  {
    id: 'sumba-barat-daya',
    name: { id: 'Sumba Barat Daya', en: 'Southwest Sumba' },
    hub: { id: 'Tambolaka', en: 'Tambolaka' },
    destinations: [
      {
        id: 'weekuri',
        name: { id: 'Danau Weekuri', en: 'Weekuri Lagoon' },
        tag: { id: 'Laguna Air Asin', en: 'Saltwater Lagoon' },
        packageSlugs: [
          'pantai-bawana-weekuri',
          'sumba-quick-escape-3d2n',
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'mandorak',
        name: { id: 'Pantai Mandorak', en: 'Mandorak Beach' },
        tag: { id: 'Tebing Karang Biru', en: 'Turquoise Cove' },
        packageSlugs: [
          'pantai-bawana-weekuri',
          'sumba-quick-escape-3d2n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'ratenggaro',
        name: { id: 'Kampung Adat Ratenggaro', en: 'Ratenggaro Village' },
        tag: { id: 'Atap Menara & Megalitik', en: 'Megalithic Village' },
        packageSlugs: [
          'kampung-adat-ratenggaro',
          'sumba-quick-escape-3d2n',
          'open-trip-sumba-4d3n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'mbawana',
        name: { id: 'Pantai Mbawana', en: 'Mbawana Beach' },
        tag: { id: 'Tebing Cincin Karang', en: 'Iconic Cliff Arch' },
        packageSlugs: [
          'pantai-bawana-weekuri',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
    ],
  },
  {
    id: 'sumba-overland',
    name: { id: 'Sumba Overland', en: 'Sumba Overland' },
    hub: { id: 'Lintas Barat – Timur', en: 'West – East Route' },
    destinations: [
      {
        id: 'overland-quick',
        name: {
          id: 'Highlight 3H2M (Weekuri – Wairinding – Walakiri)',
          en: '3D2N Highlights (Weekuri – Wairinding – Walakiri)',
        },
        tag: { id: 'Padat Spot Foto', en: 'Photo-Packed' },
        packageSlugs: [
          'sumba-quick-escape-3d2n',
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
        ],
      },
      {
        id: 'overland-classic',
        name: {
          id: 'Rute Klasik 4H3M–5H4M (Ratenggaro – Lapopu – Tanggedu)',
          en: 'Classic 4D3N–5D4N (Ratenggaro – Lapopu – Tanggedu)',
        },
        tag: { id: 'Paling Favorit', en: 'Most Popular' },
        packageSlugs: [
          'open-trip-sumba-4d3n',
          'private-tour-sumba-5d4n',
          'sumba-ultimate-7d6n',
        ],
      },
      {
        id: 'overland-ultimate',
        name: {
          id: 'Eksplorasi Lengkap 7H6M (16 Destinasi Barat–Timur)',
          en: 'Ultimate 7D6N (16 West–East Destinations)',
        },
        tag: { id: 'Full Island', en: 'Full Island' },
        packageSlugs: [
          'sumba-ultimate-7d6n',
          'private-tour-sumba-5d4n',
          'open-trip-sumba-4d3n',
        ],
      },
    ],
  },
];

const CUSTOMER_CATEGORIES: { id: CustomerCategory; label: BilingualText }[] = [
  { id: 'all', label: { id: 'Semua', en: 'All' } },
  { id: 'private-tour', label: { id: 'Private Trip', en: 'Private Trip' } },
  { id: 'open-trip', label: { id: 'Open Trip', en: 'Open Trip' } },
  { id: 'group', label: { id: 'Group / Keluarga', en: 'Group / Family' } },
  { id: 'per-person', label: { id: 'Solo', en: 'Solo' } },
];

const WEEKDAYS_ID = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
const WEEKDAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

/**
 * Deterministic, realistic availability status (READY vs FULL) based on departure date & package.
 * Changes dynamically as the visitor selects different dates.
 */
function getTripAvailabilityStatus(dateIso: string, pkg: TourPackage): 'READY' | 'FULL' {
  const dt = parseIsoDate(dateIso);
  if (!dt) return 'READY';

  const day = dt.getDate();
  const month = dt.getMonth() + 1;
  const dow = dt.getDay(); // 0 = Sun, 5 = Fri, 6 = Sat

  let slugHash = 0;
  for (let i = 0; i < pkg.slug.length; i++) {
    slugHash = (slugHash * 31 + pkg.slug.charCodeAt(i)) % 97;
  }

  const isWeekend = dow === 0 || dow === 5 || dow === 6;
  const cycle = (slugHash + day * 3 + month * 5) % (isWeekend ? 3 : 4);

  // Realistic schedule: roughly 1 in 3 packages on peak weekends and 1 in 4 on weekdays show FULL
  return cycle === 0 ? 'FULL' : 'READY';
}

export function HomeTripPlanner() {
  const { lang, formatPrice } = useApp();

  const [todayIso, setTodayIso] = useState<string>('2026-12-28');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [viewYear, setViewYear] = useState<number>(2026);
  const [viewMonth, setViewMonth] = useState<number>(11); // 0-indexed (Dec)

  const [selectedRegionId, setSelectedRegionId] = useState<RegionId | null>(null);
  const [selectedDestId, setSelectedDestId] = useState<string | null>(null);
  const [customerCategory, setCustomerCategory] = useState<CustomerCategory>('all');

  useEffect(() => {
    const today = getTodayLocal();
    setTodayIso(toIsoDate(today));
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
  }, []);

  const todayDate = parseIsoDate(todayIso) ?? new Date();
  const canGoPrevMonth =
    viewYear > todayDate.getFullYear() ||
    (viewYear === todayDate.getFullYear() && viewMonth > todayDate.getMonth());

  const calendarCells = useMemo(() => {
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startWeekday = firstDay.getDay();
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const cells: (string | null)[] = [];
    for (let i = 0; i < startWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) {
      cells.push(toIsoDate(new Date(viewYear, viewMonth, d)));
    }
    return cells;
  }, [viewYear, viewMonth]);

  const handlePrevMonth = () => {
    if (!canGoPrevMonth) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDate = (iso: string) => {
    if (iso < todayIso) return;
    setSelectedDate(iso);
    setCalendarOpen(false);
    const parsed = parseIsoDate(iso);
    if (parsed) {
      setViewYear(parsed.getFullYear());
      setViewMonth(parsed.getMonth());
    }
  };

  const handleSelectRegion = (regionId: RegionId) => {
    if (!selectedDate) return;
    setSelectedRegionId(regionId);
    setSelectedDestId(null); // Strict reset so previous region's destination never persists
    setCustomerCategory('all');
  };

  const handleReset = () => {
    setSelectedDate('');
    setSelectedRegionId(null);
    setSelectedDestId(null);
    setCustomerCategory('all');
    setCalendarOpen(false);
  };

  const activeRegion = useMemo(
    () => PLANNER_REGIONS.find((r) => r.id === selectedRegionId) ?? null,
    [selectedRegionId]
  );

  const activeDestination = useMemo(
    () => activeRegion?.destinations.find((d) => d.id === selectedDestId) ?? null,
    [activeRegion, selectedDestId]
  );

  const matchedPackages = useMemo(() => {
    if (!selectedDate || !activeRegion || !activeDestination) return [];

    const ordered = activeDestination.packageSlugs
      .map((slug) => tourPackages.find((p) => p.slug === slug))
      .filter((p): p is TourPackage => Boolean(p));

    if (customerCategory === 'all') return ordered;
    return ordered.filter((pkg) => pkg.tripTypes.includes(customerCategory));
  }, [selectedDate, activeRegion, activeDestination, customerCategory]);

  const weekdays = lang === 'id' ? WEEKDAYS_ID : WEEKDAYS_EN;
  const quickDateOptions = useMemo(() => {
    const base = parseIsoDate(todayIso) ?? getTodayLocal();
    return [
      { label: lang === 'id' ? 'Besok' : 'Tomorrow', iso: toIsoDate(addDays(base, 1)) },
      { label: lang === 'id' ? '+3 Hari' : '+3 Days', iso: toIsoDate(addDays(base, 3)) },
      { label: lang === 'id' ? '+7 Hari' : '+7 Days', iso: toIsoDate(addDays(base, 7)) },
    ];
  }, [todayIso, lang]);

  const isDateChosen = Boolean(selectedDate);
  const isRegionChosen = Boolean(activeRegion);
  const isDestChosen = Boolean(activeDestination);

  return (
    <section
      aria-label={lang === 'id' ? 'Rencanakan & Cari Trip Sumba' : 'Plan & Find Your Sumba Trip'}
      className="surface-card overflow-hidden p-4 sm:p-5"
    >
      {/* Panel Header */}
      <div className="flex items-start justify-between gap-2 border-b border-sand-200/80 pb-3.5 dark:border-teal-900/70">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
            <Sparkles className="h-3 w-3" />
            {lang === 'id' ? 'Pencarian Cepat Bertahap' : 'Step-by-Step Trip Finder'}
          </span>
          <h2 className="mt-1 font-serif text-lg font-bold text-ink-900 dark:text-sand-50 sm:text-xl">
            {lang === 'id' ? 'Rencanakan & Cari Trip Sumba' : 'Plan & Find Your Sumba Trip'}
          </h2>
        </div>

        {isDateChosen && (
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[34px] items-center gap-1 rounded-full border border-sand-200 bg-white px-2.5 py-1 text-[11px] font-bold text-ink-600 transition hover:border-teal-300 hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* STEP 1 — TRIGGER AWAL WAJIB PILIH TANGGAL */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                isDateChosen
                  ? 'bg-teal-600 text-white dark:bg-teal-500'
                  : 'bg-teal-100 text-teal-800 ring-2 ring-teal-500/30 dark:bg-teal-900/70 dark:text-teal-200'
              }`}
            >
              1
            </span>
            <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
              {lang === 'id' ? 'Pilih Tanggal Keberangkatan' : 'Select Departure Date'}
              <span className="ml-1 text-rose-500">*</span>
            </p>
          </div>
          {isDateChosen && (
            <span className="text-[10.5px] font-bold text-teal-700 dark:text-teal-300">
              ✓ {formatReadableDate(selectedDate, lang)}
            </span>
          )}
        </div>

        {/* Date Trigger Button + Quick Shortcuts */}
        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => setCalendarOpen((v) => !v)}
            aria-expanded={calendarOpen}
            className={`flex min-h-[48px] w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
              isDateChosen
                ? 'border-teal-500 bg-teal-50/75 text-teal-900 dark:border-teal-400 dark:bg-teal-900/40 dark:text-teal-100'
                : 'border-sand-300 bg-white text-ink-700 hover:border-teal-400 dark:border-teal-800/80 dark:bg-[#1B2C30] dark:text-sand-200'
            }`}
          >
            <span className="flex items-center gap-2 text-xs font-semibold">
              <CalendarIcon className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
              <span>
                {isDateChosen
                  ? formatReadableDate(selectedDate, lang)
                  : lang === 'id'
                    ? 'Klik untuk pilih tanggal berangkat...'
                    : 'Tap to pick departure date...'}
              </span>
            </span>
            <span className="rounded-full bg-teal-600/10 px-2.5 py-0.5 text-[10.5px] font-bold text-teal-700 dark:bg-teal-400/15 dark:text-teal-300">
              {calendarOpen
                ? lang === 'id'
                  ? 'Tutup'
                  : 'Close'
                : lang === 'id'
                  ? 'Kalender'
                  : 'Calendar'}
            </span>
          </button>

          {/* Quick date pills (always future dates >= tomorrow) */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
              {lang === 'id' ? 'Cepat:' : 'Quick:'}
            </span>
            {quickDateOptions.map((opt) => {
              const active = selectedDate === opt.iso;
              return (
                <button
                  key={opt.iso}
                  type="button"
                  onClick={() => handleSelectDate(opt.iso)}
                  className={`min-h-[32px] rounded-full px-3 py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    active
                      ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                      : 'bg-sand-100 text-ink-700 hover:bg-teal-50 hover:text-teal-700 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:bg-teal-900/50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Calendar Popover with Strict Past-Date Disabled Validation */}
        {calendarOpen && (
          <div
            role="region"
            aria-label={lang === 'id' ? 'Kalender Tanggal Keberangkatan' : 'Departure Date Calendar'}
            className="rounded-2xl border border-sand-200 bg-white p-3 shadow-card dark:border-teal-800/80 dark:bg-[#132023]"
          >
            <div className="mb-2.5 flex items-center justify-between">
              <button
                type="button"
                onClick={handlePrevMonth}
                disabled={!canGoPrevMonth}
                aria-label={lang === 'id' ? 'Bulan sebelumnya' : 'Previous month'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-200 text-ink-700 transition hover:bg-sand-100 disabled:cursor-not-allowed disabled:opacity-35 dark:border-teal-800/70 dark:text-sand-200 dark:hover:bg-[#1C2F33]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
                {formatMonthYear(viewYear, viewMonth, lang)}
              </p>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label={lang === 'id' ? 'Bulan berikutnya' : 'Next month'}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-sand-200 text-ink-700 transition hover:bg-sand-100 dark:border-teal-800/70 dark:text-sand-200 dark:hover:bg-[#1C2F33]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mb-1 grid grid-cols-7 gap-1 text-center">
              {weekdays.map((wd) => (
                <span
                  key={wd}
                  className="text-[10px] font-bold uppercase text-ink-400 dark:text-sand-300/60"
                >
                  {wd}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-1">
              {calendarCells.map((cellIso, idx) => {
                if (!cellIso) return <div key={`empty-${idx}`} className="h-9" />;
                const dayNum = Number(cellIso.slice(-2));
                const isPast = cellIso < todayIso;
                const isToday = cellIso === todayIso;
                const isSelected = cellIso === selectedDate;

                return (
                  <button
                    key={cellIso}
                    type="button"
                    disabled={isPast}
                    data-planner-date={cellIso}
                    aria-disabled={isPast}
                    aria-pressed={isSelected}
                    onClick={() => handleSelectDate(cellIso)}
                    className={`flex h-9 w-full items-center justify-center rounded-xl text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      isPast
                        ? 'cursor-not-allowed text-ink-400/35 line-through dark:text-sand-300/20'
                        : isSelected
                          ? 'bg-teal-600 font-bold text-white shadow-sm dark:bg-teal-500'
                          : 'text-ink-900 hover:bg-teal-50 hover:text-teal-800 dark:text-sand-100 dark:hover:bg-[#1E3236]'
                    } ${
                      isToday && !isSelected
                        ? 'ring-1 ring-teal-500/70 dark:ring-teal-400/70'
                        : ''
                    }`}
                  >
                    {dayNum}
                  </button>
                );
              })}
            </div>

            <p className="mt-2.5 border-t border-sand-100 pt-2 text-[10.5px] text-ink-500 dark:border-teal-900/60 dark:text-sand-300/75">
              {lang === 'id'
                ? 'Tanggal yang sudah berlalu dinonaktifkan otomatis.'
                : 'Past dates before today are automatically disabled.'}
            </p>
          </div>
        )}
      </div>

      {/* STEP 2 (WILAYAH) + STEP 3 (DESTINASI OTOMATIS DI KOLOM SAMPING) */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {/* STEP 2: WILAYAH SUMBA */}
        <div
          className={`rounded-2xl border p-3 transition ${
            isDateChosen
              ? 'border-sand-200 bg-white dark:border-teal-900/70 dark:bg-[#18282C]'
              : 'border-dashed border-sand-300/90 bg-sand-100/60 dark:border-teal-900/50 dark:bg-[#111D20]/70'
          }`}
        >
          <div className="mb-2.5 flex items-center gap-2">
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-bold ${
                isRegionChosen
                  ? 'bg-teal-600 text-white dark:bg-teal-500'
                  : isDateChosen
                    ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-200'
                    : 'bg-sand-200 text-ink-500 dark:bg-[#1F3136] dark:text-sand-300/60'
              }`}
            >
              2
            </span>
            <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
              {lang === 'id' ? 'Pilih Wilayah Sumba' : 'Choose Sumba Region'}
            </p>
          </div>

          {!isDateChosen ? (
            <div className="flex min-h-[144px] flex-col items-center justify-center rounded-xl bg-sand-100/80 px-3 py-4 text-center dark:bg-[#142225]">
              <Lock className="h-4 w-4 text-ink-400 dark:text-sand-300/50" />
              <p className="mt-2 text-[11px] font-medium leading-relaxed text-ink-500 dark:text-sand-300/70">
                {lang === 'id'
                  ? 'Pilih tanggal keberangkatan terlebih dahulu'
                  : 'Please select a departure date first'}
              </p>
            </div>
          ) : (
            <div className="space-y-1.5" role="radiogroup" aria-label="Wilayah Sumba">
              {PLANNER_REGIONS.map((region) => {
                const active = selectedRegionId === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => handleSelectRegion(region.id)}
                    className={`flex min-h-[44px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      active
                        ? 'border-teal-600 bg-teal-600 text-white shadow-sm dark:border-teal-400 dark:bg-teal-500'
                        : 'border-sand-200 bg-sand-50/70 text-ink-800 hover:border-teal-400 hover:bg-teal-50/60 dark:border-teal-800/70 dark:bg-[#132023] dark:text-sand-100 dark:hover:border-teal-500'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{region.name[lang]}</p>
                      <p
                        className={`truncate text-[10px] ${
                          active
                            ? 'text-teal-100'
                            : 'text-ink-500 dark:text-sand-300/70'
                        }`}
                      >
                        {region.hub[lang]}
                      </p>
                    </div>
                    <ChevronRight
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? 'text-white' : 'text-teal-600 dark:text-teal-400'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* STEP 3: KOLOM SAMPING FILTER DESTINASI OTOMATIS */}
        <div
          className={`rounded-2xl border p-3 transition ${
            isRegionChosen
              ? 'border-sand-200 bg-white dark:border-teal-900/70 dark:bg-[#18282C]'
              : 'border-dashed border-sand-300/90 bg-sand-100/60 dark:border-teal-900/50 dark:bg-[#111D20]/70'
          }`}
        >
          <div className="mb-2.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10.5px] font-bold ${
                  isDestChosen
                    ? 'bg-teal-600 text-white dark:bg-teal-500'
                    : isRegionChosen
                      ? 'bg-teal-100 text-teal-800 dark:bg-teal-900/70 dark:text-teal-200'
                      : 'bg-sand-200 text-ink-500 dark:bg-[#1F3136] dark:text-sand-300/60'
                }`}
              >
                3
              </span>
              <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
                {lang === 'id' ? 'Pilih Destinasi' : 'Pick Destination'}
              </p>
            </div>
            {activeRegion && (
              <span className="truncate rounded-full bg-teal-50 px-2 py-0.5 text-[9.5px] font-bold text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
                {activeRegion.destinations.length} spot
              </span>
            )}
          </div>

          {!isDateChosen ? (
            <div className="flex min-h-[144px] flex-col items-center justify-center rounded-xl bg-sand-100/80 px-3 py-4 text-center dark:bg-[#142225]">
              <Lock className="h-4 w-4 text-ink-400 dark:text-sand-300/50" />
              <p className="mt-2 text-[11px] font-medium leading-relaxed text-ink-500 dark:text-sand-300/70">
                {lang === 'id'
                  ? 'Pilih tanggal keberangkatan terlebih dahulu'
                  : 'Select a departure date first'}
              </p>
            </div>
          ) : !activeRegion ? (
            <div className="flex min-h-[144px] flex-col items-center justify-center rounded-xl bg-sand-100/80 px-3 py-4 text-center dark:bg-[#142225]">
              <Compass className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <p className="mt-2 text-[11px] font-medium leading-relaxed text-ink-600 dark:text-sand-200">
                {lang === 'id'
                  ? 'Pilih wilayah di samping untuk menampilkan destinasi'
                  : 'Pick a region beside to filter destinations'}
              </p>
            </div>
          ) : (
            <div
              className="space-y-1.5"
              role="radiogroup"
              aria-label={lang === 'id' ? 'Destinasi Terfilter' : 'Filtered Destinations'}
            >
              {activeRegion.destinations.map((dest) => {
                const active = selectedDestId === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedDestId(dest.id)}
                    className={`flex min-h-[42px] w-full items-center gap-2 rounded-xl border px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                      active
                        ? 'border-teal-600 bg-teal-50 text-teal-950 ring-1 ring-teal-500/40 dark:border-teal-400 dark:bg-teal-900/55 dark:text-teal-50'
                        : 'border-sand-200 bg-sand-50/70 text-ink-800 hover:border-teal-400 dark:border-teal-800/70 dark:bg-[#132023] dark:text-sand-100 dark:hover:border-teal-500'
                    }`}
                  >
                    <MapPin
                      className={`h-3.5 w-3.5 shrink-0 ${
                        active ? 'text-teal-600 dark:text-teal-300' : 'text-teal-600/70 dark:text-teal-400/80'
                      }`}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-bold leading-snug">{dest.name[lang]}</p>
                      <p className="truncate text-[10px] text-ink-500 dark:text-sand-300/70">
                        {dest.tag[lang]}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* STEP 4 & 5: HASIL PAKET WISATA, KATEGORI PELANGGAN, STATUS READY/FULL & TOMBOL CEK DETAIL */}
      {isDateChosen && isRegionChosen && isDestChosen && activeDestination && (
        <div className="mt-4 space-y-3 border-t border-sand-200/80 pt-4 dark:border-teal-900/70 animate-fade-up">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-600 text-[10.5px] font-bold text-white dark:bg-teal-500">
                4
              </span>
              <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
                {lang === 'id' ? 'Paket Tersedia untuk' : 'Matching Trips for'}{' '}
                <span className="text-teal-700 dark:text-teal-300">
                  {activeDestination.name[lang]}
                </span>
              </p>
            </div>
            <span className="text-[10.5px] font-semibold text-ink-500 dark:text-sand-300/75">
              {formatReadableDate(selectedDate, lang)}
            </span>
          </div>

          {/* Customer Category Filter Pills */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Kategori Pelanggan">
            {CUSTOMER_CATEGORIES.map((cat) => {
              const active = customerCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCustomerCategory(cat.id)}
                  className={`min-h-[32px] rounded-full px-3 py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    active
                      ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                      : 'border border-sand-200 bg-white text-ink-700 hover:border-teal-300 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200'
                  }`}
                >
                  {cat.label[lang]}
                </button>
              );
            })}
          </div>

          {/* Package Results List */}
          {matchedPackages.length === 0 ? (
            <div className="rounded-2xl border border-sand-200 bg-sand-50/80 p-4 text-center dark:border-teal-900/70 dark:bg-[#142225]">
              <p className="text-xs font-semibold text-ink-700 dark:text-sand-200">
                {lang === 'id'
                  ? 'Belum ada paket kategori ini untuk spot tersebut.'
                  : 'No packages match this traveler category for this spot.'}
              </p>
              <button
                type="button"
                onClick={() => setCustomerCategory('all')}
                className="mt-2 text-xs font-bold text-teal-700 underline dark:text-teal-300"
              >
                {lang === 'id' ? 'Tampilkan Semua Kategori' : 'Show All Categories'}
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {matchedPackages.map((pkg) => {
                const status = getTripAvailabilityStatus(selectedDate, pkg);
                const isReady = status === 'READY';
                const detailHref = `/packages/${pkg.slug}?date=${encodeURIComponent(selectedDate)}`;

                return (
                  <article
                    key={pkg.slug}
                    className={`rounded-2xl border p-3 transition ${
                      isReady
                        ? 'border-sand-200/90 bg-white hover:border-teal-400 hover:shadow-sm dark:border-teal-800/80 dark:bg-[#1B2C30] dark:hover:border-teal-500'
                        : 'border-sand-200/80 bg-sand-50/80 dark:border-teal-900/60 dark:bg-[#142124]'
                    }`}
                  >
                    <div className="flex gap-3">
                      <img
                        src={withBasePath(pkg.image)}
                        alt={`${pkg.title[lang]} — ${pkg.location[lang]}`}
                        loading="lazy"
                        className={`h-20 w-20 shrink-0 rounded-xl object-cover ${
                          isReady ? '' : 'opacity-70 grayscale-[35%]'
                        }`}
                      />

                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-start justify-between gap-1.5">
                          <h3 className="line-clamp-2 font-serif text-sm font-bold leading-snug text-ink-900 dark:text-sand-50">
                            {pkg.title[lang]}
                          </h3>
                          <span
                            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider ${
                              isReady
                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300'
                                : 'bg-rose-100 text-rose-700 dark:bg-rose-950/80 dark:text-rose-300'
                            }`}
                          >
                            {isReady ? (
                              <CheckCircle2 className="h-3 w-3" />
                            ) : (
                              <XCircle className="h-3 w-3" />
                            )}
                            {status}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-[10.5px] text-ink-500 dark:text-sand-300/75">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                            {pkg.durationLabel[lang]}
                          </span>
                          <span>•</span>
                          <span className="inline-flex items-center gap-1">
                            <Users className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                            {pkg.tripTypes
                              .slice(0, 2)
                              .map((tt) =>
                                tt === 'private-tour'
                                  ? 'Private'
                                  : tt === 'open-trip'
                                    ? 'Open Trip'
                                    : tt === 'group'
                                      ? 'Group'
                                      : 'Solo'
                              )
                              .join(' · ')}
                          </span>
                        </div>

                        {/* Key Include Snippets */}
                        <ul className="space-y-0.5 pt-0.5">
                          {pkg.includes.slice(0, 2).map((inc, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-1.5 text-[10.5px] text-ink-600 dark:text-sand-200/90"
                            >
                              <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0 text-teal-600 dark:text-teal-400" />
                              <span className="line-clamp-1">{inc[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Price + Cek Detail CTA */}
                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-sand-200/70 pt-2.5 dark:border-teal-900/60">
                      <div>
                        <p className="text-[10px] text-ink-400 dark:text-sand-300/65">
                          {isReady
                            ? lang === 'id'
                              ? 'Estimasi mulai'
                              : 'Starts from'
                            : lang === 'id'
                              ? 'Penuh di tanggal ini'
                              : 'Full on this date'}
                        </p>
                        <p className="font-serif text-base font-bold text-teal-700 dark:text-teal-300">
                          {formatPrice(pkg.priceIdr)}{' '}
                          <span className="font-sans text-[10.5px] font-normal text-ink-400 dark:text-sand-300/65">
                            {pkg.priceUnit[lang]}
                          </span>
                        </p>
                      </div>

                      <Link
                        href={detailHref}
                        className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                          isReady
                            ? 'bg-teal-600 text-white shadow-sm hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400'
                            : 'border border-sand-300 bg-white text-ink-700 hover:border-teal-400 hover:text-teal-700 dark:border-teal-800 dark:bg-[#132023] dark:text-sand-200'
                        }`}
                      >
                        <span>{lang === 'id' ? 'Cek Detail' : 'View Details'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
