import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontak, FAQ, Kebijakan Pembatalan & Legalitas',
  description:
    'Hubungi tim Zona Sumba via WhatsApp, baca FAQ perjalanan, kebijakan pembatalan & reschedule, syarat ketentuan, serta informasi legalitas usaha.',
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
