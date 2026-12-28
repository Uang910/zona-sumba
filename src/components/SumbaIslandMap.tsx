'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, MapPin, Navigation } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { withBasePath } from '@/lib/assets';

interface MapSpot {
  slug: string;
  label: { id: string; en: string };
  region: string;
  image: string;
  // Position on the map canvas (%)
  pinX: number;
  pinY: number;
  cardClass: string;
}

const MAP_SPOTS: MapSpot[] = [
  {
    slug: 'kampung-adat-ratenggaro',
    label: { id: 'Ratenggaro', en: 'Ratenggaro' },
    region: 'Sumba Barat Daya',
    image: '/images/ratenggaro-village.jpg',
    pinX: 20,
    pinY: 44,
    cardClass: 'left-3 top-3',
  },
  {
    slug: 'air-terjun-tanggedu',
    label: { id: 'Tanggedu', en: 'Tanggedu' },
    region: 'Sumba Timur',
    image: '/images/tanggedu-waterfall.jpg',
    pinX: 66,
    pinY: 34,
    cardClass: 'right-3 top-14',
  },
  {
    slug: 'bukit-wairinding',
    label: { id: 'Wairinding', en: 'Wairinding' },
    region: 'Sumba Timur',
    image: '/images/wairinding-savana.jpg',
    pinX: 55,
    pinY: 58,
    cardClass: 'left-3 bottom-14',
  },
  {
    slug: 'pantai-walakiri-sunset',
    label: { id: 'Walakiri', en: 'Walakiri' },
    region: 'Sumba Timur',
    image: '/images/walakiri-sunset.jpg',
    pinX: 80,
    pinY: 56,
    cardClass: 'hidden',
  },
];

