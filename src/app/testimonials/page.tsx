'use client';

import React from 'react';
import Link from 'next/link';
import { Star, MessageSquareQuote, Users, Award, MessageCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { testimonials } from '@/data/content';
import { withBasePath } from '@/lib/assets';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

export default function TestimonialsPage() {
  const { lang, t } = useApp();

  const waUrl = buildPackageBookingUrl({
    lang,
    customMessage:
      lang === 'id'
        ? 'Halo Zona Sumba! Saya melihat testimoni traveler dan ingin konsultasi rencana trip ke Sumba.'
        : 'Hello Zona Sumba! I read your traveler reviews and would love to plan my Sumba trip.',
  });

  return (
    <div className="space-y-6 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.testimonials }]} />

      {/* Header & Metrics */}
      <section className="surface-card p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
          <MessageSquareQuote className="h-3.5 w-3.5" />
          Verified Reviews
        </span>
        <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
          {t.testimonialsPage.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
          {t.testimonialsPage.subtitle}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="flex items-center gap-3.5 rounded-2xl border border-sand-200/80 bg-white p-4 dark:border-teal-900/70 dark:bg-[#1B2C30]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-amber-500 dark:bg-amber-950/60 dark:text-amber-400">
              <Star className="h-5 w-5 fill-current" />
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
                4.95 / 5
              </p>
              <p className="text-xs text-ink-500 dark:text-sand-300/80">
                {t.testimonialsPage.averageRating}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-sand-200/80 bg-white p-4 dark:border-teal-900/70 dark:bg-[#1B2C30]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
                1.200+
              </p>
              <p className="text-xs text-ink-500 dark:text-sand-300/80">
                {t.testimonialsPage.happyTravelers}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 rounded-2xl border border-sand-200/80 bg-white p-4 dark:border-teal-900/70 dark:bg-[#1B2C30]">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">25+</p>
              <p className="text-xs text-ink-500 dark:text-sand-300/80">
                {t.testimonialsPage.localGuides}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Review Cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {testimonials.map((item) => (
          <article key={item.id} className="surface-card-hover flex flex-col justify-between p-6">
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-0.5 text-amber-400">
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-ink-400 dark:text-sand-300/65">
                  {item.date[lang]}
                </span>
              </div>

              <span className="mt-3 inline-block rounded-full bg-teal-50 px-3 py-1 text-[11px] font-semibold text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
                {item.trip[lang]}
              </span>

              <p className="mt-3.5 text-sm leading-relaxed text-ink-700 dark:text-sand-200">
                &ldquo;{item.quote[lang]}&rdquo;
              </p>
            </div>

            <div className="mt-5 flex items-center gap-3 border-t border-sand-200/80 pt-4 dark:border-teal-900/60">
              <img
                src={withBasePath(item.avatar)}
                alt={`Foto profil ${item.name} dari ${item.origin[lang]}`}
                loading="lazy"
                className="h-11 w-11 shrink-0 rounded-full border-2 border-teal-100 object-cover dark:border-teal-800"
              />
              <div>
                <h2 className="font-sans text-sm font-bold text-ink-900 dark:text-sand-50">
                  {item.name}
                </h2>
                <p className="text-xs text-ink-400 dark:text-sand-300/70">{item.origin[lang]}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Bottom CTA */}
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-teal-700 via-teal-600 to-teal-700 p-8 text-center text-white shadow-card dark:from-teal-800 dark:via-teal-700 dark:to-teal-800">
        <h2 className="font-serif text-2xl font-bold sm:text-3xl">
          {t.testimonialsPage.ctaTitle}
        </h2>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#FAF8F4] px-6 py-3 text-sm font-bold text-teal-800 shadow-md transition hover:bg-white"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{t.testimonialsPage.ctaButton}</span>
          </a>
          <Link
            href="/explore"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <span>{t.featured.browseAll}</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
