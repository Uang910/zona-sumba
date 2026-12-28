import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Tentang Zona Sumba',
  description:
    'Mengenal misi Zona Sumba dan tim putra-putri lokal yang memandu perjalanan wisata berkelanjutan di Pulau Sumba.',
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
