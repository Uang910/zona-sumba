import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Galeri Visual Pulau Sumba',
  description:
    'Galeri foto keindahan Air Terjun Tanggedu, Bukit Wairinding, Pantai Walakiri, Danau Weekuri, dan Kampung Adat Ratenggaro di Pulau Sumba.',
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
