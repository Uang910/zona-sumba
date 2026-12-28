'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Compass,
  Heart,
  MessageSquareQuote,
  BookOpen,
  Info,
  PhoneCall,
  Headphones,
  MessageCircle,
  Send,
  Menu,
  X,
  UserCheck,
  Images,
} from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { BrandLogo } from './BrandLogo';
import { Footer } from './Footer';
import { WhatsAppChatWidget } from './WhatsAppChatWidget';
import { ThemeToggle } from './ThemeToggle';
import { BackToTopButton } from './BackToTopButton';
import { BookingEstimatorModal } from './BookingEstimatorModal';
import { buildPackageBookingUrl } from '@/lib/whatsapp';

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { lang, setLang, t, savedSlugs, openChatWithContext } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const normalizedPath = pathname === '/' ? '/' : pathname.replace(/\/$/, '');
  const isHomePage = normalizedPath === '/';
  const isPackageDetailPage =
    normalizedPath.startsWith('/packages/') && normalizedPath !== '/packages';

  const sidebarNav = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/explore', label: 'Tour', icon: Compass },
    { href: '/saved', label: 'Saved', icon: Heart, badge: savedSlugs.length },
    {
      href: '/testimonials',
      label: lang === 'id' ? 'Testimoni' : 'Reviews',
      icon: MessageSquareQuote,
    },
    {
      href: '/tips',
      label: lang === 'id' ? 'Panduan' : 'Blog',
      icon: BookOpen,
    },
    {
      href: '/about',
      label: lang === 'id' ? 'Tentang' : 'About',
      icon: Info,
    },
    {
      href: '/contact',
      label: lang === 'id' ? 'Kontak' : 'Contact',
      icon: PhoneCall,
    },
  ];

  const mobileExtraNav = [
    {
      href: '/guides',
      label: lang === 'id' ? 'Guide Lokal' : 'Local Guides',
      icon: UserCheck,
    },
    {
      href: '/gallery',
      label: lang === 'id' ? 'Galeri' : 'Gallery',
      icon: Images,
    },
  ];

  const isActive = (href: string) => {
    if (href === '/') return normalizedPath === '/';
    if (href === '/explore') {
      return normalizedPath === '/explore' || normalizedPath.startsWith('/packages');
    }
    if (href === '/tips') {
      return normalizedPath === '/tips' || normalizedPath === '/guides-blog';
    }
    return normalizedPath === href;
  };

  const hotlineWaUrl = buildPackageBookingUrl({
    lang,
    customMessage:
      lang === 'id'
        ? 'Halo Hotline Zona Sumba! Saya ingin konsultasi paket wisata & jadwal perjalanan ke Pulau Sumba.'
        : 'Hello Zona Sumba Hotline! I would like to inquire about Sumba tour packages and travel dates.',
  });

  const supportWaUrl = buildPackageBookingUrl({
    lang,
    customMessage:
      lang === 'id'
        ? 'Halo Support Zona Sumba! Saya butuh bantuan untuk merencanakan perjalanan ke Pulau Sumba.'
        : 'Hello Zona Sumba Support! I need help planning my Sumba Island trip.',
  });

  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip pb-24 lg:pb-0">
      {/* ================================================================= */}
      {/* 1. FLOATING VERTICAL LEFT SIDEBAR (ZONA_SUMBA.jpg Style, Desktop) */}
      {/* ================================================================= */}
      <aside className="fixed bottom-4 left-4 top-4 z-40 hidden w-[82px] flex-col items-center justify-between lg:flex">
        <div className="flex flex-col items-center gap-2.5">
          <Link
            href="/"
            className="mb-1 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-[#FAF8F4]/95 shadow-soft transition hover:scale-105 dark:border-teal-900/60 dark:bg-[#152326]/95"
            aria-label="Zona Sumba Home"
          >
            <BrandLogo className="h-7 w-10" />
          </Link>

          <nav
            aria-label="Primary Sidebar"
            className="no-scrollbar flex max-h-[calc(100vh-175px)] flex-col items-center gap-2 overflow-y-auto py-0.5"
          >
            {sidebarNav.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex h-[58px] w-[68px] shrink-0 flex-col items-center justify-center gap-1 rounded-[18px] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 ${
                    active
                      ? 'bg-teal-600 text-white shadow-teal dark:bg-teal-500'
                      : 'border border-white/85 bg-[#FAF8F4]/95 text-ink-700 shadow-soft hover:-translate-y-0.5 hover:bg-white hover:text-teal-700 dark:border-teal-900/60 dark:bg-[#152326]/95 dark:text-sand-200 dark:hover:border-teal-700 dark:hover:bg-[#1C2F33] dark:hover:text-teal-300'
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={active ? 2.2 : 1.85} />
                  <span className="text-[10px] font-semibold leading-none tracking-tight">
                    {item.label}
                  </span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span
                      className={`absolute right-1.5 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full px-1 text-[9.5px] font-bold ${
                        active
                          ? 'bg-white text-teal-700'
                          : 'bg-teal-600 text-white dark:bg-teal-400 dark:text-ink-900'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom-left Teal Support Tile (ZONA_SUMBA.jpg signature) */}
        <a
          href={supportWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-[64px] w-[68px] flex-col items-center justify-center gap-1 rounded-[20px] bg-teal-600 text-white shadow-teal transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700 dark:bg-teal-500 dark:hover:bg-teal-400 dark:hover:text-ink-900"
          title="WhatsApp Support"
        >
          <Headphones className="h-5 w-5" />
          <span className="text-[10px] font-semibold">{t.nav.support}</span>
        </a>
      </aside>

      {/* ================================================================= */}
      {/* 2. MAIN COLUMN (Offset cleanly beside Left Sidebar on Desktop)    */}
      {/* ================================================================= */}
      <div className="flex min-h-screen flex-1 flex-col lg:pl-[104px]">
        {/* WHITE BRAND HEADER + HOTLINE WHATSAPP + ID|EN & THEME SWITCHER */}
        <header className="sticky top-0 z-30 w-full border-b border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0F1B20]/95 lg:static lg:backdrop-blur-none">
          <div className="flex w-full flex-col gap-2.5 px-4 py-3 sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:px-6">
            {/* Row 1 (Mobile) / Left (Desktop): Brand Name + Tagline + Mobile Utility Controls */}
            <div className="flex items-center justify-between gap-2">
              <Link
                href="/"
                className="group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                <BrandLogo className="h-8 w-11 shrink-0 transition group-hover:scale-105 lg:hidden" />
                <div>
                  <p className="font-serif text-xl font-extrabold leading-none tracking-tight text-[#0277BD] dark:text-sky-300 sm:text-[26px]">
                    Zona Sumba
                  </p>
                  <p className="mt-1 text-[11px] font-medium text-slate-500 dark:text-slate-300/80 sm:text-xs">
                    {lang === 'id'
                      ? 'Ahli Lokal Anda untuk Pengalaman Wisata Sumba Autentik'
                      : 'Your Local Expert for Authentic Sumba Experiences'}
                  </p>
                </div>
              </Link>

              {/* Mobile-only compact ID|EN + Theme + Menu button */}
              <div className="flex items-center gap-1.5 lg:hidden">
                <div
                  role="group"
                  aria-label="Language and currency switcher"
                  className="flex items-center rounded-full border border-slate-200 bg-slate-50 p-0.5 dark:border-teal-800/70 dark:bg-[#152326]"
                >
                  <button
                    type="button"
                    onClick={() => setLang('id')}
                    className={`rounded-full px-2 py-1 text-[10.5px] font-bold transition ${
                      lang === 'id'
                        ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                        : 'text-slate-600 dark:text-sand-300'
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`rounded-full px-2 py-1 text-[10.5px] font-bold transition ${
                      lang === 'en'
                        ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                        : 'text-slate-600 dark:text-sand-300'
                    }`}
                  >
                    EN
                  </button>
                </div>

                <ThemeToggle variant="header" />

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-expanded={mobileMenuOpen}
                  aria-label="Toggle navigation menu"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-slate-50 text-ink-700 transition hover:border-teal-400 hover:text-teal-700 dark:border-teal-800/70 dark:bg-[#152326] dark:text-sand-200"
                >
                  {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Right: Hotline WhatsApp + Contact Us + Desktop ID|EN & Theme Switcher */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-2 dark:border-slate-800/80 lg:justify-end lg:gap-4 lg:border-t-0 lg:pt-0">
              {/* Hotline Number */}
              <a
                href={hotlineWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col text-left lg:text-right"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-400">
                  Hotline WhatsApp
                </span>
                <span className="font-sans text-lg font-extrabold tracking-tight text-[#01579B] transition group-hover:text-[#0288D1] dark:text-sky-300 sm:text-xl xl:text-2xl">
                  0812-3663-6163
                </span>
              </a>

              <span
                aria-hidden="true"
                className="hidden h-9 w-px bg-slate-200 dark:bg-slate-700 lg:block"
              />

              {/* "More Information?" + Split Orange/Blue Contact Us Button */}
              <div className="flex flex-col items-start lg:items-end">
                <span className="mb-0.5 text-[10px] font-semibold text-slate-500 dark:text-slate-300/80">
                  {lang === 'id' ? 'Butuh Informasi?' : 'More Information?'}
                </span>
                <a
                  href={hotlineWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[38px] overflow-hidden rounded-lg shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0288D1]"
                >
                  <span className="flex items-center justify-center bg-[#F97316] px-2.5 text-white transition group-hover:bg-[#EA580C]">
                    <MessageCircle className="h-4 w-4" />
                  </span>
                  <span className="flex items-center justify-center bg-[#0288D1] px-3.5 text-xs font-bold tracking-wide text-white transition group-hover:bg-[#0277BD] sm:text-sm">
                    Contact Us
                  </span>
                </a>
              </div>

              {/* Desktop-only ID|EN Switcher & Dark/Light Mode Toggle right beside Hotline/Contact */}
              <div className="hidden items-center gap-2 border-l border-slate-200 pl-4 dark:border-slate-700 lg:flex">
                <div
                  role="group"
                  aria-label="Language and currency switcher"
                  className="flex items-center rounded-full border border-slate-200/90 bg-slate-50 p-0.5 shadow-sm dark:border-teal-800/70 dark:bg-[#152326]"
                >
                  <button
                    type="button"
                    onClick={() => setLang('id')}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      lang === 'id'
                        ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                        : 'text-slate-600 hover:text-ink-900 dark:text-sand-300 dark:hover:text-white'
                    }`}
                  >
                    ID <span className="font-normal opacity-80">· Rp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`rounded-full px-2.5 py-1 text-[11px] font-bold transition ${
                      lang === 'en'
                        ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                        : 'text-slate-600 hover:text-ink-900 dark:text-sand-300 dark:hover:text-white'
                    }`}
                  >
                    EN <span className="font-normal opacity-80">· $</span>
                  </button>
                </div>

                <ThemeToggle variant="header" />
              </div>
            </div>
          </div>

          {/* Mobile Drawer Menu (All Pages + 3-Way Theme Toggle) */}
          {mobileMenuOpen && (
            <nav
              aria-label="Mobile Navigation"
              className="border-t border-slate-200 bg-[#FAF8F4] px-4 pb-4 pt-3 shadow-lg dark:border-teal-900/70 dark:bg-[#132024] lg:hidden"
            >
              <div className="grid grid-cols-2 gap-2">
                {[...sidebarNav, ...mobileExtraNav].map((item) => {
                  const Icon = item.icon;
                  const active = isActive(item.href);
                  const badge = 'badge' in item ? item.badge : undefined;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex min-h-[42px] items-center gap-2 rounded-2xl px-3 py-2 text-xs font-bold transition ${
                        active
                          ? 'bg-teal-600 text-white shadow-sm dark:bg-teal-500'
                          : 'border border-sand-200 bg-white text-ink-700 hover:border-teal-300 hover:text-teal-700 dark:border-teal-900/70 dark:bg-[#1B2C30] dark:text-sand-200'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                      {typeof badge === 'number' && badge > 0 && (
                        <span
                          className={`ml-auto rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                            active
                              ? 'bg-white/25 text-white'
                              : 'bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200'
                          }`}
                        >
                          {badge}
                        </span>
                      )}
                    </Link>
                  );
                })}

                <ThemeToggle variant="drawer" />
              </div>
            </nav>
          )}
        </header>

        {/* PAGE CONTENT (Full-width responsive layout across all pages, zero empty side gutters) */}
        <main
          className={
            isHomePage
              ? 'min-w-0 flex-1 w-full'
              : 'min-w-0 w-full flex-1 px-4 py-5 sm:px-5 sm:py-6 lg:px-6'
          }
        >
          {children}
        </main>

        {/* Footer (Compact single-band on Home, Full rich footer on sub-pages) */}
        <Footer compact={isHomePage} />
      </div>

      {/* ================================================================= */}
      {/* 3. FLOATING BOTTOM BAR FOR MOBILE (ZONA_SUMBA.jpg Style)          */}
      {/* Hidden on mobile Package Detail so Sticky Booking CTA Bar shines  */}
      {/* ================================================================= */}
      <div
        className={`pointer-events-none fixed inset-x-0 bottom-3.5 z-40 items-center justify-center px-4 lg:hidden ${
          isPackageDetailPage ? 'hidden' : 'flex'
        }`}
      >
        <nav
          aria-label="Floating bottom navigation"
          className="pointer-events-auto flex w-full max-w-[430px] items-center justify-between rounded-full border border-white/90 bg-[#FAF8F4]/95 px-3 py-2 shadow-float backdrop-blur-md dark:border-teal-800/70 dark:bg-[#152326]/95"
        >
          <Link
            href="/"
            className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold transition ${
              isActive('/')
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300'
                : 'text-ink-500 hover:text-teal-700 dark:text-sand-300 dark:hover:text-teal-300'
            }`}
          >
            <Home className="h-[18px] w-[18px]" />
            <span>Home</span>
          </Link>

          <Link
            href="/explore"
            className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold transition ${
              isActive('/explore')
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300'
                : 'text-ink-500 hover:text-teal-700 dark:text-sand-300 dark:hover:text-teal-300'
            }`}
          >
            <Compass className="h-[18px] w-[18px]" />
            <span>Tour</span>
          </Link>

          {/* Central Raised Paper-Plane WhatsApp Quick Action */}
          <button
            type="button"
            onClick={() => openChatWithContext(null)}
            className="-mt-7 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-4 border-[#F5F1E9] bg-teal-600 text-white shadow-teal transition-all duration-200 hover:scale-105 hover:bg-teal-700 active:scale-95 dark:border-[#0D1618] dark:bg-teal-500 dark:hover:bg-teal-400"
            aria-label={t.chatWidget.title}
            title={t.chatWidget.title}
          >
            <Send className="h-5 w-5 -translate-x-0.5 translate-y-0.5" />
          </button>

          <Link
            href="/saved"
            className={`relative flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold transition ${
              isActive('/saved')
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300'
                : 'text-ink-500 hover:text-teal-700 dark:text-sand-300 dark:hover:text-teal-300'
            }`}
          >
            <Heart className="h-[18px] w-[18px]" />
            <span>Saved</span>
            {savedSlugs.length > 0 && (
              <span className="absolute right-1.5 top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-teal-600 px-1 text-[9px] font-bold text-white dark:bg-teal-400 dark:text-ink-900">
                {savedSlugs.length}
              </span>
            )}
          </Link>

          <Link
            href="/contact"
            className={`flex flex-col items-center gap-0.5 rounded-full px-3 py-1.5 text-[10.5px] font-semibold transition ${
              isActive('/contact')
                ? 'bg-teal-50 text-teal-700 dark:bg-teal-900/60 dark:text-teal-300'
                : 'text-ink-500 hover:text-teal-700 dark:text-sand-300 dark:hover:text-teal-300'
            }`}
          >
            <PhoneCall className="h-[18px] w-[18px]" />
            <span>{lang === 'id' ? 'Kontak' : 'Contact'}</span>
          </Link>
        </nav>
      </div>

      {/* Back to Top Button */}
      <BackToTopButton />

      {/* Booking & Cost Estimator Modal (Triggered from Package Cards) */}
      <BookingEstimatorModal />

      {/* Floating WhatsApp Live Chat Widget */}
      <WhatsAppChatWidget />
    </div>
  );
}
