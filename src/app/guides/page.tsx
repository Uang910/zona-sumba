import type { Metadata } from 'next';
import React from 'react';
import { GuidesClient } from '@/components/GuidesClient';

export const metadata: Metadata = {
  title: 'Profil Guide & Fotografer Lokal Sumba',
  description:
    'Kenali pemandu wisata lokal bersertifikat HPI dan fotografer/pilot drone 4K asli Pulau Sumba yang siap menemani perjalanan Anda.',
};

export default function GuidesPage() {
  return <GuidesClient />;
}
