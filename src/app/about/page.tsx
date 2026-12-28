'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, HeartHandshake, ShieldCheck, Camera, MessageCircle } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { teamMembers } from '@/data/content';
import { withBasePath } from '@/lib/assets';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const VALUES = [
  {
    icon: Compass,
    title: { id: 'Putra-Putri Asli Sumba', en: 'Native Sumbanese Hosts' },
    desc: {
      id: 'Seluruh rute dipandu langsung oleh pemandu lokal yang lahir, besar, dan mencintai budaya Marapu.',
      en: 'Every route is led by native Sumbanese guides born and raised with deep respect for Marapu traditions.',
    },
  },
  {
    icon: ShieldCheck,
    title: { id: 'Harga Transparan IDR & USD', en: 'Transparent IDR & USD Pricing' },
    desc: {
      id: 'Tanpa biaya tersembunyi—wisatawan domestik maupun mancanegara mendapat estimasi jelas sejak awal.',
      en: 'Zero hidden fees—both domestic and international travelers see clear estimates upfront.',
    },
  },
  {
    icon: HeartHandshake,
    title: { id: 'Wisata Berdampak Lokal', en: 'Community-First Tourism' },
    desc: {
      id: 'Setiap kunjungan mendukung langsung kampung adat, mama-mama penenun ikat, dan pelaku usaha lokal.',
      en: 'Each journey directly supports traditional villages, ikat weaving artisans, and local drivers.',
    },
  },
  {
    icon: Camera,
    title: { id: 'Dokumentasi Estetik', en: 'Editorial Visual Memories' },
    desc: {
      id: 'Tersedia tim fotografer dan pilot drone yang tahu jam cahaya terbaik di setiap savana dan pantai.',
      en: 'Optional in-house photographers and drone pilots who master Sumba golden-hour lighting.',
    },
  },
];

export default function AboutPage() {
  const { lang, t } = useApp();

  const waUrl = buildPackageBookingUrl({
    lang,
    customMessage:
      lang === 'id'
        ? 'Halo Tim Zona Sumba! Saya ingin mengenal layanan dan berdiskusi tentang perjalanan ke Pulau Sumba.'
        : 'Hello Zona Sumba Team! I would love to connect and discuss a trip to Sumba Island.',
  });

  return (
    <div className="space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.about }]} />

      {/* Hero Story Card */}
      <section className="surface-card overflow-hidden p-6 sm:p-8">
        <div className="grid items-center gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-teal-700 dark:text-teal-300">
              {t.aboutPage.eyebrow}
            </p>
            <h1 className="font-serif text-3xl font-bold leading-tight text-ink-900 dark:text-sand-50 sm:text-4xl">
              {t.aboutPage.title}
            </h1>
            <p className="text-sm leading-relaxed text-ink-500 dark:text-sand-200">
              {t.aboutPage.subtitle}
            </p>
            <div className="rounded-2xl border border-teal-100 bg-teal-50/80 p-4 dark:border-teal-800/70 dark:bg-teal-900/40">
              <h2 className="font-serif text-lg font-bold text-teal-900 dark:text-teal-200">
                {t.aboutPage.missionTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-teal-900/85 dark:text-sand-200">
                {lang === 'id'
                  ? 'Membuat perjalanan ke Pulau Sumba terasa mudah, autentik, dan berkesan—baik bagi solo traveler, pasangan, keluarga, maupun rombongan—dengan akses konsultasi langsung via WhatsApp bersama tim lapangan kami.'
                  : 'To make exploring Sumba Island effortless, authentic, and deeply memorable—for solo explorers, couples, families, and groups—with direct WhatsApp guidance from our on-island team.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="teal-pill-btn text-xs sm:text-sm"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.aboutPage.ctaButton}</span>
              </a>
              <Link href="/explore" className="sand-pill-btn text-xs sm:text-sm">
                {t.featured.browseAll}
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
              <img
                src={withBasePath('/images/ratenggaro-village.jpg')}
                alt="Kampung Adat Ratenggaro dengan rumah menara tinggi di Pulau Sumba"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-4">
        <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
          {t.aboutPage.valuesTitle}
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((val, idx) => {
            const Icon = val.icon;
            return (
              <div key={idx} className="surface-card-hover p-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                  {val.title[lang]}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-500 dark:text-sand-300/80">
                  {val.desc[lang]}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Local Team */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
            {t.aboutPage.teamTitle}
          </h2>
          <Link href="/guides" className="sand-pill-btn text-xs">
            {lang === 'id' ? 'Lihat Semua Profil Guide & Fotografer →' : 'View All Guides & Photographers →'}
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {teamMembers.map((member) => (
            <div key={member.name} className="surface-card-hover p-6">
              <div className="flex items-center gap-3.5">
                <img
                  src={withBasePath(member.avatar)}
                  alt={`${member.name} — ${member.role[lang]}`}
                  loading="lazy"
                  className="h-14 w-14 shrink-0 rounded-2xl border-2 border-teal-100 object-cover shadow-sm dark:border-teal-800"
                />
                <div>
                  <h3 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
                    {member.name}
                  </h3>
                  <p className="text-xs font-semibold text-teal-700 dark:text-teal-300">
                    {member.role[lang]}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-ink-500 dark:text-sand-300/80">
                {member.bio[lang]}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
