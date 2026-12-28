import type { Metadata } from 'next';
import React from 'react';
import { TipsClient } from '@/components/TipsClient';

export const metadata: Metadata = {
  title: 'Panduan Wisata Sumba & Promo Musiman',
  description:
    'Artikel panduan wisata Pulau Sumba dan kode promo perjalanan musiman dari Zona Sumba.',
};

export default function GuidesBlogPage() {
  return <TipsClient />;
}