export function SumbaIslandMap() {
  const { lang, t } = useApp();
  const [activeSlug, setActiveSlug] = useState<string>('bukit-wairinding');
  const activeSpot = MAP_SPOTS.find((s) => s.slug === activeSlug) ?? MAP_SPOTS[2];

  return (
    <section className="surface-card p-5">
      <div className="mb-3.5 flex items-center justify-between">
        <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
          {t.map.title}
        </h2>
        <Link
          href="/explore"
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-teal-700 transition hover:text-teal-900 dark:text-teal-300 dark:hover:text-teal-200"
        >
          <span>{t.map.viewAll}</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Illustrated Sumba Island Map Canvas (styled faithfully after reference) */}
      <div className="relative h-[265px] w-full overflow-hidden rounded-[22px] bg-gradient-to-br from-[#6FC0BE] via-[#4EA9A8] to-[#2B8286] shadow-inner dark:from-[#26696B] dark:via-[#1D5558] dark:to-[#133B3F]">
        {/* Stylized Ocean Wave Contours & Sumba Island Silhouette SVG */}
        <svg
          viewBox="0 0 400 265"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="Map of Sumba Island"
        >
          {/* Shallow turquoise reef aura */}
          <path
            d="M36 108C58 76 112 64 166 78C214 90 250 72 292 84C334 96 368 134 358 172C348 206 306 226 260 218C212 210 176 184 128 182C80 180 28 150 36 108Z"
            fill="#8ED4CF"
            fillOpacity="0.42"
          />
          {/* Main Sumba Island Landmass */}
          <path
            d="M52 112C70 86 114 78 164 90C208 100 244 86 286 98C324 109 348 139 340 168C332 195 294 210 254 202C210 194 178 169 132 167C86 165 44 142 52 112Z"
            fill="url(#sumbaLand)"
            stroke="#CBE9DB"
            strokeWidth="2"
          />
          {/* Highland Savanna Contours */}
          <path
            d="M116 118C146 108 184 114 222 122C258 130 296 124 316 148C304 176 266 186 228 176C188 166 150 152 116 146C106 138 106 124 116 118Z"
            fill="#78A776"
            fillOpacity="0.52"
          />
          <path
            d="M178 128C210 124 252 132 278 148C268 164 238 168 208 158C184 150 170 138 178 128Z"
            fill="#BFA77A"
            fillOpacity="0.45"
          />

          {/* Dashed Overland Route Line */}
          <path
            d="M82 116 Q 150 152, 220 150 T 266 94 T 318 146"
            stroke="#FAF8F4"
            strokeWidth="2.2"
            strokeDasharray="5 5"
            strokeLinecap="round"
            opacity="0.92"
          />

          <defs>
            <linearGradient id="sumbaLand" x1="52" y1="84" x2="342" y2="205" gradientUnits="userSpaceOnUse">
              <stop stopColor="#5D9B74" />
              <stop offset="0.52" stopColor="#7DA874" />
              <stop offset="1" stopColor="#4F8A6C" />
            </linearGradient>
          </defs>
        </svg>

        {/* Top-right Compass Arrow */}
        <Link
          href="/explore"
          aria-label="Open full destination list"
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#FAF8F4]/95 text-teal-700 shadow-sm transition hover:scale-105 hover:bg-white dark:bg-[#152326]/95 dark:text-teal-300 dark:hover:bg-[#1C2F33]"
        >
          <Navigation className="h-3.5 w-3.5 fill-current" />
        </Link>

        {/* Interactive Map Dots */}
        {MAP_SPOTS.map((spot) => {
          const isSelected = spot.slug === activeSlug;
          return (
            <button
              key={spot.slug}
              type="button"
              onClick={() => setActiveSlug(spot.slug)}
              style={{ left: `${spot.pinX}%`, top: `${spot.pinY}%` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white transition-transform ${
                isSelected
                  ? 'scale-125 bg-teal-700 shadow-teal z-20'
                  : 'bg-teal-500/90 hover:scale-110 z-10'
              }`}
              title={spot.label[lang]}
              aria-label={spot.label[lang]}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </button>
          );
        })}

        {/* Floating Photo Thumbnail Pins (matching ZONA SUMBA.jpg style!) */}
        {MAP_SPOTS.slice(0, 3).map((spot) => {
          const isSelected = spot.slug === activeSlug;
          return (
            <Link
              key={`thumb-${spot.slug}`}
              href={`/packages/${spot.slug}`}
              onMouseEnter={() => setActiveSlug(spot.slug)}
              className={`group absolute ${spot.cardClass} z-20 flex flex-col overflow-hidden rounded-2xl border-2 bg-[#FAF8F4] shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card dark:bg-[#152326] ${
                isSelected
                  ? 'border-teal-600 ring-2 ring-teal-500/30 dark:border-teal-400'
                  : 'border-white/95 dark:border-teal-800/80'
              }`}
            >
              <div className="h-11 w-24 overflow-hidden">
                <img
                  src={withBasePath(spot.image)}
                  alt={`${spot.label[lang]} — ${spot.region}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                />
              </div>
              <div className="flex items-center gap-1 px-2 py-1 text-[10px] font-bold text-ink-900 dark:text-sand-100">
                <MapPin className="h-2.5 w-2.5 shrink-0 text-teal-600 dark:text-teal-400" />
                <span className="truncate">{spot.label[lang]}</span>
              </div>
            </Link>
          );
        })}

        {/* Bottom-right Explore Map Pill Button */}
        <Link
          href="/explore"
          className="absolute bottom-3 right-3 z-20 inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F4]/95 px-3.5 py-2 text-[11px] font-bold text-ink-900 shadow-md transition hover:bg-white hover:text-teal-700 dark:bg-[#152326]/95 dark:text-sand-100 dark:hover:bg-[#1E3236] dark:hover:text-teal-300"
        >
          <Navigation className="h-3 w-3 text-teal-600 dark:text-teal-400" />
          <span>{t.map.exploreMap}</span>
        </Link>
      </div>

      {/* Selected Spot Mini Footer */}
      <div className="mt-3 flex items-center justify-between rounded-2xl bg-sand-100/80 px-3.5 py-2 text-xs dark:bg-[#1B2C30]">
        <div className="flex min-w-0 items-center gap-2">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
          <span className="truncate font-semibold text-ink-900 dark:text-sand-100">
            {activeSpot.label[lang]}
          </span>
          <span className="hidden text-ink-400 dark:text-sand-300/60 sm:inline">
            · {activeSpot.region}
          </span>
        </div>
        <Link
          href={`/packages/${activeSpot.slug}`}
          className="shrink-0 font-bold text-teal-700 hover:underline dark:text-teal-300"
        >
          {t.map.viewDetail} →
        </Link>
      </div>
    </section>
  );
}
