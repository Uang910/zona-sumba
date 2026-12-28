'use client';

import React from 'react';
import Link from 'next/link';
import { Compass, Home } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function NotFoundPage() {
  const { lang } = useApp();

  return (
    <div className="surface-card mx-auto my-12 flex max-w-xl flex-col items-center p-10 text-center animate-fade-up">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-50 text-teal-600 dark:bg-teal-900/60 dark:text-teal-300">
        <Compass className="h-8 w-8" />
      </div>
      <h1 className="mt-4 font-serif text-3xl font-bold text-ink-900 dark:text-sand-50">
        {lang === 'id' ? 'Halaman Tidak Ditemukan' : 'Page Not Found'}
      </h1>
      <p className="mt-2 text-sm text-ink-500 dark:text-sand-300/80">
        {lang === 'id'
          ? 'Sepertinya jalur savana ini belum tersedia. Mari kembali ke Beranda atau jelajahi paket wisata Sumba.'
          : 'Looks like this savanna trail does not exist yet. Head back home or browse our Sumba tours.'}
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="teal-pill-btn text-xs">
          <Home className="h-4 w-4" />
          <span>{lang === 'id' ? 'Kembali ke Beranda' : 'Back to Home'}</span>
        </Link>
        <Link href="/explore" className="sand-pill-btn text-xs">
          <Compass className="h-4 w-4" />
          <span>{lang === 'id' ? 'Jelajahi Destinasi' : 'Explore Destinations'}</span>
        </Link>
      </div>
    </div>
  );
}
