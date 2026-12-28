import type { Metadata } from 'next';
import React, { Suspense } from 'react';
import { ExploreClient } from '@/components/ExploreClient';

export const metadata: Metadata = {
  title: 'Destinasi & Paket Wisata Sumba',
  description:
    'Filter paket wisata air terjun Tanggedu & Lapopu, savana Wairinding & Tanarara, pantai Walakiri & Weekuri, kampung adat Ratenggaro, serta jasa guide lokal & fotografer Sumba.',
};

export default function ExplorePage() {
  return (
    <Suspense
      fallback={
        <div className="surface-card p-10 text-center text-sm text-ink-500">
          Loading Sumba destinations...
        </div>
      }
    >
      <ExploreClient />
    </Suspense>
  );
}
