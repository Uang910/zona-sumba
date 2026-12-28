'use client';

import React from 'react';
import { Award, Compass, Home, ShieldCheck, Car, Sparkles } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { localPartners } from '@/data/content';

const ICONS = [Award, Sparkles, Home, Compass, Car, ShieldCheck];

export function LocalPartnersStrip() {
  const { lang, t } = useApp();

  return (
    <section
      aria-label={t.v12.partnersTitle}
      className="mt-10 w-full px-4 sm:px-5 lg:px-6"
    >
      <div className="surface-card px-5 py-6 sm:px-8">
        <p className="text-center text-[11px] font-bold uppercase tracking-[0.2em] text-ink-400 dark:text-teal-300/80">
          {t.v12.partnersTitle}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {localPartners.map((partner, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div
                key={partner.id}
                className="group flex flex-col items-center justify-center rounded-2xl border border-sand-200/80 bg-white/80 px-3 py-3.5 text-center transition hover:border-teal-300 hover:bg-teal-50/40 dark:border-teal-900/60 dark:bg-[#1A2B2F]/80 dark:hover:border-teal-600/70 dark:hover:bg-teal-900/35"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sand-100 text-teal-700 transition group-hover:bg-teal-600 group-hover:text-white dark:bg-[#122024] dark:text-teal-300 dark:group-hover:bg-teal-500 dark:group-hover:text-white">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="mt-2 font-serif text-xs font-bold text-ink-900 dark:text-sand-100">
                  {partner.name}
                </p>
                <p className="mt-0.5 text-[10px] text-ink-400 dark:text-sand-300/65">
                  {partner.tagline[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
