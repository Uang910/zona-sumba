'use client';

import React, { useState } from 'react';
import { Sun, CloudSun, Moon, Wind, ChevronDown } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { sumbaWeatherRegions } from '@/data/content';

export function SumbaWeatherCard() {
  const { lang, t } = useApp();
  const [regionIdx, setRegionIdx] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const current = sumbaWeatherRegions[regionIdx];

  const renderMainIcon = (icon: 'sun' | 'cloud-sun' | 'wind') => {
    if (icon === 'sun') {
      return <Sun className="h-12 w-12 text-amber-300 drop-shadow-[0_0_12px_rgba(252,211,77,0.55)]" />;
    }
    if (icon === 'wind') {
      return <Wind className="h-11 w-11 text-teal-100" />;
    }
    return <CloudSun className="h-12 w-12 text-amber-200" />;
  };

  const renderSmallIcon = (icon: 'sun' | 'cloud-sun' | 'moon') => {
    if (icon === 'sun') return <Sun className="h-5 w-5 text-amber-300" />;
    if (icon === 'moon') return <Moon className="h-5 w-5 text-amber-200" />;
    return <CloudSun className="h-5 w-5 text-amber-200" />;
  };

  return (
    <section
      aria-label={t.weather.title}
      className="relative overflow-hidden rounded-3xl border border-white/15 bg-gradient-to-br from-[#207B7D] via-[#1B6A6D] to-[#134E53] p-5 text-white shadow-card dark:border-teal-700/50 dark:from-[#1A6367] dark:via-[#144E52] dark:to-[#0E393D]"
    >
      {/* Subtle decorative radial highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-teal-300/20 blur-2xl"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3.5">
          {renderMainIcon(current.conditionIcon)}
          <div>
            <div className="text-4xl font-bold tracking-tight leading-none">
              {current.temp}°
            </div>
            <p className="mt-1 text-xs font-medium text-teal-100">
              {current.condition[lang]}
            </p>
          </div>
        </div>

        {/* Interactive Sumba Region Selector */}
        <div className="relative text-right">
          <button
            type="button"
            onClick={() => setDropdownOpen((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <span>{current.name[lang]}</span>
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
          <p className="mt-1.5 text-[11px] text-teal-100/90">{t.weather.updated}</p>

          {dropdownOpen && (
            <div className="absolute right-0 top-8 z-20 w-44 rounded-2xl border border-white/20 bg-teal-900/95 p-1.5 shadow-float backdrop-blur-md">
              {sumbaWeatherRegions.map((reg, idx) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => {
                    setRegionIdx(idx);
                    setDropdownOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                    idx === regionIdx
                      ? 'bg-teal-600 font-semibold text-white'
                      : 'text-teal-100 hover:bg-white/10'
                  }`}
                >
                  <span>{reg.name[lang]}</span>
                  <span>{reg.temp}°</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Hourly Forecast Strip */}
      <div className="relative mt-5 grid grid-cols-5 gap-2 border-t border-white/15 pt-4 text-center">
        {current.hourly.map((slot, idx) => (
          <div key={slot.time} className="flex flex-col items-center gap-1.5">
            <span className="text-[10.5px] font-medium text-teal-100/85">
              {idx === 0 ? t.weather.now : slot.time}
            </span>
            {renderSmallIcon(slot.icon)}
            <span className="text-xs font-bold">{slot.temp}°</span>
          </div>
        ))}
      </div>
    </section>
  );
}
