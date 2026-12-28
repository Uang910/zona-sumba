'use client';

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Youtube, MessageCircle, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { BrandLogo } from './BrandLogo';
import { LocalPartnersStrip } from './LocalPartnersStrip';
import { legalEntityInfo, socialLinks } from '@/data/content';
import { buildPackageBookingUrl } from '@/lib/whatsapp';

export function Footer({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useApp();
  const waUrl = buildPackageBookingUrl({ lang });

  const renderSocialIcon = (name: string) => {
    if (name === 'Instagram') return <Instagram className="h-4 w-4" />;
    if (name === 'Facebook') return <Facebook className="h-4 w-4" />;
    return <Youtube className="h-4 w-4" />;
  };

  if (compact) {
    return (
      <footer className="border-t border-slate-200/80 bg-white dark:border-slate-800/80 dark:bg-[#0D181D]">
        <div className="flex w-full flex-col items-center justify-between gap-3 px-4 py-4 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:px-5 lg:pl-6 lg:pr-48">
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span className="font-serif text-sm font-bold text-[#0277BD] dark:text-sky-300">
              Zona Sumba
            </span>
            <span aria-hidden="true">•</span>
            <span>{t.footer.rights}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/explore" className="font-semibold hover:text-[#0288D1] dark:hover:text-sky-300">
              Tour
            </Link>
            <Link href="/guides" className="font-semibold hover:text-[#0288D1] dark:hover:text-sky-300">
              {lang === 'id' ? 'Guide Lokal' : 'Local Guides'}
            </Link>
            <Link href="/contact#policies" className="font-semibold hover:text-[#0288D1] dark:hover:text-sky-300">
              {lang === 'id' ? 'Kebijakan' : 'Policies'}
            </Link>
            <div className="flex items-center gap-1.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.name} ${social.handle}`}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-slate-600 transition hover:border-[#0288D1] hover:text-[#0288D1] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {renderSocialIcon(social.name)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <>
      {/* Local Partners Trust Strip right above Footer (PRD v1.2 5.5) */}
      <LocalPartnersStrip />

      <footer className="mt-10 border-t border-sand-200/90 bg-[#FAF8F4]/90 backdrop-blur-md dark:border-teal-900/60 dark:bg-[#121E21]/95">
        <div className="w-full px-4 py-10 sm:px-5 lg:px-6">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand & Legality */}
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <BrandLogo className="h-7 w-10" />
                <span className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
                  Zona Sumba
                </span>
              </Link>
              <p className="text-sm leading-relaxed text-ink-500 dark:text-sand-300/80">
                {t.footer.desc}
              </p>
              <div className="space-y-1.5 text-xs text-ink-500 dark:text-sand-300/80">
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{t.contactPage.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-400" />
                  <span>{t.contactPage.officeHours}</span>
                </p>
                <p className="flex items-start gap-2 pt-1 text-[11px] font-medium text-teal-700 dark:text-teal-300">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    {legalEntityInfo.companyName} · {legalEntityInfo.nib}
                  </span>
                </p>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-ink-400 dark:text-teal-300/80">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700 dark:text-sand-200">
                <li>
                  <Link href="/" className="transition hover:text-teal-600 dark:hover:text-teal-300">
                    {t.nav.home}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/explore"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.explorePage.title}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/guides"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.v12.guidesTitle}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/tips"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.v12.tipsTitle}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/gallery"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.nav.gallery}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/testimonials"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.nav.testimonials}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.nav.about}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/saved"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {t.savedPage.title}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services & Policies */}
            <div>
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-ink-400 dark:text-teal-300/80">
                {t.footer.servicesTitle} &amp; {lang === 'id' ? 'Kebijakan' : 'Policies'}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-ink-700 dark:text-sand-200">
                <li>
                  <Link
                    href="/packages/open-trip-sumba-4d3n"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Open Trip Sumba 4H3M' : 'Sumba 4D3N Open Trip'}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/packages/private-tour-sumba-5d4n"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Private Tour 5H4M' : '5D4N Private Overland Tour'}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/packages/jasa-guide-lokal-sumba"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Sewa Guide Lokal Sumba' : 'Hire Local Sumba Guide'}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/packages/jasa-fotografer-trip-sumba"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Jasa Fotografer & Drone' : 'Travel Photographer & Drone'}
                  </Link>
                </li>
                <li className="pt-1.5 border-t border-sand-200/70 dark:border-teal-900/60">
                  <Link
                    href="/contact#policies"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Kebijakan Pembatalan & Reschedule' : 'Cancellation & Reschedule'}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact#terms"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Syarat & Ketentuan Trip' : 'Terms & Conditions'}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact#legal"
                    className="transition hover:text-teal-600 dark:hover:text-teal-300"
                  >
                    {lang === 'id' ? 'Info Legalitas Usaha' : 'Business Legality Info'}
                  </Link>
                </li>
              </ul>
            </div>

            {/* Connect & Socials */}
            <div className="space-y-4">
              <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-ink-400 dark:text-teal-300/80">
                {t.footer.connectTitle}
              </h3>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="teal-pill-btn w-full justify-center text-xs"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.footer.waDirect}</span>
              </a>

              <div className="flex items-center gap-2.5 pt-1">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.name} ${social.handle}`}
                    title={`${social.name} (${social.handle})`}
                    className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sand-200 bg-white text-ink-700 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#1A2B2F] dark:text-sand-200 dark:hover:border-teal-500 dark:hover:bg-teal-900/50 dark:hover:text-teal-300"
                  >
                    {renderSocialIcon(social.name)}
                  </a>
                ))}
              </div>
              <p className="text-xs text-ink-400 dark:text-sand-300/60">
                Instagram · Facebook · YouTube (@zonasumba)
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-sand-200/80 pt-6 text-xs text-ink-400 dark:border-teal-900/60 dark:text-sand-300/60 sm:flex-row">
            <p>{t.footer.rights}</p>
            <p>ID (IDR) / EN (USD) · Light &amp; Dark Theme · WhatsApp Direct Booking</p>
          </div>
        </div>
      </footer>
    </>
  );
}
