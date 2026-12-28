'use client';

import React, { useState } from 'react';
import {
  PhoneCall,
  MessageCircle,
  MapPin,
  Clock,
  ChevronDown,
  Instagram,
  Facebook,
  Youtube,
  Send,
  ShieldCheck,
  FileText,
  Building2,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { faqItems, legalEntityInfo, policySections, socialLinks } from '@/data/content';
import { buildPackageBookingUrl } from '@/lib/whatsapp';
import { Breadcrumbs } from '@/components/Breadcrumbs';

const INQUIRY_SERVICES = [
  { id: 'open-trip', label: { id: 'Open Trip Sumba', en: 'Sumba Open Trip' } },
  { id: 'private-tour', label: { id: 'Private Tour Custom', en: 'Custom Private Tour' } },
  { id: 'group', label: { id: 'Paket Kelompok / Rombongan', en: 'Group / Corporate Tour' } },
  { id: 'per-person', label: { id: 'Paket Harian Per Orang', en: 'Per-Person Day Tour' } },
  { id: 'local-guide', label: { id: 'Sewa Guide Lokal Sumba', en: 'Hire Local Sumba Guide' } },
  { id: 'photographer', label: { id: 'Jasa Fotografer & Drone', en: 'Travel Photographer & Drone' } },
];

export default function ContactPage() {
  const { lang, t } = useApp();
  const [name, setName] = useState('');
  const [service, setService] = useState('Open Trip Sumba');
  const [message, setMessage] = useState('');
  const [openFaq, setOpenFaq] = useState<string | null>(faqItems[0].id);
  const [openPolicy, setOpenPolicy] = useState<string | null>(policySections[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composed =
      lang === 'en'
        ? `Hello Zona Sumba Team! 👋\nName: ${name || 'Traveler'}\nInterested Service: ${service}\nMessage: ${message || 'I would like to inquire about Sumba tour options.'}`
        : `Halo Tim Zona Sumba! 👋\nNama: ${name || 'Wisatawan'}\nLayanan Diminati: ${service}\nPesan: ${message || 'Saya ingin konsultasi rencana wisata ke Pulau Sumba.'}`;

    const url = buildPackageBookingUrl({ lang, customMessage: composed });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const renderSocialIcon = (socialName: string) => {
    if (socialName === 'Instagram') return <Instagram className="h-4 w-4" />;
    if (socialName === 'Facebook') return <Facebook className="h-4 w-4" />;
    return <Youtube className="h-4 w-4" />;
  };

  return (
    <div className="space-y-8 animate-fade-up">
      <Breadcrumbs items={[{ label: t.nav.contact }]} />

      {/* Header */}
      <section className="surface-card p-6 sm:p-8">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-teal-700 dark:bg-teal-900/60 dark:text-teal-300">
          <PhoneCall className="h-3.5 w-3.5" />
          Direct Support
        </span>
        <h1 className="mt-2 font-serif text-2xl font-bold text-ink-900 dark:text-sand-50 sm:text-4xl">
          {t.contactPage.title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-ink-500 dark:text-sand-300/80">
          {t.contactPage.subtitle}
        </p>
      </section>

      {/* Contact Form + Direct Info */}
      <div className="grid gap-6 lg:grid-cols-12">
        <form onSubmit={handleSubmit} className="surface-card min-w-0 space-y-4 p-6 sm:p-8 lg:col-span-7">
          <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
            {t.contactPage.quickFormTitle}
          </h2>

          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-bold text-ink-700 dark:text-sand-200"
            >
              {t.contactPage.nameLabel}
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={t.contactPage.namePlaceholder}
              className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100 dark:placeholder:text-sand-300/60"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="mb-1.5 block text-xs font-bold text-ink-700 dark:text-sand-200"
            >
              {t.contactPage.tripLabel}
            </label>
            <select
              id="contact-service"
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100"
            >
              {INQUIRY_SERVICES.map((srv) => (
                <option key={srv.id} value={srv.label[lang]}>
                  {srv.label[lang]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-xs font-bold text-ink-700 dark:text-sand-200"
            >
              {t.contactPage.messageLabel}
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.contactPage.messagePlaceholder}
              className="w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-ink-400 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100 dark:placeholder:text-sand-300/60"
            />
          </div>

          <button type="submit" className="teal-pill-btn w-full py-3 text-sm sm:w-auto sm:px-7">
            <Send className="h-4 w-4" />
            <span>{t.contactPage.sendWa}</span>
          </button>
        </form>

        {/* Direct Contact & Social Links */}
        <div className="space-y-5 lg:col-span-5">
          <div className="surface-card space-y-4 p-6">
            <h2 className="font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
              {t.contactPage.directInfo}
            </h2>
            <div className="space-y-3 text-sm text-ink-700 dark:text-sand-200">
              <p className="flex items-start gap-3">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>WhatsApp: +62 812-3663-6163</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{t.contactPage.location}</span>
              </p>
              <p className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                <span>{t.contactPage.officeHours}</span>
              </p>
            </div>
            <a
              href={buildPackageBookingUrl({ lang })}
              target="_blank"
              rel="noopener noreferrer"
              className="teal-pill-btn w-full text-xs"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{t.footer.waDirect}</span>
            </a>
          </div>

          <div className="surface-card space-y-3.5 p-6">
            <h2 className="font-serif text-lg font-bold text-ink-900 dark:text-sand-50">
              {t.contactPage.followUs}
            </h2>
            <div className="space-y-2.5">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-2xl border border-sand-200 bg-white px-4 py-3 text-xs font-semibold text-ink-700 transition hover:border-teal-300 hover:bg-teal-50/50 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#1B2C30] dark:text-sand-100 dark:hover:border-teal-500 dark:hover:bg-[#22393E] dark:hover:text-teal-300"
                >
                  <span className="flex items-center gap-2.5">
                    {renderSocialIcon(social.name)}
                    <span>{social.name}</span>
                  </span>
                  <span className="text-ink-400 dark:text-sand-300/65">{social.handle}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive FAQ Accordion */}
      <section className="surface-card p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
          {t.contactPage.faqTitle}
        </h2>
        <div className="mt-5 space-y-3">
          {faqItems.map((faq) => {
            const expanded = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="overflow-hidden rounded-2xl border border-sand-200 bg-white transition dark:border-teal-900/70 dark:bg-[#1B2C30]"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(expanded ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
                  aria-expanded={expanded}
                >
                  <span className="font-sans text-sm font-bold text-ink-900 dark:text-sand-50">
                    {faq.question[lang]}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-teal-600 transition-transform duration-200 dark:text-teal-400 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expanded && (
                  <div className="border-t border-sand-100 px-5 py-4 text-xs leading-relaxed text-ink-500 dark:border-teal-900/60 dark:text-sand-200">
                    {faq.answer[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Kebijakan Pembatalan/Reschedule, Syarat & Ketentuan (Collapsible Accordion for Mobile), & Legalitas */}
      <section id="policies" className="scroll-mt-24 space-y-5">
        <div className="surface-card p-6 sm:p-8">
          <h2 className="font-serif text-2xl font-bold text-ink-900 dark:text-sand-50">
            {t.v12.policiesTitle}
          </h2>
          <div className="mt-4 space-y-3">
            {policySections.map((policy, idx) => {
              const expanded = openPolicy === policy.id;
              return (
                <div
                  key={policy.id}
                  id={policy.id === 'terms' ? 'terms' : undefined}
                  className="scroll-mt-24 overflow-hidden rounded-2xl border border-sand-200 bg-white transition dark:border-teal-900/70 dark:bg-[#1B2C30]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenPolicy(expanded ? null : policy.id)}
                    aria-expanded={expanded}
                    className="flex min-h-[54px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-teal-500"
                  >
                    <span className="flex items-center gap-2 font-sans text-sm font-bold text-ink-900 dark:text-sand-50">
                      {idx === 0 ? (
                        <ShieldCheck className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <FileText className="h-5 w-5 text-teal-600 dark:text-teal-400" />
                      )}
                      <span>{policy.title[lang]}</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-teal-600 transition-transform duration-200 dark:text-teal-400 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expanded && (
                    <ul className="space-y-2.5 border-t border-sand-100 px-5 py-4 text-xs leading-relaxed text-ink-700 dark:border-teal-900/60 dark:text-sand-200">
                      {policy.points.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-600 dark:bg-teal-400" />
                          <span>{pt[lang]}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Legal Entity Info (Dummy Placeholder) */}
        <div id="legal" className="surface-card scroll-mt-24 p-6 sm:p-7">
          <h2 className="flex items-center gap-2 font-serif text-xl font-bold text-ink-900 dark:text-sand-50">
            <Building2 className="h-5 w-5 text-teal-600 dark:text-teal-400" />
            <span>{t.v12.legalTitle}</span>
          </h2>
          <div className="mt-4 grid gap-4 text-xs text-ink-700 dark:text-sand-200 sm:grid-cols-3">
            <div className="rounded-2xl bg-white p-4 border border-sand-200/80 dark:border-teal-900/70 dark:bg-[#1B2C30]">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                {lang === 'id' ? 'Badan Usaha' : 'Registered Entity'}
              </p>
              <p className="mt-1 font-bold text-ink-900 dark:text-sand-50">
                {legalEntityInfo.companyName}
              </p>
              <p className="mt-0.5 text-teal-700 dark:text-teal-300">{legalEntityInfo.nib}</p>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-sand-200/80 dark:border-teal-900/70 dark:bg-[#1B2C30]">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                {lang === 'id' ? 'Keanggotaan & Jejaring' : 'Associations'}
              </p>
              <p className="mt-1 font-semibold text-ink-900 dark:text-sand-50">
                {legalEntityInfo.associations[lang]}
              </p>
            </div>
            <div className="rounded-2xl bg-white p-4 border border-sand-200/80 dark:border-teal-900/70 dark:bg-[#1B2C30]">
              <p className="text-[10.5px] font-bold uppercase tracking-wider text-ink-400 dark:text-sand-300/65">
                {lang === 'id' ? 'Alamat Operasional' : 'Operations Desk'}
              </p>
              <p className="mt-1 font-semibold text-ink-900 dark:text-sand-50">
                {legalEntityInfo.officeAddress[lang]}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
