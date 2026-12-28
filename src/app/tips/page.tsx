import type { Metadata } from 'next';
import React from 'react';
import { TipsClient } from '@/components/TipsClient';

export const metadata: Metadata = {
  title: 'Panduan Wisata Sumba & Promo Musiman',
  description:
    'Tips musim terbaik, strategi bandara Tambolaka–Waingapu, etika kampung adat Marapu, packing list Sumba, serta kode promo musiman Zona Sumba.',
};

export default function TipsPage() {
  return <TipsClient />;
}
