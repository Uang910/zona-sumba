import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pilihan Saya (Saved Trips)',
  description:
    'Kelola daftar paket wisata, guide lokal, dan fotografer Sumba pilihan Anda serta kirim langsung ke WhatsApp Zona Sumba.',
};

export default function SavedLayout({ children }: { children: React.ReactNode }) {
  return children;
}
