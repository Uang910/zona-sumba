'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  BookOpen,
  TicketPercent,
  Copy,
  Check,
  MessageCircle,
  Clock,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Languages,
  HeartHandshake,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import {
  promoOffers,
  sumbaCultureTips,
  sumbaDictionary,
  travelGuideArticles,
} from '@/data/content';
import { withBasePath } from '@/lib/assets';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export function TipsClient() {
  const { lang, t } = useApp();
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(travelGuideArticles[0].id);

  const handleCopy = (code: string) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    window.setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <div className="space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.tips }]} />

      {/* Header */}
      <section className="surface-card p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
          <BookOpen className="h-3.5 w-3.5" />
          Sumba Travel Guide &amp; Promos
        </span>
        <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
          {t.v12.tipsTitle}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
          {t.v12.tipsSubtitle}
        </p>
      </section>

      {/* Seasonal Promo Cards */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <TicketPercent className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
            {t.v12.promoEyebrow}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {promoOffers.map((promo) => {
            const isCopied = copiedCode === promo.code;
            const claimUrl = buildPackageBookingUrl({
              lang,
              customMessage:
                lang === 'id'
                  ? `Halo Zona Sumba! 👋 Saya ingin klaim kode promo *${promo.code}* (${promo.title.id}). Boleh dibantu info ketersediaannya?`
                  : `Hello Zona Sumba! 👋 I would like to claim promo code *${promo.code}* (${promo.title.en}). Could you share availability?`,
            });

            return (
              <div
                key={promo.id}
                className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-teal-200/80 bg-gradient-to-br from-[#19666A] via-[#1C7175] to-[#12494E] p-6 text-white shadow-card dark:border-teal-700/60 dark:from-[#165156] dark:via-[#185B60] dark:to-[#0F393E]"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-amber-300/20 px-3 py-1 text-[10.5px] font-bold uppercase tracking-wider text-amber-200">
                      {promo.badge[lang]}
                    </span>
                    <span className="text-[11px] text-teal-100/85">{promo.validity[lang]}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold leading-snug">
                    {promo.title[lang]}
                  </h3>
                  <p className="text-xs leading-relaxed text-teal-100/90">
                    {promo.description[lang]}
                  </p>
                </div>

                <div className="mt-5 space-y-2.5 border-t border-white/15 pt-4">
                  <div className="flex items-center justify-between rounded-2xl border border-dashed border-amber-300/60 bg-black/20 px-3.5 py-2">
                    <span className="font-mono text-sm font-bold tracking-wider text-amber-300">
                      {promo.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopy(promo.code)}
                      className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white transition hover:bg-white/25"
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-300" />
                          <span>{t.v12.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>{t.v12.copyCode}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <a
                    href={claimUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FAF8F4] px-4 py-2.5 text-xs font-bold text-teal-800 shadow-sm transition hover:bg-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{t.v12.claimPromo}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Travel Guide Articles */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
            {lang === 'id' ? 'Artikel & Tips Liburan Sumba' : 'Sumba Travel Guides & Insider Tips'}
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {travelGuideArticles.map((article) => {
            const expanded = expandedId === article.id;
            return (
              <article key={article.id} className="surface-card overflow-hidden">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={withBasePath(article.image)}
                    alt={article.title[lang]}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-[#FAF8F4]/92 px-3 py-1 text-[11px] font-bold text-teal-800 backdrop-blur-sm dark:bg-[#152326]/92 dark:text-teal-300">
                    {article.category[lang]}
                  </span>
                </div>

                <div className="space-y-3 p-5 sm:p-6">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-400 dark:text-sand-300/70">
                    <Clock className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
                    <span>{article.readTime[lang]}</span>
                  </p>
                  <h3 className="font-serif text-xl font-bold leading-snug text-ink-900 dark:text-sand-50">
                    {article.title[lang]}
                  </h3>
                  <p className="text-xs leading-relaxed text-ink-500 dark:text-sand-300/80">
                    {article.summary[lang]}
                  </p>

                  {expanded && (
                    <ul className="space-y-2 rounded-2xl bg-sand-100/80 p-4 text-xs leading-relaxed text-ink-700 dark:bg-[#1B2C30] dark:text-sand-200 animate-fade-up">
                      {article.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                          <span>{tip[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setExpandedId(expanded ? null : article.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-teal-700 hover:underline dark:text-teal-300"
                    >
                      <span>{expanded ? t.v12.readLess : t.v12.readMore}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-180' : ''}`}
                      />
                    </button>

                    <Link
                      href={`/packages/${article.recommendedPackageSlug}`}
                      className="sand-pill-btn !px-3.5 !py-1.5 text-xs"
                    >
                      <span>{lang === 'id' ? 'Lihat Paket Terkait' : 'Related Package'}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sumba Culture Etiquette & Simple Sumba Language Dictionary (merged from zona-sumba.zip) */}
      <section className="space-y-5">
        <div className="flex items-center gap-2">
          <HeartHandshake className="h-5 w-5 text-teal-600 dark:text-teal-400" />
          <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
            {lang === 'id'
              ? 'Budaya Adat Marapu & Kamus Bahasa Sumba'
              : 'Marapu Cultural Etiquette & Sumba Mini Dictionary'}
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {sumbaCultureTips.map((item, idx) => (
            <article
              key={item.id}
              className="surface-card flex gap-4 p-5 sm:p-6"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-teal-50 font-serif text-base font-bold text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
                0{idx + 1}
              </span>
              <div>
                <h3 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {item.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-600 dark:text-sand-200">
                  {item.description[lang]}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Mini Sumba Dictionary */}
        <div className="surface-card p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 font-serif text-lg font-bold text-ink-900 dark:text-sand-50 sm:text-xl">
              <Languages className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              <span>
                {lang === 'id'
                  ? 'Kamus Bahasa Sumba Sederhana'
                  : 'Essential Sumba Greetings & Phrases'}
              </span>
            </h3>
            <span className="rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
              Kambera &amp; Kodi
            </span>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {sumbaDictionary.map((entry) => (
              <div
                key={entry.word}
                className="rounded-2xl border border-sand-200/90 bg-white p-4 text-center dark:border-teal-900/70 dark:bg-[#1B2C30]"
              >
                <p className="font-serif text-lg font-bold text-teal-700 dark:text-teal-300">
                  {entry.word}
                </p>
                <p className="mt-1 text-xs font-medium text-ink-600 dark:text-sand-200">
                  {entry.meaning[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
