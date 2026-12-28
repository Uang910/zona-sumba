'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  Heart,
  Trash2,
  MessageCircle,
  Compass,
  Clock,
  MapPin,
  Scale,
  Check,
  CheckCircle2,
  XCircle,
  X,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { tourPackages } from '@/data/packages';
import { withBasePath } from '@/lib/assets';
import {
  buildComparisonWhatsAppUrl,
  buildPackageBookingUrl,
  buildSavedListWhatsAppUrl,
} from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export default function SavedPage() {
  const { lang, t, formatPrice, savedSlugs, removeSaved, clearSaved } = useApp();
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);

  const savedPackages = tourPackages.filter((pkg) => savedSlugs.includes(pkg.slug));
  const totalIdr = savedPackages.reduce((acc, p) => acc + p.priceIdr, 0);

  // Keep compareSlugs synced if a saved package is removed
  useEffect(() => {
    setCompareSlugs((prev) => prev.filter((slug) => savedSlugs.includes(slug)));
  }, [savedSlugs]);

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) => {
      if (prev.includes(slug)) {
        return prev.filter((s) => s !== slug);
      }
      if (prev.length >= 3) return prev;
      return [...prev, slug];
    });
  };

  const comparedPackages = savedPackages.filter((pkg) => compareSlugs.includes(pkg.slug));

  const bookAllUrl = buildSavedListWhatsAppUrl(
    savedPackages.map((p) => ({
      title: p.title[lang],
      priceIdr: p.priceIdr,
      duration: p.durationLabel[lang],
    })),
    lang
  );

  const compareWaUrl = buildComparisonWhatsAppUrl(
    comparedPackages.map((p) => ({
      title: p.title[lang],
      priceIdr: p.priceIdr,
      duration: p.durationLabel[lang],
    })),
    lang
  );

  return (
    <div className="space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.saved }]} />

      <section className="surface-card p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:bg-rose-950/60 dark:text-rose-300">
              <Heart className="h-3.5 w-3.5 fill-current" />
              {savedPackages.length} {lang === 'id' ? 'Tersimpan' : 'Saved'}
            </span>
            <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
              {t.savedPage.title}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
              {t.savedPage.subtitle}
            </p>
          </div>

          {savedPackages.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 self-start sm:self-auto">
              {savedPackages.length >= 2 && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3.5 py-2 text-xs font-bold text-teal-800 dark:bg-teal-900/60 dark:text-teal-200">
                  <Scale className="h-3.5 w-3.5" />
                  <span>
                    {t.v12.ux.compareToggle}: {compareSlugs.length}/3
                  </span>
                </span>
              )}
              <button
                type="button"
                onClick={clearSaved}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-700 transition hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:border-rose-900/70 dark:bg-rose-950/50 dark:text-rose-300 dark:hover:bg-rose-950/80"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span>{t.savedPage.clearAll}</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {savedPackages.length === 0 ? (
        <section className="surface-card flex flex-col items-center justify-center p-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/60 dark:text-teal-300">
            <Heart className="h-8 w-8" />
          </div>
          <h2 className="mt-4 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
            {t.savedPage.emptyTitle}
          </h2>
          <p className="mt-2 max-w-md text-sm text-ink-500 dark:text-sand-300/80">
            {t.savedPage.emptySub}
          </p>
          <Link href="/explore" className="teal-pill-btn mt-6 text-sm">
            <Compass className="h-4 w-4" />
            <span>{t.savedPage.emptyCta}</span>
          </Link>
        </section>
      ) : (
        <>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Saved Items List with Compare Checkboxes */}
            <div className="min-w-0 space-y-4 lg:col-span-8">
              {savedPackages.length >= 2 && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-teal-200/70 bg-teal-50/75 px-4 py-3 text-xs text-teal-900 dark:border-teal-800/70 dark:bg-teal-900/35 dark:text-teal-100">
                  <span className="flex items-center gap-2 font-medium">
                    <Scale className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-300" />
                    <span>{t.v12.ux.compareSubtitle}</span>
                  </span>
                  {compareSlugs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setCompareSlugs([])}
                      className="font-bold text-teal-700 hover:underline dark:text-teal-300"
                    >
                      {t.v12.ux.compareClear}
                    </button>
                  )}
                </div>
              )}

              {savedPackages.map((pkg) => {
                const isCompared = compareSlugs.includes(pkg.slug);
                const disableMoreCompare = !isCompared && compareSlugs.length >= 3;
                const waUrl = buildPackageBookingUrl({
                  lang,
                  packageName: pkg.title[lang],
                  duration: pkg.durationLabel[lang],
                  priceIdr: pkg.priceIdr,
                });

                return (
                  <article
                    key={pkg.slug}
                    className={`surface-card-hover flex flex-col gap-4 p-4 sm:flex-row sm:items-center ${
                      isCompared ? 'ring-2 ring-teal-500/60 dark:ring-teal-400/70' : ''
                    }`}
                  >
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="h-40 w-full shrink-0 overflow-hidden rounded-2xl sm:h-32 sm:w-44"
                    >
                      <img
                        src={withBasePath(pkg.image)}
                        alt={`${pkg.title[lang]} — ${pkg.location[lang]}`}
                        loading="lazy"
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                    </Link>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[10.5px] font-bold text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
                          {t.explorePage.categories[pkg.category]}
                        </span>

                        {/* Compare Checkbox Toggle */}
                        <button
                          type="button"
                          onClick={() => toggleCompare(pkg.slug)}
                          disabled={disableMoreCompare}
                          aria-pressed={isCompared}
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 disabled:cursor-not-allowed disabled:opacity-45 ${
                            isCompared
                              ? 'border-teal-600 bg-teal-600 text-white dark:border-teal-400 dark:bg-teal-500'
                              : 'border-sand-300 bg-white text-ink-700 hover:border-teal-400 hover:text-teal-700 dark:border-teal-800 dark:bg-[#1B2C30] dark:text-sand-200 dark:hover:border-teal-500'
                          }`}
                        >
                          <span
                            className={`flex h-3.5 w-3.5 items-center justify-center rounded border ${
                              isCompared
                                ? 'border-white bg-white/20'
                                : 'border-ink-400/50 dark:border-sand-300/40'
                            }`}
                          >
                            {isCompared && <Check className="h-2.5 w-2.5" />}
                          </span>
                          <span>
                            {isCompared ? t.v12.ux.compareSelected : t.v12.ux.compareToggle}
                          </span>
                        </button>
                      </div>

                      <Link href={`/packages/${pkg.slug}`}>
                        <h2 className="font-serif text-lg font-bold text-ink-900 hover:text-teal-700 dark:text-sand-50 dark:hover:text-teal-300">
                          {pkg.title[lang]}
                        </h2>
                      </Link>
                      <div className="flex flex-wrap items-center gap-3 text-xs text-ink-500 dark:text-sand-300/80">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                          {pkg.location[lang]}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                          {pkg.durationLabel[lang]}
                        </span>
                      </div>
                      <p className="pt-1 text-base font-bold text-teal-700 dark:text-teal-300">
                        {formatPrice(pkg.priceIdr)}{' '}
                        <span className="text-xs font-normal text-ink-400 dark:text-sand-300/65">
                          {pkg.priceUnit[lang]}
                        </span>
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:flex-col sm:items-end">
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="teal-pill-btn !px-4 !py-2.5 text-xs"
                      >
                        <MessageCircle className="h-3.5 w-3.5" />
                        <span>{t.explorePage.bookButton}</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => removeSaved(pkg.slug)}
                        className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-white px-3.5 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500 dark:border-rose-900/70 dark:bg-[#1B2C30] dark:text-rose-300 dark:hover:bg-rose-950/60"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>{t.savedPage.remove}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Summary Box */}
            <aside className="surface-card space-y-4 p-6 lg:sticky lg:top-6 lg:col-span-4">
              <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
                {t.savedPage.totalEstimate}
              </h2>
              <ul className="space-y-2 border-y border-sand-200 py-4 text-xs dark:border-teal-900/60">
                {savedPackages.map((pkg) => (
                  <li
                    key={pkg.slug}
                    className="flex items-center justify-between gap-2 text-ink-700 dark:text-sand-200"
                  >
                    <span className="truncate">{pkg.title[lang]}</span>
                    <span className="shrink-0 font-bold text-ink-900 dark:text-sand-50">
                      {formatPrice(pkg.priceIdr)}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-ink-500 dark:text-sand-300/80">
                  Total
                </span>
                <span className="font-serif text-2xl font-bold text-teal-700 dark:text-teal-300">
                  {formatPrice(totalIdr)}
                </span>
              </div>
              <a
                href={bookAllUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="teal-pill-btn w-full py-3 text-xs sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.savedPage.bookAllWa}</span>
              </a>
              <Link href="/explore" className="sand-pill-btn w-full py-2.5 text-xs">
                + {lang === 'id' ? 'Tambah Paket Lainnya' : 'Add More Packages'}
              </Link>
            </aside>
          </div>

          {/* SIDE-BY-SIDE COMPARISON TABLE (Shows when 2–3 packages checked) */}
          <section
            id="compare-table"
            aria-label={t.v12.ux.compareTitle}
            className="surface-card overflow-hidden p-5 sm:p-7"
          >
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-ink-900 dark:text-sand-50 sm:text-2xl">
                  <Scale className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                  <span>{t.v12.ux.compareTitle}</span>
                </h2>
                <p className="mt-1 text-xs text-ink-500 dark:text-sand-300/80">
                  {comparedPackages.length < 2
                    ? t.v12.ux.compareHint
                    : `${comparedPackages.length} ${lang === 'id' ? 'paket dibandingkan berdampingan' : 'packages compared side by side'}`}
                </p>
              </div>

              {comparedPackages.length >= 2 && (
                <a
                  href={compareWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="teal-pill-btn self-start text-xs sm:self-auto"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.v12.ux.compareConsultWa}</span>
                </a>
              )}
            </div>

            {comparedPackages.length >= 2 && (
              <div className="mt-5 overflow-x-auto pb-2">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-sand-200 dark:border-teal-900/70">
                      <th className="w-36 py-3 pr-4 font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
                        {lang === 'id' ? 'Aspek' : 'Criteria'}
                      </th>
                      {comparedPackages.map((pkg) => (
                        <th key={pkg.slug} className="min-w-[200px] px-3 py-3 align-top">
                          <div className="relative overflow-hidden rounded-2xl border border-sand-200 bg-white p-3 dark:border-teal-800/70 dark:bg-[#1B2C30]">
                            <button
                              type="button"
                              onClick={() => toggleCompare(pkg.slug)}
                              aria-label={`Remove ${pkg.title[lang]} from comparison`}
                              className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-sand-100 text-ink-500 hover:bg-rose-50 hover:text-rose-600 dark:bg-[#132023] dark:text-sand-300"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                            <img
                              src={withBasePath(pkg.image)}
                              alt={pkg.title[lang]}
                              loading="lazy"
                              className="h-24 w-full rounded-xl object-cover"
                            />
                            <Link
                              href={`/packages/${pkg.slug}`}
                              className="mt-2.5 block font-serif text-sm font-bold text-ink-900 hover:text-teal-700 dark:text-sand-50 dark:hover:text-teal-300"
                            >
                              {pkg.title[lang]}
                            </Link>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-200/80 dark:divide-teal-900/60">
                    {/* Price */}
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-ink-700 dark:text-sand-200">
                        {lang === 'id' ? 'Harga (IDR/USD)' : 'Price (IDR/USD)'}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-3.5">
                          <span className="font-serif text-lg font-bold text-teal-700 dark:text-teal-300">
                            {formatPrice(pkg.priceIdr)}
                          </span>{' '}
                          <span className="text-ink-400 dark:text-sand-300/65">
                            {pkg.priceUnit[lang]}
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Duration & Region */}
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-ink-700 dark:text-sand-200">
                        {t.detailPage.duration}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-3.5 text-ink-700 dark:text-sand-200">
                          <p className="font-semibold text-ink-900 dark:text-sand-50">
                            {pkg.durationLabel[lang]}
                          </p>
                          <p className="text-[11px] text-ink-400 dark:text-sand-300/65">
                            {pkg.region}
                          </p>
                        </td>
                      ))}
                    </tr>

                    {/* Trip Type */}
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-ink-700 dark:text-sand-200">
                        {t.calculator.tripType}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-3.5">
                          <div className="flex flex-wrap gap-1">
                            {pkg.tripTypes.map((tt) => (
                              <span
                                key={tt}
                                className="rounded-full bg-teal-50 px-2 py-0.5 text-[10.5px] font-semibold text-teal-700 dark:bg-teal-900/55 dark:text-teal-300"
                              >
                                {t.explorePage.tripTypes[tt]}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                    </tr>

                    {/* Logistics */}
                    <tr>
                      <td className="py-3.5 pr-4 font-bold text-ink-700 dark:text-sand-200">
                        {t.v12.itineraryMeta.transport} &amp; {t.v12.itineraryMeta.accommodation}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td
                          key={pkg.slug}
                          className="space-y-1 px-3 py-3.5 text-ink-600 dark:text-sand-200"
                        >
                          <p>• {pkg.transportSummary[lang]}</p>
                          <p>• {pkg.accommodationSummary[lang]}</p>
                          <p>• {pkg.mealsSummary[lang]}</p>
                        </td>
                      ))}
                    </tr>

                    {/* Includes */}
                    <tr>
                      <td className="py-3.5 pr-4 align-top font-bold text-ink-700 dark:text-sand-200">
                        {t.detailPage.includes}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-3.5 align-top">
                          <ul className="space-y-1.5 text-ink-700 dark:text-sand-200">
                            {pkg.includes.map((inc, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                                <span>{inc[lang]}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Excludes */}
                    <tr>
                      <td className="py-3.5 pr-4 align-top font-bold text-ink-700 dark:text-sand-200">
                        {t.detailPage.excludes}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-3.5 align-top">
                          <ul className="space-y-1.5 text-ink-500 dark:text-sand-300/75">
                            {pkg.excludes.map((exc, idx) => (
                              <li key={idx} className="flex items-start gap-1.5">
                                <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-400" />
                                <span>{exc[lang]}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                      ))}
                    </tr>

                    {/* Direct WhatsApp per package */}
                    <tr>
                      <td className="py-4 pr-4 font-bold text-ink-700 dark:text-sand-200">
                        {lang === 'id' ? 'Aksi Langsung' : 'Quick Action'}
                      </td>
                      {comparedPackages.map((pkg) => (
                        <td key={pkg.slug} className="px-3 py-4">
                          <a
                            href={buildPackageBookingUrl({
                              lang,
                              packageName: pkg.title[lang],
                              duration: pkg.durationLabel[lang],
                              priceIdr: pkg.priceIdr,
                            })}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="teal-pill-btn w-full !py-2 text-xs"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>{t.explorePage.bookButton}</span>
                          </a>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  );
}
