'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { dictionary, type Dictionary } from '@/data/i18n';
import { formatCurrency, type Language } from '@/lib/currency';
import type { TourPackage } from '@/data/packages';

const SAVED_STORAGE_KEY = 'zona_sumba_saved_v1';
const LANG_STORAGE_KEY = 'zona_sumba_lang_v1';
const THEME_STORAGE_KEY = 'zona_sumba_theme_v1';
const RECENT_SEARCH_KEY = 'zona_sumba_recent_searches_v1';
const DEFAULT_SAVED = ['air-terjun-tanggedu', 'bukit-wairinding'];

export type ThemePreference = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export interface ChatContextInfo {
  packageName?: string;
  serviceType?: string;
  duration?: string;
  priceIdr?: number;
}

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: Dictionary;
  formatPrice: (priceIdr: number) => string;
  theme: ThemePreference;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: ThemePreference) => void;
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  removeSaved: (slug: string) => void;
  clearSaved: () => void;
  recentSearches: string[];
  addRecentSearch: (term: string) => void;
  removeRecentSearch: (term: string) => void;
  clearRecentSearches: () => void;
  chatOpen: boolean;
  setChatOpen: (open: boolean) => void;
  chatContext: ChatContextInfo | null;
  openChatWithContext: (ctx?: ChatContextInfo | null) => void;
  bookingModalPkg: TourPackage | null;
  openBookingModal: (pkg: TourPackage) => void;
  closeBookingModal: () => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

function applyThemeClass(resolved: ResolvedTheme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.classList.toggle('dark', resolved === 'dark');
  root.style.colorScheme = resolved;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>('id');
  const [theme, setThemeState] = useState<ThemePreference>('system');
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>('light');
  const [savedSlugs, setSavedSlugs] = useState<string[]>(DEFAULT_SAVED);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatContext, setChatContext] = useState<ChatContextInfo | null>(null);
  const [bookingModalPkg, setBookingModalPkg] = useState<TourPackage | null>(null);

  useEffect(() => {
    try {
      const storedLang = window.localStorage.getItem(LANG_STORAGE_KEY);
      if (storedLang === 'id' || storedLang === 'en') {
        setLangState(storedLang);
      }

      const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (storedTheme === 'light' || storedTheme === 'dark' || storedTheme === 'system') {
        setThemeState(storedTheme);
      }

      const storedSaved = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (storedSaved !== null) {
        const parsed = JSON.parse(storedSaved);
        if (Array.isArray(parsed)) {
          setSavedSlugs(parsed.filter((s): s is string => typeof s === 'string'));
        }
      }

      const storedSearches = window.localStorage.getItem(RECENT_SEARCH_KEY);
      if (storedSearches !== null) {
        const parsedSearches = JSON.parse(storedSearches);
        if (Array.isArray(parsedSearches)) {
          setRecentSearches(
            parsedSearches.filter((s): s is string => typeof s === 'string').slice(0, 6)
          );
        }
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    } finally {
      setHydrated(true);
    }
  }, []);

  // Resolve and apply theme + listen to OS prefers-color-scheme changes
  useEffect(() => {
    if (!hydrated) return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const syncResolvedTheme = () => {
      const nextResolved: ResolvedTheme =
        theme === 'system' ? (mediaQuery.matches ? 'dark' : 'light') : theme;
      setResolvedTheme(nextResolved);
      applyThemeClass(nextResolved);
    };

    syncResolvedTheme();

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore
    }

    const handleChange = () => {
      if (theme === 'system') {
        syncResolvedTheme();
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // Ignore
    }
  }, [savedSlugs, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(recentSearches));
    } catch {
      // Ignore
    }
  }, [recentSearches, hydrated]);

  const setLang = (next: Language) => setLangState(next);
  const setTheme = (next: ThemePreference) => setThemeState(next);

  const isSaved = (slug: string) => savedSlugs.includes(slug);

  const toggleSaved = (slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
  };

  const removeSaved = (slug: string) => {
    setSavedSlugs((prev) => prev.filter((item) => item !== slug));
  };

  const clearSaved = () => {
    setSavedSlugs([]);
  };

  const addRecentSearch = (term: string) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    setRecentSearches((prev) => {
      const deduped = prev.filter((item) => item.toLowerCase() !== cleaned.toLowerCase());
      return [cleaned, ...deduped].slice(0, 6);
    });
  };

  const removeRecentSearch = (term: string) => {
    setRecentSearches((prev) => prev.filter((item) => item !== term));
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
  };

  const openChatWithContext = (ctx?: ChatContextInfo | null) => {
    setChatContext(ctx ?? null);
    setChatOpen(true);
  };

  const openBookingModal = (pkg: TourPackage) => {
    setBookingModalPkg(pkg);
  };

  const closeBookingModal = () => {
    setBookingModalPkg(null);
  };

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      setLang,
      t: dictionary[lang],
      formatPrice: (priceIdr: number) => formatCurrency(priceIdr, lang),
      theme,
      resolvedTheme,
      setTheme,
      savedSlugs,
      isSaved,
      toggleSaved,
      removeSaved,
      clearSaved,
      recentSearches,
      addRecentSearch,
      removeRecentSearch,
      clearRecentSearches,
      chatOpen,
      setChatOpen,
      chatContext,
      openChatWithContext,
      bookingModalPkg,
      openBookingModal,
      closeBookingModal,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      lang,
      theme,
      resolvedTheme,
      savedSlugs,
      recentSearches,
      chatOpen,
      chatContext,
      bookingModalPkg,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within AppProvider');
  }
  return ctx;
}
