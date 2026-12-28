import type { Metadata } from 'next';
import './globals.css';
import { AppProvider } from '@/context/AppContext';
import { AppShell } from '@/components/AppShell';
import { GoogleAnalytics } from '@/components/GoogleAnalytics';

export const metadata: Metadata = {
  title: {
    default: 'Zona Sumba — Wisata, Guide Lokal, Fotografer & Paket Trip Pulau Sumba',
    template: '%s | Zona Sumba',
  },
  description:
    'Platform informasi wisata & jasa trip Pulau Sumba: Air Terjun Tanggedu, Bukit Wairinding, Pantai Walakiri, Kampung Adat Ratenggaro, Guide Lokal, Fotografer, Open Trip & Private Tour.',
  keywords: [
    'Zona Sumba',
    'Wisata Sumba',
    'Open Trip Sumba',
    'Private Tour Sumba',
    'Guide Lokal Sumba',
    'Fotografer Sumba',
    'Bukit Wairinding',
    'Air Terjun Tanggedu',
    'Pantai Walakiri',
    'Kampung Adat Ratenggaro',
    'Sumba Travel Guide',
  ],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    alternateLocale: ['en_US'],
    siteName: 'Zona Sumba',
    title: 'Zona Sumba — Wisata, Guide Lokal, Fotografer & Paket Trip Pulau Sumba',
    description:
      'Jelajahi Pulau Sumba bersama tim lokal. Cek itinerary transparan, hitung estimasi biaya IDR/USD, dan booking langsung via WhatsApp.',
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var stored = localStorage.getItem('zona_sumba_theme_v1');
    var theme = (stored === 'light' || stored === 'dark' || stored === 'system') ? stored : 'system';
    var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    var isDark = theme === 'dark' || (theme === 'system' && prefersDark);
    document.documentElement.classList.toggle('dark', isDark);
    document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-teal-200 selection:text-ink-900 dark:selection:bg-teal-700 dark:selection:text-white">
        <GoogleAnalytics />
        <AppProvider>
          <AppShell>{children}</AppShell>
        </AppProvider>
      </body>
    </html>
  );
}
