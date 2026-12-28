import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Testimoni & Ulasan Wisatawan',
  description:
    'Baca cerita nyata wisatawan domestik dan mancanegara yang menjelajahi Pulau Sumba bersama tim lokal Zona Sumba.',
};

export default function TestimonialsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
