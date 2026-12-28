'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, ChevronDown } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function HomeDreamTourSearch() {
  const router = useRouter();
  const { lang } = useApp();

  const [category, setCategory] = useState<string>('all');
  const [destination, setDestination] = useState<string>('all');
  const [duration, setDuration] = useState<string>('all');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (category !== 'all') params.set('type', category);
    if (destination !== 'all') params.set('destination', destination);
    if (duration !== 'all') params.set('duration', duration);
    const qs = params.toString();
    router.push(qs ? `/explore?${qs}` : '/explore');
  };

  return (
    <section
      aria-label="Search Your Dream Tour"
      className="relative overflow-hidden bg-[#0288D1] text-white dark:bg-[#0A3752]"
      style={{
        backgroundImage:
          'radial-gradient(circle at 18% 20%, rgba(255,255,255,0.14) 0%, transparent 45%), radial-gradient(circle at 84% 80%, rgba(1,87,155,0.45) 0%, transparent 50%), repeating-linear-gradient(135deg, rgba(255,255,255,0.045) 0px, rgba(255,255,255,0.045) 2px, transparent 2px, transparent 14px)',
      }}
    >
      <div className="w-full px-4 py-7 sm:px-6 sm:py-8 lg:px-6">
        {/* Heading with Magnifying Glass Icon */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
          <h1 className="flex items-center gap-2.5 font-serif text-xl font-bold tracking-tight text-white sm:text-2xl">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white ring-1 ring-white/25">
              <Search className="h-4 w-4" />
            </span>
            <span>
              {lang === 'id' ? 'Search Your Dream Tour!' : 'Search Your Dream Tour!'}
            </span>
          </h1>
          <p className="text-xs font-medium text-sky-100/90 sm:text-sm">
            {lang === 'id'
              ? 'Pilih kategori, wilayah Sumba, dan durasi perjalanan Anda'
              : 'Pick your tour style, Sumba region, and trip duration'}
          </p>
        </div>

        {/* 3 Dropdowns + Split Orange/Blue Search Button */}
        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end"
        >
          {/* 1. Choose Category */}
          <div className="md:col-span-3">
            <label
              htmlFor="dream-category"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-sky-100"
            >
              {lang === 'id' ? 'Choose Category' : 'Choose Category'}
            </label>
            <div className="relative">
              <select
                id="dream-category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                className="h-[46px] w-full appearance-none rounded-xl border border-white/30 bg-white bg-none px-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm transition focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/40 dark:border-sky-800 dark:bg-[#0F2430] dark:text-slate-100"
              >
                <option value="all">
                  {lang === 'id' ? 'All Categories' : 'All Categories'}
                </option>
                <option value="private-tour">Private</option>
                <option value="group">Group Private</option>
                <option value="open-trip">Open Trip</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-sky-300" />
            </div>
          </div>

          {/* 2. Choose Destination */}
          <div className="md:col-span-3">
            <label
              htmlFor="dream-destination"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-sky-100"
            >
              {lang === 'id' ? 'Choose Destination' : 'Choose Destination'}
            </label>
            <div className="relative">
              <select
                id="dream-destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                className="h-[46px] w-full appearance-none rounded-xl border border-white/30 bg-white bg-none px-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm transition focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/40 dark:border-sky-800 dark:bg-[#0F2430] dark:text-slate-100"
              >
                <option value="all">All Destination</option>
                <option value="Sumba Timur">Sumba Timur</option>
                <option value="Sumba Barat">Sumba Barat</option>
                <option value="Sumba Barat Daya">Sumba Barat Daya</option>
                <option value="Seluruh Sumba">Sumba Overland</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-sky-300" />
            </div>
          </div>

          {/* 3. Choose Duration (Synced strictly to actual package durations in packages.ts) */}
          <div className="md:col-span-3">
            <label
              htmlFor="dream-duration"
              className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-sky-100"
            >
              {lang === 'id' ? 'Choose Duration' : 'Choose Duration'}
            </label>
            <div className="relative">
              <select
                id="dream-duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                style={{ WebkitAppearance: 'none', MozAppearance: 'none', appearance: 'none' }}
                className="h-[46px] w-full appearance-none rounded-xl border border-white/30 bg-white bg-none px-4 pr-10 text-sm font-semibold text-slate-800 shadow-sm transition focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/40 dark:border-sky-800 dark:bg-[#0F2430] dark:text-slate-100"
              >
                <option value="all">All Duration</option>
                <option value="half">
                  {lang === 'id' ? 'Half Day (4–5 Jam)' : 'Half Day (4–5 Hours)'}
                </option>
                <option value="1">{lang === 'id' ? '1 Hari' : '1 Day'}</option>
                <option value="3">
                  {lang === 'id' ? '3 Hari 2 Malam' : '3 Days 2 Nights'}
                </option>
                <option value="4">
                  {lang === 'id' ? '4 Hari 3 Malam' : '4 Days 3 Nights'}
                </option>
                <option value="5">
                  {lang === 'id' ? '5 Hari 4 Malam' : '5 Days 4 Nights'}
                </option>
                <option value="7">
                  {lang === 'id' ? '7 Hari 6 Malam' : '7 Days 6 Nights'}
                </option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-sky-300" />
            </div>
          </div>

          {/* 4. Split Orange Icon + Deep Blue Search CTA Button */}
          <div className="md:col-span-3">
            <button
              type="submit"
              className="group flex min-h-[46px] w-full overflow-hidden rounded-xl shadow-md transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <span className="flex w-12 shrink-0 items-center justify-center bg-[#F97316] text-white transition group-hover:bg-[#EA580C]">
                <Search className="h-5 w-5" />
              </span>
              <span className="flex flex-1 items-center justify-center bg-[#01579B] px-5 text-sm font-bold tracking-wide text-white transition group-hover:bg-[#014377] dark:bg-[#0288D1] dark:group-hover:bg-[#0277BD]">
                {lang === 'id' ? 'Search' : 'Search'}
              </span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
