'use client';

import React, { useState } from 'react';
import {
  UserCheck,
  Star,
  MapPin,
  Globe,
  Award,
  MessageCircle,
  Camera,
  Compass,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { guideProfiles } from '@/data/content';
import { withBasePath } from '@/lib/assets';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export function GuidesClient() {
  const { lang, t, formatPrice } = useApp();
  const [filter, setFilter] = useState<'all' | 'guide' | 'photographer'>('all');

  const filtered =
    filter === 'all' ? guideProfiles : guideProfiles.filter((g) => g.category === filter);

  return (
    <div className="space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.guides }]} />

      {/* Header */}
      <section className="surface-card p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
          <UserCheck className="h-3.5 w-3.5" />
          Native Sumbanese Team
        </span>
        <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
          {t.v12.guidesTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
          {t.v12.guidesSubtitle}
        </p>

        {/* Filter Chips */}
        <div className="mt-6 flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: t.v12.allTeam },
              { id: 'guide', label: t.v12.onlyGuides },
              { id: 'photographer', label: t.v12.onlyPhotographers },
            ] as const
          ).map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-teal-600 text-white shadow-teal dark:bg-teal-500'
                    : 'border border-sand-200 bg-white text-ink-700 hover:border-teal-300 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500 dark:hover:text-teal-300'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Guide & Photographer Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {filtered.map((person) => {
          const waUrl = buildPackageBookingUrl({
            lang,
            packageName: `${person.name} (${person.role[lang]})`,
            serviceType: person.category === 'guide' ? t.v12.onlyGuides : t.v12.onlyPhotographers,
            priceIdr: person.dailyRateIdr,
          });

          return (
            <article key={person.id} className="surface-card-hover flex flex-col justify-between p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5">
                    <img
                      src={withBasePath(person.avatar)}
                      alt={`${person.name} — ${person.role[lang]}`}
                      loading="lazy"
                      className="h-16 w-16 shrink-0 rounded-2xl border-2 border-teal-100 object-cover shadow-sm dark:border-teal-800"
                    />
                    <div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-[10px] font-bold text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
                        {person.category === 'guide' ? (
                          <Compass className="h-3 w-3" />
                        ) : (
                          <Camera className="h-3 w-3" />
                        )}
                        {person.category === 'guide' ? t.v12.onlyGuides : t.v12.onlyPhotographers}
                      </span>
                      <h2 className="mt-1 font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                        {person.name}
                      </h2>
                      <p className="text-xs font-medium text-teal-700 dark:text-teal-300">
                        {person.role[lang]}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {person.rating.toFixed(1)}
                  </span>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-ink-600 dark:text-sand-200">
                  {person.bio[lang]}
                </p>

                {person.greeting && (
                  <blockquote className="mt-3 rounded-2xl border-l-2 border-teal-500 bg-teal-50/70 px-3.5 py-2.5 text-[11.5px] italic leading-relaxed text-teal-900 dark:border-teal-400 dark:bg-teal-950/45 dark:text-teal-100">
                    &ldquo;{person.greeting[lang]}&rdquo;
                  </blockquote>
                )}

                {/* Metrics Row */}
                <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-sand-100/80 p-3 text-center dark:bg-[#1B2C30]">
                  <div>
                    <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
                      {person.experienceYears} {lang === 'id' ? 'Thn' : 'Yrs'}
                    </p>
                    <p className="text-[10px] text-ink-400 dark:text-sand-300/65">
                      {t.v12.experienceLabel}
                    </p>
                  </div>
                  <div className="border-x border-sand-200 dark:border-teal-900/70">
                    <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
                      {person.tripsCompleted}+
                    </p>
                    <p className="text-[10px] text-ink-400 dark:text-sand-300/65">
                      {t.v12.tripsLabel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-ink-900 dark:text-sand-50">
                      {person.languages.length}
                    </p>
                    <p className="text-[10px] text-ink-400 dark:text-sand-300/65">
                      {t.v12.languagesLabel}
                    </p>
                  </div>
                </div>

                {/* Location & Languages */}
                <div className="mt-3.5 space-y-1.5 text-xs text-ink-500 dark:text-sand-300/80">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{person.base}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Globe className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                    <span>{person.languages.join(' · ')}</span>
                  </p>
                </div>

                {/* Specialties */}
                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {person.specialties.map((spec, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 rounded-full border border-sand-200 bg-white px-2.5 py-1 text-[10.5px] font-semibold text-ink-700 dark:border-teal-800/70 dark:bg-[#132023] dark:text-sand-200"
                    >
                      <Award className="h-3 w-3 text-teal-600 dark:text-teal-400" />
                      {spec[lang]}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-sand-200/80 pt-4 dark:border-teal-900/60">
                <div>
                  <p className="text-[10.5px] text-ink-400 dark:text-sand-300/65">
                    {t.services.startingFrom}
                  </p>
                  <p className="text-base font-bold text-teal-700 dark:text-teal-300">
                    {formatPrice(person.dailyRateIdr)}{' '}
                    <span className="text-xs font-normal text-ink-400 dark:text-sand-300/65">
                      {t.calculator.perDay}
                    </span>
                  </p>
                </div>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="teal-pill-btn !px-4 !py-2.5 text-xs"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t.v12.bookPerson}</span>
                </a>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
