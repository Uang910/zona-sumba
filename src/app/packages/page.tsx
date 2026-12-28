import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { ExploreClient } from '@/components/ExploreClient';

export const metadata: Metadata = {
  title: 'Katalog Paket Trip & Jasa Wisata Sumba',
  description:
    'Lihat semua paket Open Trip, Private Tour, per orang, kelompok, sewa guide lokal, dan fotografer profesional Pulau Sumba.',
};

export default function PackagesIndexPage() {
  return (
    <Suspense
      fallback={
        <div className="surface-card p-10 text-center text-sm text-ink-500">
          Loading Sumba packages...
        </div>
      }
    >
      <ExploreClient />
    </Suspense>
  );
}
