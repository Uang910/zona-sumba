'use client';

import React from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import { useApp, type ThemePreference } from '@/context/AppContext';

export function ThemeToggle({ variant = 'header' }: { variant?: 'header' | 'drawer' }) {
  const { theme, resolvedTheme, setTheme, t } = useApp();

  const options: { value: ThemePreference; label: string; icon: typeof Sun }[] = [
    { value: 'light', label: t.theme.light, icon: Sun },
    { value: 'dark', label: t.theme.dark, icon: Moon },
    { value: 'system', label: t.theme.system, icon: Monitor },
  ];

  if (variant === 'drawer') {
    return (
      <div className="col-span-2 flex items-center justify-between gap-2 rounded-2xl border border-sand-200 bg-white px-3.5 py-2 dark:border-teal-800/60 dark:bg-[#1B2C30]">
        <span className="text-xs font-semibold text-ink-700 dark:text-sand-200">
          {t.theme.label}
        </span>
        <div
          role="group"
          aria-label={t.theme.label}
          className="flex items-center gap-1 rounded-full bg-sand-100 p-1 dark:bg-[#101C1F]"
        >
          {options.map((opt) => {
            const Icon = opt.icon;
            const active = theme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setTheme(opt.value)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                  active
                    ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                    : 'text-ink-500 hover:text-ink-900 dark:text-sand-300 dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Header variant: compact 1-tap toggle on tiny mobile (<sm), full 3-way Light/Dark/System pill on sm+
  return (
    <>
      {/* Mobile 1-tap Sun/Moon quick toggle */}
      <button
        type="button"
        onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-ink-700 shadow-sm transition hover:border-teal-400 hover:bg-teal-50 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#152326] dark:text-amber-300 dark:hover:bg-[#1C2F33] sm:hidden"
        aria-label={
          resolvedTheme === 'dark'
            ? `${t.theme.label}: ${t.theme.light}`
            : `${t.theme.label}: ${t.theme.dark}`
        }
        title={resolvedTheme === 'dark' ? t.theme.light : t.theme.dark}
      >
        {resolvedTheme === 'dark' ? (
          <Sun className="h-4 w-4 text-amber-300" />
        ) : (
          <Moon className="h-4 w-4 text-teal-700" />
        )}
      </button>

      {/* Desktop & Tablet 3-way Light / Dark / System segmented pill */}
      <div
        role="group"
        aria-label={t.theme.label}
        className="hidden items-center rounded-full border border-slate-200/90 bg-slate-50 p-0.5 shadow-sm dark:border-teal-800/70 dark:bg-[#152326] sm:flex"
      >
        {options.map((opt) => {
          const Icon = opt.icon;
          const active = theme === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => setTheme(opt.value)}
              aria-label={opt.label}
              aria-pressed={active}
              title={opt.label}
              className={`flex h-7 w-7 items-center justify-center rounded-full transition-all ${
                active
                  ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500 dark:text-white'
                  : 'text-slate-500 hover:text-teal-700 dark:text-sand-300 dark:hover:text-teal-300'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
            </button>
          );
        })}
      </div>
    </>
  );
}
