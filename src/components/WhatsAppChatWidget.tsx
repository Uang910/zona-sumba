'use client';

import React, { useState } from 'react';
import { MessageCircle, Send, X, Sparkles, ExternalLink } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { buildPackageBookingUrl } from '@/lib/whatsapp';

const SERVICE_OPTIONS = [
  { id: 'open-trip', label: { id: 'Open Trip', en: 'Open Trip' } },
  { id: 'private-tour', label: { id: 'Private Tour', en: 'Private Tour' } },
  { id: 'local-guide', label: { id: 'Guide Lokal', en: 'Local Guide' } },
  { id: 'photographer', label: { id: 'Fotografer', en: 'Photographer' } },
  { id: 'group', label: { id: 'Kelompok', en: 'Group' } },
  { id: 'per-person', label: { id: 'Per Orang', en: 'Per Person' } },
];

export function WhatsAppChatWidget() {
  const { lang, t, chatOpen, setChatOpen, chatContext } = useApp();
  const [selectedService, setSelectedService] = useState<string>('Open Trip');
  const [message, setMessage] = useState('');

  const handleDirectSend = (customText?: string) => {
    const url = buildPackageBookingUrl({
      lang,
      packageName: chatContext?.packageName,
      serviceType: chatContext?.serviceType || selectedService,
      duration: chatContext?.duration,
      priceIdr: chatContext?.priceIdr,
      customMessage: customText
        ? chatContext?.packageName
          ? `${customText} — ${chatContext.packageName}`
          : customText
        : message.trim()
          ? `${message.trim()}${chatContext?.packageName ? ` (${chatContext.packageName})` : ''} [${selectedService}]`
          : undefined,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-24 right-4 z-50 md:bottom-6 md:right-6">
      {chatOpen && (
        <div
          role="dialog"
          aria-label={t.chatWidget.title}
          className="mb-3 w-[calc(100vw-2rem)] max-w-[360px] overflow-hidden rounded-3xl border border-sand-200 bg-[#FAF8F4] shadow-float dark:border-teal-800/80 dark:bg-[#142225]"
        >
          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-teal-700 to-teal-600 px-5 py-4 text-white dark:from-teal-800 dark:to-teal-700">
            <div className="flex items-center gap-3">
              <div className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <MessageCircle className="h-5 w-5" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-teal-700 bg-emerald-400" />
              </div>
              <div>
                <p className="font-sans text-sm font-bold leading-tight">{t.chatWidget.title}</p>
                <p className="text-[11px] text-teal-100">{t.chatWidget.online}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setChatOpen(false)}
              className="rounded-full p-1.5 text-teal-100 transition hover:bg-white/15 hover:text-white"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body */}
          <div className="max-h-[420px] space-y-3.5 overflow-y-auto bg-[#FAF8F4] p-4 dark:bg-[#142225]">
            {chatContext?.packageName && (
              <div className="flex items-center gap-2 rounded-2xl border border-teal-100 bg-teal-50 px-3.5 py-2 text-xs font-medium text-teal-800 dark:border-teal-800/70 dark:bg-teal-900/50 dark:text-teal-200">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-300" />
                <span className="truncate">
                  {t.chatWidget.activeContext} <strong>{chatContext.packageName}</strong>
                </span>
              </div>
            )}

            <div className="rounded-2xl rounded-tl-sm border border-sand-200/70 bg-white p-3.5 text-xs leading-relaxed text-ink-700 shadow-sm dark:border-teal-900/70 dark:bg-[#1B2D31] dark:text-sand-200">
              {t.chatWidget.welcome}
            </div>

            {/* Service type chips */}
            <div>
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-400 dark:text-sand-300/70">
                {lang === 'id' ? 'Pilihan Layanan' : 'Service Option'}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {SERVICE_OPTIONS.map((opt) => {
                  const label = opt.label[lang];
                  const active = selectedService === label;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setSelectedService(label)}
                      className={`rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                        active
                          ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                          : 'bg-sand-100 text-ink-700 hover:bg-teal-50 hover:text-teal-700 dark:bg-[#1E3236] dark:text-sand-200 dark:hover:bg-teal-900/60 dark:hover:text-teal-200'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick replies */}
            <div className="space-y-1.5">
              {t.chatWidget.quickReplies.map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => handleDirectSend(reply)}
                  className="flex w-full items-center justify-between rounded-2xl border border-sand-200 bg-white px-3.5 py-2 text-left text-xs font-medium text-ink-900 transition hover:border-teal-300 hover:bg-teal-50/60 dark:border-teal-900/70 dark:bg-[#1B2D31] dark:text-sand-100 dark:hover:border-teal-500 dark:hover:bg-[#22393E]"
                >
                  <span>{reply}</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-teal-600 dark:text-teal-300" />
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleDirectSend();
            }}
            className="border-t border-sand-200 bg-white p-3 dark:border-teal-900/80 dark:bg-[#101C1F]"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={t.chatWidget.inputPlaceholder}
                className="flex-1 rounded-full border border-sand-200 bg-sand-50 px-3.5 py-2 text-xs text-ink-900 placeholder:text-ink-400 focus:border-teal-500 focus:outline-none dark:border-teal-800/70 dark:bg-[#1B2D31] dark:text-sand-100 dark:placeholder:text-sand-300/60"
              />
              <button
                type="submit"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-600 text-white shadow-teal transition hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400"
                aria-label={t.chatWidget.sendCta}
                title={t.chatWidget.sendCta}
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setChatOpen(!chatOpen)}
        className="group flex items-center gap-2.5 rounded-full bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-teal transition-all duration-200 hover:scale-[1.03] hover:bg-teal-700 active:scale-[0.98] dark:bg-teal-500 dark:hover:bg-teal-400 dark:hover:text-ink-900"
        aria-label={t.chatWidget.buttonLabel}
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-300" />
        </span>
        <MessageCircle className="h-4 w-4" />
        <span className="hidden sm:inline">{t.chatWidget.buttonLabel}</span>
      </button>
    </div>
  );
}
