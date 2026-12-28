'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export function BackToTopButton() {
  const { t, chatOpen } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 320);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Hide gracefully when chat drawer is open so it never overlaps the dialog
  const shouldShow = visible && !chatOpen;

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={t.theme.backToTop}
      title={t.theme.backToTop}
      className={`fixed bottom-[154px] right-4 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-white/90 bg-[#FAF8F4]/95 text-teal-700 shadow-float backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-teal-600 hover:text-white dark:border-teal-700/70 dark:bg-[#152326]/95 dark:text-teal-300 dark:hover:bg-teal-500 dark:hover:text-white md:bottom-20 md:right-6 ${
        shouldShow
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
