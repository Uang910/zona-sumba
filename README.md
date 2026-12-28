# Zona Sumba — Platform Informasi Wisata & Jasa Trip Pulau Sumba (v1.2)

Website travel **Zona Sumba** dibangun dengan **Next.js (App Router, TypeScript)**, **Tailwind CSS**, dan **Lucide Icons**, dikonfigurasi untuk *static export* ke **GitHub Pages** sesuai spesifikasi `PRD-v2.md` dan referensi desain `ZONA SUMBA.jpg`.

## Fitur Utama (Versi 1.2)
- **Desain Dashboard Wisata Modern + Theme Switcher (`Light` / `Dark` / `System`)**:
  - Palet krem hangat & *teal* (Light Mode) dan *slate/charcoal* gelap dengan aksen *teal* tajam (Dark Mode), transisi halus, deteksi `prefers-color-scheme`, dan simpan preferensi di `localStorage`.
  - *Touch Carousel* untuk destinasi unggulan, seksi **3 Langkah Pemesanan Mudah**, widget cuaca Sumba interaktif, Peta Pulau Sumba (*Island Map*), *Upcoming Trip*, tombol **Back to Top**, serta deretan logo **Mitra Lokal** di atas Footer.
- **Kalkulator Estimasi Biaya & Pemilih Tanggal (*Trip Cost Estimator*)**:
  - Tersedia di halaman **Detail Paket** serta sebagai widget cepat di **Beranda** dan **Explore**.
  - Memilih Tanggal Berangkat & Pulang (atau durasi cepat `1H–5H4M`) dengan validasi wajib: **tanggal sebelum hari ini dinonaktifkan (`disabled`)** dan tanggal selesai tidak boleh sebelum tanggal mulai.
  - Perhitungan *real-time* jumlah hari/malam, jumlah peserta (*pax*), penyesuaian *Private Tour*, hemat rombongan 4+ pax, dan opsi tambahan (**Guide Lokal**, **Fotografer & Drone 4K**) dalam kurs **IDR** / **USD**.
- **Rincian Paket Transparan, Profil Tim, Panduan & Kebijakan**:
  - **Itinerary Harian** lengkap (jam, lokasi, transportasi, akomodasi, pilihan makan, *meeting point*), daftar **Include & Exclude**, profil **Guide & Fotografer Lokal** (`/guides`), **Panduan Wisata & Banner Promo** (`/tips` & `/guides-blog`), **Testimoni** berfoto profil (`/testimonials`), serta **Kebijakan Pembatalan/Reschedule, Syarat & Ketentuan, dan Info Legalitas** (`/contact#policies`).
- **Dwibahasa (`ID | EN`), Mata Uang Otomatis (`IDR | USD`), SEO & GA4**:
  - Meta title & description per halaman, sinkronisasi atribut `<html lang>`, dan slot konfigurasi Google Analytics 4 (`NEXT_PUBLIC_GA_ID` — lihat `.env.example`).
- **WhatsApp Live Chat & Direct Booking (Tanpa Login/CMS)**:
  - Seluruh tombol **Book**, **Explore Now**, **Klaim Promo**, **Support**, dan widget **Live Chat** mengarah ke `https://wa.me/6281234567890?text=...` dengan rincian lengkap terisi otomatis.

## Daftar Halaman (Zero 404)
- `/` — Beranda
- `/explore` & `/packages` — Katalog Destinasi & Paket + Filter + Kalkulator Cepat
- `/packages/[slug]` — Detail Paket + Itinerary Harian + Kalkulator Estimasi Biaya
- `/guides` — Profil Guide & Fotografer Lokal Sumba
- `/tips` & `/guides-blog` — Panduan Wisata Sumba & Banner Kode Promo
- `/gallery` — Galeri Visual Sumba + *Lightbox*
- `/testimonials` — Testimoni Wisatawan Berfoto Profil
- `/about` — Tentang Kami & Tim Lokal
- `/contact` — Kontak, Form WhatsApp, FAQ, Kebijakan Pembatalan, S&K & Legalitas
- `/saved` — Pilihan Saya (Simpan / Hapus / Kirim Semua ke WhatsApp)

## Menjalankan & Deploy ke GitHub Pages

```bash
npm install
npm run dev      # Pratinjau pengembangan (http://localhost:3000)
npm run build    # Ekspor situs statis ke folder out/
```

Workflow otomatis GitHub Actions tersedia di `.github/workflows/deploy.yml` (berjalan setiap kali push ke branch `main`).
